# Gera api/_data/*.json.gz a partir dos XML (ThML) do CCEL. Uso: python3 -I scripts/build-dicionarios.py <pasta-dos-xml> api/_data
# Só lê texto (sem interpretador de XML). Origem e conferência: api/_data/ORIGEM.md
import gzip, hashlib, html, json, re, sys
origem, destino = sys.argv[1], sys.argv[2]
for arquivo, nome in (('easton_ebd2.xml', 'easton'), ('smith_bibledict.xml', 'smith')):
    bruto = open(f'{origem}/{arquivo}', 'rb').read()
    verbetes = {}
    for termo, corpo in re.findall(r'<term\b[^>]*>(.*?)</term>\s*<def\b[^>]*>(.*?)</def>', bruto.decode('utf-8'), re.S):
        def limpa(t):
            t = re.sub(r'</(p|li|h\d)>', ' ', t)
            t = html.unescape(re.sub(r'<[^>]+>', '', t))
            t = re.sub(r'\([^()]*\d+:\d+[^()]*\)', '', t)  # referências bíblicas: a aula já tem o texto
            return re.sub(r'\s+([.,;:])', r'\1', re.sub(r'\s+', ' ', t)).strip()
        k, v = limpa(termo), limpa(corpo)
        if k and v:
            verbetes[k] = (verbetes[k] + ' ' + v) if k in verbetes else v
    saida = json.dumps(verbetes, ensure_ascii=False, separators=(',', ':')).encode()
    with open(f'{destino}/{nome}.json.gz', 'wb') as f:
        f.write(gzip.compress(saida, 9, mtime=0))
    print(nome, len(verbetes), 'verbetes;', len(saida), 'bytes;', 'sha256 do XML', hashlib.sha256(bruto).hexdigest())
