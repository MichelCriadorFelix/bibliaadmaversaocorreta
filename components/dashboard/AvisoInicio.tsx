import React, { useEffect, useState } from 'react';
import { feitosNaSessao, feitosNoServidor, LIBERADO_ATE } from '../discipulado/token';
import { X, Footprints, CalendarCheck, BookOpen } from 'lucide-react';
import { BIBLE_BOOKS, READING_PLANS, generateChapterKey } from '../../constants';
import { ActivePlan } from '../../types';

// Aviso dentro do app: um por vez, no máximo um por dia (discipulado, plano de leitura, dias sem ler)
export const CHAVE_LEITURA = 'adma_ultima_leitura';
const CHAVE_FECHADO = 'adma_aviso_fechado';
const DIAS_SEM_LER = 3;

const ler = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const hoje = () => new Date().toDateString();

interface Aviso { Icone: typeof X; titulo: string; texto: string; botao: string; ir: () => void }

function escolher(userProgress: any, email: string, isAdmin: boolean, nuvem: number[] | null | undefined, onNavigate: (v: string, p?: any) => void, abrirLeitor: () => void): Aviso | null {
    // Discipulado: membros vão até o último dia liberado; o admin, até o 30
    // undefined = ainda consultando o servidor: melhor esperar do que mostrar o dia errado
    if (email && nuvem === undefined) return null;
    if (email) {
        let feitos: number[] = [];
        try { feitos = JSON.parse(ler(`adma_disc_v1_${email}`) || '{}').feitos || []; } catch { /* sem dados */ }
        feitos = [...new Set([...feitos, ...(feitosNaSessao[email] || []), ...(nuvem || [])])];
        if (feitos.length > 0 && feitos.length < 30) {
            let dia = 1;
            while (feitos.includes(dia)) dia++;
            if (dia <= (isAdmin ? 30 : LIBERADO_ATE)) return { Icone: Footprints, titulo: `Seu Dia ${dia} está esperando`, texto: 'Continue o Discipulado ADMA.', botao: `Continuar o Dia ${dia}`, ir: () => onNavigate('discipulado', { dia }) };
        }
    }

    const ultima = ler(CHAVE_LEITURA);
    if (ultima === hoje()) return null;

    const ativo = userProgress?.active_plans?.find((p: ActivePlan) => !p.isCompleted);
    const plano = ativo && READING_PLANS.find(p => p.id === ativo.planId);
    if (plano) {
        const lidos = new Set(userProgress.chapters_read || []);
        for (const book of plano.books) {
            const total = BIBLE_BOOKS.find(b => b.name === book)?.chapters || 0;
            for (let chapter = 1; chapter <= total; chapter++) {
                if (!lidos.has(generateChapterKey(book, chapter))) {
                    return { Icone: CalendarCheck, titulo: 'Sua leitura de hoje', texto: `Plano de leitura: ${book} ${chapter}.`, botao: `Ler ${book} ${chapter}`, ir: () => onNavigate('reader', { book, chapter }) };
                }
            }
        }
    }

    if (ultima) {
        const dias = Math.round((new Date(hoje()).getTime() - new Date(ultima).getTime()) / 86400000);
        if (dias >= DIAS_SEM_LER) return { Icone: BookOpen, titulo: 'Que saudade!', texto: `Faz ${dias} dias que você não lê a Bíblia.`, botao: 'Voltar a ler', ir: abrirLeitor };
    }
    return null;
}

interface Props { userProgress: any; email: string; isAdmin: boolean; onNavigate: (v: string, p?: any) => void; abrirLeitor: () => void }

export default function AvisoInicio({ userProgress, email, isAdmin, onNavigate, abrirLeitor }: Props) {
    const [fechado, setFechado] = useState(() => ler(CHAVE_FECHADO) === hoje());
    const [nuvem, setNuvem] = useState<number[] | null | undefined>(undefined);
    useEffect(() => {
        if (fechado || !email) return;
        let vale = true;
        const prazo = setTimeout(() => vale && setNuvem(n => n === undefined ? null : n), 5000);
        feitosNoServidor(email).then(f => { if (vale) setNuvem(f); });
        return () => { vale = false; clearTimeout(prazo); };
    }, [email, fechado]);
    const aviso = fechado ? null : escolher(userProgress, email, isAdmin, nuvem, onNavigate, abrirLeitor);
    if (!aviso) return null;
    const fechar = () => { try { localStorage.setItem(CHAVE_FECHADO, hoje()); } catch { /* sem armazenamento */ } setFechado(true); };
    const { Icone, titulo, texto, botao, ir } = aviso;
    return (
        <section className="relative rounded-[22px] border-2 border-[#B8902F] dark:border-[#C29B52] bg-white dark:bg-[#1F1C1B] shadow-lg shadow-black/10 p-4">
            <button type="button" aria-label="Fechar aviso" onClick={fechar} className="absolute top-1 right-1 w-11 h-11 flex items-center justify-center rounded-full text-gray-500 dark:text-[#B9B2AC]"><X className="w-5 h-5" /></button>
            <div className="flex items-center gap-3 pr-9">
                <span className="w-11 h-11 shrink-0 rounded-full flex items-center justify-center bg-[#7F170F] text-[#EBD49A]"><Icone className="w-5 h-5" /></span>
                <span>
                    <strong className="block font-cinzel font-extrabold text-[17px] leading-tight text-[#7F170F] dark:text-[#EBD49A]">{titulo}</strong>
                    <span className="block text-[13px] leading-snug text-gray-700 dark:text-[#C9BFB8]">{texto}</span>
                </span>
            </div>
            <button type="button" onClick={() => { fechar(); ir(); }} className="mt-3 w-full min-h-[48px] rounded-full bg-[#7F170F] text-white text-[15px] font-bold">{botao} ›</button>
        </section>
    );
}
