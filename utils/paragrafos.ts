// Quebra um bloco longo em parágrafos curtos, só em fim de frase (abreviações como "Jo." não contam).
export function paragrafos(texto: string): string[] {
    const saida: string[] = [];
    const fimDeFrase = /[a-zà-ú)"”]{3}[.!?]["”]?\s+(?=[A-ZÀ-Ú"“])/g;
    let inicio = 0;
    while (fimDeFrase.exec(texto)) {
        const fim = fimDeFrase.lastIndex;
        if (fim - inicio >= 220 && texto.length - fim >= 120) {
            saida.push(texto.slice(inicio, fim).trim());
            inicio = fim;
        }
    }
    saida.push(texto.slice(inicio).trim());
    return saida;
}
