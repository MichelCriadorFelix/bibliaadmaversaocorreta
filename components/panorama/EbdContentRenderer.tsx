import React, { useEffect, useState, useCallback } from "react";
import { Sparkles, Plus, Edit, PenLine, X } from "lucide-react";
import { db } from "../../services/database";
import { AnnotationModal } from "./AnnotationModal";
import { EbdDiagramBlock } from "./EbdDiagramBlock";

interface EbdContentRendererProps {
  pages: string[];
  currentPage: number;
  fontSize: number;
  isPlaying: boolean;
  currentGlobalIndex: number;
  globalSentences: any[];
  parseInline: (t: string) => React.ReactNode;
  isAdmin: boolean;
  studyKey: string;
  view?: string; // aba aberta: aluno, guia do mestre ou estudo temático
  currentUserEmail?: string;
  onShowToast?: (msg: string, type?: "success" | "error" | "info") => void;
}

export const EbdContentRenderer: React.FC<EbdContentRendererProps> = ({
  pages,
  currentPage,
  fontSize,
  isPlaying,
  currentGlobalIndex,
  globalSentences,
  parseInline,
  isAdmin,
  studyKey,
  view = "student",
  currentUserEmail,
  onShowToast,
}) => {
  const [annotations, setAnnotations] = useState<any[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeParagraph, setActiveParagraph] = useState<number | null>(null);

  // HIGHLIGHTS MANAGEMENT
  const [highlights, setHighlights] = useState<any[]>([]);
  const [showHighlightButton, setShowHighlightButton] = useState(false);
  const [buttonPosition, setButtonPosition] = useState({ top: 0, left: 0 });
  const [selectedHighlightInfo, setSelectedHighlightInfo] = useState<{
    paragraph_index: number;
    start_offset: number;
    end_offset: number;
    text: string;
  } | null>(null);
  const selectedHighlightInfoRef = React.useRef(selectedHighlightInfo);
  selectedHighlightInfoRef.current = selectedHighlightInfo;

  // Detect mobile / touch screen to dock action bar at bottom and avoid OS "Copiar | Compartilhar" overlay
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window !== "undefined") {
      return (
        window.innerWidth < 768 ||
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0
      );
    }
    return false;
  });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(
        window.innerWidth < 768 ||
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0
      );
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Clear highlight button when page changes
  useEffect(() => {
    setShowHighlightButton(false);
    setSelectedHighlightInfo(null);
    selectedHighlightInfoRef.current = null;
  }, [currentPage]);

  const fetchMyHighlights = async (): Promise<any[]> => {
    if (!currentUserEmail) return [];
    const all = await db.entities.Highlights.filter({ study_key: studyKey });
    return (all || []).filter((h: any) => h.user_email === currentUserEmail);
  };

  useEffect(() => {
    const loadAnnotations = async () => {
      try {
        const filtered = await db.entities.Commentary.filter({
          study_key: studyKey,
          type: "annotation",
        });
        setAnnotations(filtered);
      } catch (error) {
        console.error("Error loading annotations:", error);
      }
    };
    const loadHighlights = async () => {
      // Destaque é pessoal: cada um vê somente os próprios
      setHighlights([]);
      try {
        setHighlights(await fetchMyHighlights());
      } catch (error) {
        console.error("Error loading highlights:", error);
      }
    };
    loadAnnotations();
    loadHighlights();
  }, [studyKey, currentUserEmail]);

  const handleCreateHighlight = async () => {
    const info = selectedHighlightInfoRef.current || selectedHighlightInfo;
    if (!info || !currentUserEmail) return;
    const highlightId = `highlight_${studyKey}_p${currentPage}_${Date.now()}`;
    const userEmail = currentUserEmail;

    const newH = {
      id: highlightId,
      study_key: studyKey,
      page_index: currentPage,
      view,
      paragraph_index: info.paragraph_index,
      start_offset: info.start_offset,
      end_offset: info.end_offset,
      text: info.text,
      user_email: userEmail,
      created_at: new Date().toISOString(),
    };

    // Optimistically update local highlights immediately
    setHighlights((prev) => [...prev, newH]);

    // Clear selection UI
    setShowHighlightButton(false);
    setSelectedHighlightInfo(null);
    selectedHighlightInfoRef.current = null;
    window.getSelection()?.removeAllRanges();

    try {
      await db.entities.Highlights.save(newH);
      onShowToast?.("Texto destacado com sucesso!", "success");

      // Refresh to ensure sync
      setHighlights(await fetchMyHighlights());
    } catch (error) {
      console.error("Error saving highlight:", error);
      onShowToast?.("Erro ao salvar destaque.", "error");
    }
  };

  const handleRemoveHighlight = async (id: string) => {
    if (!currentUserEmail) return;
    try {
      setHighlights((prev) => prev.filter((h) => h.id !== id));
      await db.entities.Highlights.delete(id);
      onShowToast?.("Destaque removido.", "info");

      // Refresh to ensure sync
      setHighlights(await fetchMyHighlights());
    } catch (error) {
      console.error("Error deleting highlight:", error);
    }
  };

  // Nota pertence a uma aba, uma página e um parágrafo.
  // Notas antigas (sem página) aparecem só na primeira página do aluno/temático.
  const findAnnotation = (idx: number | null) => {
    const sameParagraph = annotations.filter(
      (a) => Number(a.paragraph_index) === idx,
    );
    return (
      sameParagraph.find(
        (a) => Number(a.page_index) === currentPage && a.view === view,
      ) ||
      (currentPage === 0 && view !== "teacher"
        ? sameParagraph.find((a) => a.page_index === undefined)
        : undefined)
    );
  };

  const handleSaveAnnotation = async (content: string) => {
    if (activeParagraph === null) return;
    const userEmail = currentUserEmail || "michel.felix@adma.local";
    // Ao editar, reaproveita o registro existente (inclusive os antigos)
    const annotationId =
      findAnnotation(activeParagraph)?.id ||
      `annotation_${studyKey}_${view}_p${currentPage}_${activeParagraph}`;

    try {
      await db.entities.Commentary.save({
        id: annotationId,
        study_key: studyKey,
        view,
        page_index: currentPage,
        paragraph_index: Number(activeParagraph),
        content,
        type: "annotation",
        user_email: userEmail,
        updated_at: new Date().toISOString(),
      });

      // Refresh local state immediately
      const filtered = await db.entities.Commentary.filter({
        study_key: studyKey,
        type: "annotation",
      });
      setAnnotations(filtered);
      setModalOpen(false);
    } catch (error) {
      console.error("Error saving annotation:", error);
    }
  };

  const getParagraphIndex = (node: Node | null): number | null => {
    let current: HTMLElement | null =
      node instanceof HTMLElement ? node : node?.parentElement || null;
    while (current) {
      if (current.id && current.id.startsWith("read-block-")) {
        const match = current.id.match(/^read-block-(\d+)$/);
        if (match) return parseInt(match[1], 10);
      }
      current = current.parentElement;
    }
    return null;
  };

  const getSelectionOffsets = (parent: HTMLElement, range: Range) => {
    let startOffset = 0;
    let endOffset = 0;
    let foundStart = false;
    let foundEnd = false;

    const nodeIterator = document.createNodeIterator(
      parent,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: (node) => {
          // Ignore text inside buttons (e.g. annotation buttons)
          if (node.parentElement?.closest("button")) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        },
      },
    );

    let currentNode = nodeIterator.nextNode();
    let currentLength = 0;

    while (currentNode) {
      const nodeLen = currentNode.textContent?.length || 0;
      if (currentNode === range.startContainer) {
        startOffset = currentLength + range.startOffset;
        foundStart = true;
      }
      if (currentNode === range.endContainer) {
        endOffset = currentLength + range.endOffset;
        foundEnd = true;
        break;
      }
      currentLength += nodeLen;
      currentNode = nodeIterator.nextNode();
    }

    if (foundStart && foundEnd) {
      if (startOffset > endOffset) {
        const tmp = startOffset;
        startOffset = endOffset;
        endOffset = tmp;
      }
      return { startOffset, endOffset };
    }

    return { startOffset, endOffset: Math.max(startOffset, endOffset) };
  };

  const processCurrentSelection = useCallback(() => {
    if (!currentUserEmail) return;
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0 || selection.isCollapsed) {
      setShowHighlightButton(false);
      setSelectedHighlightInfo(null);
      selectedHighlightInfoRef.current = null;
      return;
    }
    const text = selection.toString().trim();
    if (text.length > 0) {
      try {
        const range = selection.getRangeAt(0);
        const startParagraphIdx = getParagraphIndex(range.startContainer);
        const endParagraphIdx = getParagraphIndex(range.endContainer);

        if (
          startParagraphIdx !== null &&
          startParagraphIdx === endParagraphIdx
        ) {
          const parent = document.getElementById(
            `read-block-${startParagraphIdx}`,
          );
          if (parent) {
            const { startOffset, endOffset } = getSelectionOffsets(
              parent,
              range,
            );

            if (endOffset > startOffset) {
              const rect = range.getBoundingClientRect();
              const buttonWidth = 150;
              // Position fixed coordinates relative to viewport for desktop bubble
              const left = Math.max(
                12,
                Math.min(
                  window.innerWidth - buttonWidth - 12,
                  rect.left + rect.width / 2 - buttonWidth / 2,
                ),
              );
              const top =
                rect.top - 52 > 10 ? rect.top - 52 : rect.bottom + 12;

              setButtonPosition({ top, left });

              const info = {
                paragraph_index: startParagraphIdx,
                start_offset: startOffset,
                end_offset: endOffset,
                text,
              };
              setSelectedHighlightInfo(info);
              selectedHighlightInfoRef.current = info;
              setShowHighlightButton(true);
              return;
            }
          }
        }
      } catch (e) {
        console.error("Error capturing selection:", e);
      }
    }
    setShowHighlightButton(false);
    setSelectedHighlightInfo(null);
    selectedHighlightInfoRef.current = null;
  }, [currentUserEmail]);

  const handleMouseUpOrTouchEnd = () => {
    if (!currentUserEmail) return;
    setTimeout(() => {
      processCurrentSelection();
    }, 120);
  };

  useEffect(() => {
    if (!currentUserEmail) return;
    let timer: any = null;
    const onSelectionChange = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        processCurrentSelection();
      }, 150);
    };
    document.addEventListener("selectionchange", onSelectionChange);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("selectionchange", onSelectionChange);
    };
  }, [currentUserEmail, processCurrentSelection]);

  const applyHighlightsToReactNode = (
    node: React.ReactNode,
    activeHighlights: any[],
    onRemoveHighlight: (id: string) => void,
    offsetRef: { current: number },
  ): React.ReactNode => {
    if (!node) return node;

    if (typeof node === "string") {
      const text = node;
      const startOfNode = offsetRef.current;
      const endOfNode = startOfNode + text.length;
      offsetRef.current = endOfNode;

      const rawActiveInNode: { h: any; relStart: number; relEnd: number }[] = [];
      for (const h of activeHighlights) {
        const overlapStart = Math.max(startOfNode, h.start_offset);
        const overlapEnd = Math.min(endOfNode, h.end_offset);
        if (overlapStart < overlapEnd) {
          rawActiveInNode.push({
            h,
            relStart: overlapStart - startOfNode,
            relEnd: overlapEnd - startOfNode,
          });
        }
      }

      if (rawActiveInNode.length === 0) {
        return text;
      }

      // Sort by start position
      rawActiveInNode.sort(
        (a, b) => a.relStart - b.relStart || b.relEnd - a.relEnd,
      );

      // Merge overlapping/adjacent ranges to prevent duplicating text
      const mergedRanges: {
        relStart: number;
        relEnd: number;
        highlightIds: string[];
      }[] = [];
      for (const item of rawActiveInNode) {
        if (mergedRanges.length === 0) {
          mergedRanges.push({
            relStart: item.relStart,
            relEnd: item.relEnd,
            highlightIds: [item.h.id],
          });
        } else {
          const last = mergedRanges[mergedRanges.length - 1];
          if (item.relStart <= last.relEnd) {
            last.relEnd = Math.max(last.relEnd, item.relEnd);
            if (!last.highlightIds.includes(item.h.id)) {
              last.highlightIds.push(item.h.id);
            }
          } else {
            mergedRanges.push({
              relStart: item.relStart,
              relEnd: item.relEnd,
              highlightIds: [item.h.id],
            });
          }
        }
      }

      const segments: React.ReactNode[] = [];
      let lastIndex = 0;

      for (const range of mergedRanges) {
        if (range.relStart > lastIndex) {
          segments.push(text.substring(lastIndex, range.relStart));
        }
        const highlightedText = text.substring(range.relStart, range.relEnd);
        segments.push(
          <mark
            key={`hl-${range.highlightIds.join("-")}-${startOfNode + range.relStart}`}
            className="bg-yellow-300 dark:bg-yellow-600/70 text-[#1a1a1a] dark:text-white px-0.5 rounded cursor-pointer font-semibold transition-all hover:bg-yellow-400 active:scale-95 select-all"
            onClick={(e) => {
              e.stopPropagation();
              range.highlightIds.forEach((id) => onRemoveHighlight(id));
            }}
            title="Toque para remover o destaque"
          >
            {highlightedText}
          </mark>,
        );
        lastIndex = range.relEnd;
      }

      if (lastIndex < text.length) {
        segments.push(text.substring(lastIndex));
      }

      return <>{segments}</>;
    }

    if (React.isValidElement(node)) {
      const element = node as React.ReactElement<any>;
      if (element.props && "children" in element.props) {
        const children = element.props.children;
        let updatedChildren;
        if (Array.isArray(children)) {
          updatedChildren = React.Children.map(children, (child) =>
            applyHighlightsToReactNode(
              child,
              activeHighlights,
              onRemoveHighlight,
              offsetRef,
            ),
          );
        } else {
          updatedChildren = applyHighlightsToReactNode(
            children,
            activeHighlights,
            onRemoveHighlight,
            offsetRef,
          );
        }
        return React.cloneElement(
          element,
          { ...element.props },
          updatedChildren,
        );
      }
    }

    if (Array.isArray(node)) {
      return node.map((child, idx) => (
        <React.Fragment key={idx}>
          {applyHighlightsToReactNode(
            child,
            activeHighlights,
            onRemoveHighlight,
            offsetRef,
          )}
        </React.Fragment>
      ));
    }

    return node;
  };

  const renderLineWithHighlights = (
    idx: number,
    parsedNode: React.ReactNode,
  ) => {
    const lineHighlights = highlights.filter((h) => {
      const hPage = h.page_index !== undefined ? Number(h.page_index) : 0;
      const sameView = h.view ? h.view === view : view !== "teacher";
      return (
        sameView && hPage === currentPage && Number(h.paragraph_index) === idx
      );
    });
    if (lineHighlights.length === 0) return parsedNode;

    const offsetRef = { current: 0 };
    return applyHighlightsToReactNode(
      parsedNode,
      lineHighlights,
      handleRemoveHighlight,
      offsetRef,
    );
  };

  // Identifica o bloco ativo para highlight
  const activeBlockIndex =
    isPlaying && globalSentences[currentGlobalIndex]?.pageIndex === currentPage
      ? globalSentences[currentGlobalIndex]?.blockIndex
      : -1;

  useEffect(() => {
    if (activeBlockIndex !== -1) {
      const el = document.getElementById(`read-block-${activeBlockIndex}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }, [activeBlockIndex]);

  if (pages.length === 0) return null;

  const text = pages[currentPage];
  if (!text) return null;

  const rawLines = text.split("\n");
  const groupedBlocks: {
    type: "line" | "code" | "table";
    text: string;
    originalIndex: number;
  }[] = [];

  let inCodeBlock = false;
  let codeContent: string[] = [];
  let codeStartIndex = 0;

  for (let i = 0; i < rawLines.length; i++) {
    const line = rawLines[i];
    const tr = line.trim();

    if (tr.startsWith("```")) {
      if (inCodeBlock) {
        codeContent.push(line);
        groupedBlocks.push({
          type: "code",
          text: codeContent.join("\n"),
          originalIndex: codeStartIndex,
        });
        codeContent = [];
        inCodeBlock = false;
      } else {
        inCodeBlock = true;
        codeStartIndex = i;
        codeContent.push(line);
      }
      continue;
    }

    if (inCodeBlock) {
      codeContent.push(line);
    } else {
      if (tr.length > 0) {
        // Determine if this line looks like part of an ASCII table or a markdown table
        const isTableLine =
          tr.startsWith("+---") ||
          (tr.startsWith("|") && tr.indexOf("|", 1) !== -1);

        // Explicit check for ASCII diagram connectors (e.g. arrows, vertical bars, or code blocks)
        // Note: MUST NOT match glossary items like [[ Term | Description ]] or [ Word ]
        const isAsciiConnectorLine = (str: string) => {
          const t = str.trim();
          if (!t) return false;
          if (t.startsWith("[[") || t.startsWith("[")) return false; // Ignore glossary terms!
          return (
            t.includes("--->") ||
            t.includes("===>") ||
            /^[│||\-+=#\s\u2500-\u257F▼v\>\<]+$/.test(t)
          );
        };

        if (isAsciiConnectorLine(tr)) {
          // Peek ahead to see if there are consecutive diagram lines
          let j = i;
          const diagLines = [];
          while (j < rawLines.length) {
            const nextLine = rawLines[j];
            const trNext = nextLine.trim();
            if (trNext.length === 0) break;
            if (
              isAsciiConnectorLine(trNext) ||
              trNext.startsWith("(") ||
              trNext.startsWith("+") ||
              trNext.startsWith("|") ||
              trNext.startsWith("v") ||
              trNext.startsWith("▼")
            ) {
              diagLines.push(nextLine);
              j++;
            } else {
              break;
            }
          }

          if (diagLines.length >= 2) {
            groupedBlocks.push({
              type: "code",
              text: diagLines.join("\n"),
              originalIndex: i,
            });
            i = j - 1;
          } else {
            groupedBlocks.push({ type: "line", text: line, originalIndex: i });
          }
        } else if (isTableLine) {
          // Peek ahead to see if there are consecutive table lines
          let j = i;
          const tableLines = [];
          while (j < rawLines.length) {
            const nextLine = rawLines[j];
            const trNext = nextLine.trim();
            if (trNext.length === 0) {
              // Empty line breaks the table
              break;
            }
            const nextIsTableLine =
              trNext.startsWith("+---") ||
              (trNext.startsWith("|") && trNext.indexOf("|", 1) !== -1) ||
              /^[=\-+_]+$/.test(trNext);
            if (!nextIsTableLine && !trNext.startsWith("|")) {
              break; // Not a table row
            }
            tableLines.push(nextLine);
            j++;
          }

          if (tableLines.length > 1) {
            // It's a block of table lines
            groupedBlocks.push({
              type: "table",
              text: tableLines.join("\n"),
              originalIndex: i,
            });
            i = j - 1; // Skip the lines we just consumed
          } else {
            groupedBlocks.push({ type: "line", text: line, originalIndex: i });
          }
        } else {
          groupedBlocks.push({ type: "line", text: line, originalIndex: i });
        }
      }
    }
  }

  if (inCodeBlock && codeContent.length > 0) {
    groupedBlocks.push({
      type: "code",
      text: codeContent.join("\n"),
      originalIndex: codeStartIndex,
    });
  }

  return (
    <div
      className="space-y-5 md:space-y-7 animate-in fade-in duration-1000 relative select-text"
      onMouseUp={handleMouseUpOrTouchEnd}
      onTouchEnd={handleMouseUpOrTouchEnd}
    >
      <AnnotationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveAnnotation}
        initialContent={
          findAnnotation(activeParagraph)?.content || ""
        }
        key={`modal-${view}-${currentPage}-${activeParagraph}-${annotations.length}`}
      />

      {/* Floating Highlighter Button for Admin */}
      {showHighlightButton && (
        <>
          {isMobile ? (
            /* Mobile / Touch: Bottom Floating Capsule — Completely avoids Android Chrome's "Copiar/Compartilhar" native menu */
            <div
              id="mobile-highlight-action-bar"
              className="fixed bottom-16 sm:bottom-20 left-1/2 -translate-x-1/2 z-[99999] pointer-events-auto flex items-center gap-2 bg-[#1C1917]/95 dark:bg-black/95 text-white px-3.5 py-2.5 rounded-full shadow-[0_12px_36px_rgba(0,0,0,0.75)] border-2 border-[#C5A059] backdrop-blur-md animate-in slide-in-from-bottom-5 duration-200 select-none max-w-[94vw]"
              onPointerDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              onMouseDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              onTouchStart={(e) => {
                e.stopPropagation();
              }}
            >
              <button
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                onMouseDown={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                onTouchStart={(e) => {
                  e.stopPropagation();
                }}
                onTouchEnd={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleCreateHighlight();
                }}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleCreateHighlight();
                }}
                className="flex items-center gap-2 bg-[#C5A059] hover:bg-[#8B0000] active:scale-95 text-white px-4 py-2 rounded-full shadow-md text-xs font-bold font-cinzel tracking-wider transition-all cursor-pointer whitespace-nowrap"
              >
                <PenLine className="w-4 h-4 text-white shrink-0" />
                <span>Destacar Texto</span>
              </button>

              {selectedHighlightInfo?.text && (
                <span className="text-[11px] text-[#C5A059] font-cormorant font-bold italic max-w-[90px] xs:max-w-[140px] sm:max-w-[200px] truncate px-1">
                  "{selectedHighlightInfo.text}"
                </span>
              )}

              <button
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                onMouseDown={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                onTouchEnd={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setShowHighlightButton(false);
                  setSelectedHighlightInfo(null);
                  selectedHighlightInfoRef.current = null;
                  window.getSelection()?.removeAllRanges();
                }}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setShowHighlightButton(false);
                  setSelectedHighlightInfo(null);
                  selectedHighlightInfoRef.current = null;
                  window.getSelection()?.removeAllRanges();
                }}
                className="p-1.5 rounded-full text-gray-400 hover:text-white hover:bg-white/10 active:scale-90 transition-colors shrink-0"
                title="Cancelar seleção"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            /* Desktop: Contextual Floating Bubble near selection */
            <div
              style={{
                position: "fixed",
                top: `${buttonPosition.top}px`,
                left: `${buttonPosition.left}px`,
                zIndex: 99999,
              }}
              className="pointer-events-auto select-none"
              onPointerDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              onMouseDown={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleCreateHighlight();
                }}
                className="flex items-center gap-2 bg-[#C5A059] hover:bg-[#8B0000] text-white px-4 py-2 rounded-full shadow-2xl text-xs font-bold font-cinzel tracking-wider animate-in fade-in zoom-in-95 duration-200 border border-white/20 hover:scale-105 active:scale-95 transition-all cursor-pointer select-none"
              >
                <PenLine className="w-4 h-4 text-white" />
                Destacar Texto
              </button>
            </div>
          )}
        </>
      )}

      {groupedBlocks.map((block, groupIdx) => {
        const idx = block.originalIndex;
        const isBlockActive = idx === activeBlockIndex;
        const activeClass = isBlockActive
          ? "bg-yellow-100/50 dark:bg-yellow-900/20 rounded-xl px-2 -mx-2 transition-colors duration-300 shadow-[0_0_15px_rgba(197,160,89,0.1)]"
          : "transition-colors duration-300";

        const found = findAnnotation(idx);
        const annotation = found?.content ? found : undefined; // nota vazia = sem nota

        const renderAnnotationButton = () => {
          if (!isAdmin) return null;
          return (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveParagraph(idx);
                setModalOpen(true);
              }}
              className={`ml-2 p-1 rounded-full transition-all ${annotation ? "bg-[#C5A059] text-white" : "bg-gray-200 dark:bg-gray-700 text-gray-500 hover:bg-[#8B0000] hover:text-white"}`}
              title={annotation ? "Editar Anotação" : "Adicionar Anotação"}
            >
              {annotation ? (
                <Edit className="w-3 h-3" />
              ) : (
                <Plus className="w-3 h-3" />
              )}
            </button>
          );
        };

        if (block.type === "code") {
          // Extract code block content without backticks
          const codeClean = block.text.replace(/^```[a-zA-Z]*\n?|\n?```$/g, "");
          return (
            <div
              key={`code-${groupIdx}`}
              id={`read-block-${idx}`}
              className={`my-8 relative group ${activeClass} w-full`}
            >
              {renderAnnotationButton()}
              <EbdDiagramBlock codeText={codeClean} parseInline={parseInline} />
            </div>
          );
        }

        if (block.type === "table") {
          return (
            <div
              key={`table-${groupIdx}`}
              id={`read-block-${idx}`}
              className={`my-8 relative group ${activeClass}`}
            >
              {renderAnnotationButton()}
              <div className="bg-gray-50 dark:bg-black/50 p-4 md:p-6 rounded-xl overflow-x-auto font-mono text-sm md:text-base leading-snug shadow-inner border border-[#C5A059]/20 mt-2">
                <pre className="text-gray-800 dark:text-gray-200 block whitespace-pre">
                  {block.text}
                </pre>
              </div>
            </div>
          );
        }

        const line = block.text;
        const tr = line.trim();

        if (tr === "__CONTINUATION_MARKER__")
          return (
            <div
              key={idx}
              id={`read-block-${idx}`}
              className="my-12 border-b border-[#C5A059]/20"
            />
          );

        // HEADER DE DOSSIÊ ESPECIAL
        if (
          tr.toUpperCase().includes("DOSSIÊ ESPECIAL") &&
          (tr.startsWith("#") || tr.startsWith("##"))
        ) {
          const cleanTitle = tr.replace(/#/g, "").trim();
          return (
            <div
              key={idx}
              className={`my-16 text-center relative py-12 px-3 md:px-4 border-y-4 border-double border-[#8B0000] ${activeClass}`}
            >
              <div className="absolute inset-0 bg-[#8B0000]/5 -z-10"></div>
              <span className="block font-cinzel font-black text-[#C5A059] text-sm uppercase tracking-[0.5em] mb-4">
                Documento Histórico
              </span>
              <h1
                id={`read-block-${idx}`}
                className="font-cinzel font-black text-4xl md:text-6xl text-[#8B0000] dark:text-[#ff6b6b] uppercase tracking-widest leading-tight drop-shadow-xl outline-none"
              >
                {renderLineWithHighlights(idx, parseInline(cleanTitle))}
              </h1>
            </div>
          );
        }

        const isMainTitle =
          tr.startsWith("# ") ||
          tr.toUpperCase().startsWith("PANORÂMA BÍBLICO") ||
          tr.toUpperCase().startsWith("PANORAMA BÍBLICO");

        if (isMainTitle) {
          const cleanTitle = tr.replace(/#/g, "").trim();
          return (
            <div
              key={idx}
              className={`mb-14 text-center border-b-8 border-[#8B0000] pb-8 pt-4 bg-gradient-to-b from-transparent to-[#8B0000]/5 rounded-b-[3rem] ${activeClass}`}
            >
              <h1
                id={`read-block-${idx}`}
                className="font-cinzel font-black text-4xl md:text-6xl text-[#8B0000] dark:text-[#ff6b6b] uppercase tracking-widest leading-tight drop-shadow-xl outline-none"
              >
                {renderLineWithHighlights(idx, parseInline(cleanTitle))}
              </h1>
            </div>
          );
        }

        const isH3 = tr.startsWith("###");
        if (isH3) {
          const title = tr.replace(/^#+\s*/, "").trim();
          const isPremium =
            title.toUpperCase().includes("TIPOLOGIA") ||
            title.toUpperCase().includes("CURIOSIDADES") ||
            title.toUpperCase().includes("ARQUEOLOGIA");

          if (isPremium) {
            return (
              <div key={idx} className={`mt-10 mb-6 ${activeClass}`}>
                <div
                  id={`read-block-${idx}`}
                  className="w-full bg-gradient-to-br from-[#C5A059] to-[#9e8045] px-6 py-3 rounded-lg shadow-md outline-none"
                >
                  <h3 className="font-cinzel font-black text-base md:text-lg text-[#1a1a1a] uppercase tracking-[0.15em] leading-tight">
                    {renderLineWithHighlights(idx, parseInline(title))}
                  </h3>
                </div>
              </div>
            );
          }

          return (
            <div
              key={idx}
              className={`mt-16 mb-8 text-center relative ${activeClass}`}
            >
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-[#C5A059]/30 -z-10"></div>
              <h3
                id={`read-block-${idx}`}
                className="inline-block bg-[#FDFBF7] dark:bg-dark-card px-4 md:px-6 font-cinzel font-bold text-xl md:text-2xl uppercase tracking-widest text-[#C5A059] leading-tight outline-none"
              >
                {renderLineWithHighlights(idx, parseInline(title))}
              </h3>
            </div>
          );
        }

        const isH2 = tr.startsWith("##");
        if (isH2) {
          const title = tr.replace(/^#+\s*/, "").trim();
          return (
            <h2
              key={idx}
              id={`read-block-${idx}`}
              className={`font-cinzel font-black text-3xl md:text-4xl text-[#8B0000] dark:text-[#ff6b6b] mt-16 mb-8 uppercase tracking-widest border-l-[6px] border-[#C5A059] pl-4 md:pl-6 leading-tight ${activeClass} outline-none`}
            >
              {renderLineWithHighlights(idx, parseInline(title))}
            </h2>
          );
        }

        if (tr.toUpperCase().includes("PÉROLA DE OURO")) {
          const parts = tr.split(
            /(\*\*PÉROLA DE OURO:\*\*|\*\*PÉROLA DE OURO\*\*|PÉROLA DE OURO:|PÉROLA DE OURO)/i,
          );
          return (
            <div
              key={idx}
              className={`my-5 p-3.5 md:p-4 rounded-2xl bg-[#C5A059]/10 dark:bg-[#C5A059]/10 border-l-4 border-[#C5A059] shadow-sm ${activeClass}`}
            >
              {parts.map((p, i) => {
                if (!p) return null;
                if (p.toUpperCase().match(/PÉROLA DE OURO/)) {
                  return (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 text-[#1a1a1a] bg-gradient-to-br from-[#C5A059] to-[#9e8045] px-2.5 py-0.5 rounded-md border-l-2 border-[#8B0000] shadow-sm font-cinzel font-black mr-2 mb-1 tracking-wider uppercase text-[11px] md:text-xs select-none align-middle"
                    >
                      <Sparkles className="w-3 h-3 text-[#8B0000] shrink-0" />
                      {p.replace(/\*\*/g, "").replace(/:$/, "").trim()}
                    </span>
                  );
                }
                const cleanedSub = p.replace(/^[\s\*_.:]+|[\s\*_.:]+$/g, "").trim();
                if (!cleanedSub) return null;
                return (
                  <span
                    key={i}
                    id={`read-block-${idx}`}
                    className="text-gray-900 dark:text-[#EEDC9A] font-serif italic text-sm md:text-base font-medium leading-relaxed tracking-wide outline-none align-middle"
                  >
                    {renderLineWithHighlights(idx, parseInline(cleanedSub))}
                  </span>
                );
              })}
            </div>
          );
        }

        if (/^[\*\-]\s/.test(tr)) {
          const contentPart = tr.substring(2).trim();
          return (
            <div
              key={idx}
              className={`mb-10 flex gap-4 md:gap-6 items-start animate-in slide-in-from-left-6 group ${activeClass}`}
            >
              <span className="font-cinzel font-black text-3xl text-[#C5A059] opacity-80 shrink-0 select-none mt-1 group-hover:text-[#8B0000] transition-colors duration-500">
                •
              </span>
              <div className="flex-1 pt-1">
                <div
                  id={`read-block-${idx}`}
                  className="font-cormorant text-xl md:text-2xl leading-relaxed text-gray-900 dark:text-gray-100 text-justify tracking-wide font-medium outline-none"
                  style={{ fontSize: `${fontSize}px`, lineHeight: "1.8" }}
                >
                  {renderAnnotationButton()}
                  {renderLineWithHighlights(idx, parseInline(contentPart))}
                </div>
              </div>
            </div>
          );
        }

        if (/^\d+\./.test(tr)) {
          const firstSpaceIndex = tr.indexOf(" ");
          const numPart = tr.substring(0, firstSpaceIndex).replace(".", "");
          const contentPart = tr.substring(firstSpaceIndex + 1).trim();

          return (
            <div
              key={idx}
              className={`mb-10 flex gap-4 md:gap-6 items-start animate-in slide-in-from-left-6 group ${activeClass}`}
            >
              <span className="font-cinzel font-black text-6xl text-[#C5A059] opacity-80 shrink-0 select-none drop-shadow-sm leading-none -mt-1 group-hover:text-[#8B0000] transition-colors duration-500">
                {numPart}
              </span>
              <div className="flex-1 pt-1">
                <div
                  id={`read-block-${idx}`}
                  className="font-cormorant text-xl md:text-2xl leading-relaxed text-gray-900 dark:text-gray-100 text-justify tracking-wide font-medium outline-none"
                  style={{ fontSize: `${fontSize}px`, lineHeight: "1.8" }}
                >
                  {renderLineWithHighlights(idx, parseInline(contentPart))}
                </div>
              </div>
            </div>
          );
        }

        // Divisor horizontal markdown (ex: --- ou *** ou ___)
        if (/^(\*{3,}|-{3,}|_{3,})$/.test(tr)) {
          return (
            <div key={idx} className="my-8 flex items-center justify-center">
              <div className="w-24 h-[1px] bg-[#C5A059]/40" />
            </div>
          );
        }

        return (
          <div
            key={idx}
            id={`read-block-${idx}`}
            className={`font-cormorant text-xl md:text-2xl leading-loose text-gray-950 dark:text-gray-50 text-justify indent-6 md:indent-12 mb-8 tracking-wide font-medium ${activeClass} outline-none`}
            style={{ fontSize: `${fontSize}px`, lineHeight: "1.8" }}
          >
            {renderAnnotationButton()}
            {renderLineWithHighlights(idx, parseInline(tr))}
          </div>
        );
      })}
    </div>
  );
};
