// Arte do devocional: escolhe a cena que mais combina com o texto do dia.
export const CENAS = ['natal','mar','cruz','manha','pastor','monte','campo','deserto','caminho','noite','promessa','fogo','ressurreicao','familia'] as const;
export type Cena = typeof CENAS[number];

// Cada termo vale pelo começo da palavra (sem acento). '=' exige a palavra inteira.
const TERMOS: Record<Cena, string[]> = {
    natal: ['natal','nascimento de jesus','nasceu','manjedoura','belem','=anjo','=anjos','vespera','emanuel','=magos'],
    mar: ['=mar','tempestade','barco','=onda','=ondas','vento','=aguas','naufrag','pescador','=redes'],
    cruz: ['cruz','calvario','sacrificio','=sangue','crucific','redencao','remissao','expiacao','cordeiro'],
    manha: ['manha','misericordia','renova','=novo','=nova','recomec','=luz','alvorada','amanhecer'],
    pastor: ['=pastor','ovelha','rebanho','aprisco','cajado','pastagens','salmos 23'],
    monte: ['=monte','=montanha','oracao no','=orar','orando','intercess','jejum','refugio','rocha','fortaleza'],
    campo: ['semente','semear','semeador','colheita','ceifa','trigo','=fruto','=frutos','frutific','videira','lavrador','seara'],
    deserto: ['deserto','=sede','peregrin','exodo','provacao','provacoes','mana','=areia','jornada no'],
    caminho: ['caminho','=passos','=andar','direcao','=guia','obedi','decisao','decisoes','discipul','=porta','vereda'],
    noite: ['=noite','trevas','=medo','ansiedade','angustia','descans','=paz','=sono','afli','choro','consol'],
    promessa: ['promessa','alianca','=noe','=arca','arco','diluvio','fidelidade','=fiel','esperanca'],
    fogo: ['=fogo','sarca','espirito santo','avivamento','pentecost','chama','=altar','santidade','moises','chamado'],
    ressurreicao: ['ressurrei','ressuscit','tumulo','sepulcro','=vive','vida eterna','vitoria sobre a morte','pascoa'],
    familia: ['familia','=lar','=casa','=filho','=filhos','=pais','=pai e','=mae','casamento','marido','esposa','irmaos'],
};

const limpar = (t?: string) => ' ' + (t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ') + ' ';

export function cenaDoDevocional(d: any): Cena {
    if (d?.cena && CENAS.includes(d.cena)) return d.cena;
    const partes: [string, number][] = [[limpar(d?.title), 6], [limpar(d?.reference), 4], [limpar(d?.verse_text), 3], [limpar(d?.summary), 2], [limpar(d?.body), 1]];
    let melhor: Cena | null = null, pontos = 0;
    for (const cena of CENAS) {
        let soma = 0;
        for (const termo of TERMOS[cena]) {
            const inteiro = termo.startsWith('=');
            const busca = ' ' + (inteiro ? termo.slice(1) + ' ' : termo);
            for (const [texto, peso] of partes) if (texto.includes(busca)) soma += peso;
        }
        if (soma > pontos) { pontos = soma; melhor = cena; }
    }
    if (melhor) return melhor;
    const neutras: Cena[] = ['manha','caminho','monte','campo'];
    const n = String(d?.date || d?.title || '').split('').reduce((a, c) => a + c.charCodeAt(0), 0);
    return neutras[n % neutras.length];
}

export const arteDaCena = (c: Cena) => `/assets/devocional/${c}.webp`;
