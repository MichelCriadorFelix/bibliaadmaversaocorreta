// Temas mais procurados, com os versículos já escolhidos: resposta na hora, sem IA.
// Formato: 'Nome|outras formas de pedir, separadas por vírgula|referências'
export const TEMAS = [
'Frieza espiritual|frieza,frio espiritual,esfriamento,esfriou,morno,mornidão,afastado de deus,primeiro amor,desânimo espiritual|ap.3.15 ap.3.16 ap.3.19 ap.3.20 ap.2.4 ap.2.5 mt.24.12 rm.12.11 sl.51.10 sl.51.12 tg.4.8 sl.85.6',
'Ansiedade|ansioso,preocupação,preocupado,nervoso,aflito|fp.4.6 fp.4.7 1pe.5.7 mt.6.25 mt.6.34 sl.55.22 sl.94.19 is.41.10 jo.14.27',
'Medo|temor,com medo,pavor|is.41.10 2tm.1.7 sl.23.4 sl.27.1 sl.56.3 js.1.9 1jo.4.18 dt.31.6',
'Tristeza|triste,depressão,angústia,abatido,choro,chorando|sl.34.18 sl.42.11 sl.30.5 mt.5.4 2co.1.3 2co.1.4 is.61.3 ap.21.4',
'Desânimo|desanimado,cansado,cansaço,fraqueza,sem forças,desistir|is.40.29 is.40.31 mt.11.28 gl.6.9 2co.12.9 js.1.9 fp.4.13 2cr.15.7',
'Perdão|perdoar,perdoado,mágoa|ef.4.32 cl.3.13 mt.6.14 mt.18.21 mt.18.22 1jo.1.9 sl.103.12 mc.11.25',
'Pecado|tentação,tentado,vício,cair em pecado|1co.10.13 tg.1.14 tg.4.7 rm.6.12 rm.6.23 sl.119.11 mt.26.41 pv.28.13',
'Arrependimento|arrepender,voltar para deus,reconciliação,desviado,filho pródigo|at.3.19 2cr.7.14 1jo.1.9 sl.51.17 lc.15.18 is.55.7 jl.2.13 ml.3.7',
'Fé|crer,confiança,confiar|hb.11.1 hb.11.6 rm.10.17 2co.5.7 mc.9.23 mt.17.20 pv.3.5 sl.37.5',
'Esperança|esperar em deus,futuro|jr.29.11 rm.15.13 rm.8.25 lm.3.21 lm.3.24 sl.42.5 hb.6.19 rm.5.5',
'Amor|amar,amor de deus|1co.13.4 1co.13.7 1co.13.13 jo.3.16 rm.5.8 1jo.4.8 1jo.4.19 jo.13.34',
'Paz|sossego,descanso|jo.14.27 jo.16.33 is.26.3 fp.4.7 sl.4.8 mt.11.28 rm.5.1 cl.3.15',
'Oração|orar,jejum,intercessão,busca de deus|1ts.5.17 mt.6.6 mt.7.7 jr.33.3 tg.5.16 fp.4.6 mt.17.21 jr.29.13',
'Cura|doença,doente,enfermidade,saúde|is.53.5 tg.5.14 tg.5.15 sl.103.3 jr.17.14 ex.15.26 mt.8.17 sl.41.3',
'Luto|morte,perda,saudade,falecimento|jo.11.25 1ts.4.13 1ts.4.14 sl.34.18 ap.21.4 mt.5.4 sl.116.15 2co.1.4',
'Família|lar,casa|js.24.15 sl.127.1 pv.22.6 ef.6.1 ef.6.4 at.16.31 sl.128.3 1tm.5.8',
'Casamento|marido,esposa,cônjuge|gn.2.24 mt.19.6 ef.5.25 ef.5.33 pv.18.22 pv.31.10 hb.13.4 ec.4.12',
'Filhos|criança,educação dos filhos,pais|sl.127.3 pv.22.6 dt.6.7 ef.6.4 cl.3.21 pv.29.17 mc.10.14 is.54.13',
'Dinheiro|finanças,dívida,riqueza,provisão,necessidade|fp.4.19 mt.6.33 1tm.6.10 hb.13.5 pv.22.7 sl.37.25 pv.3.9 mt.6.24',
'Dízimo e oferta|dízimo,oferta,contribuição,generosidade|ml.3.10 2co.9.6 2co.9.7 pv.3.9 lc.6.38 mt.23.23 at.20.35',
'Trabalho|emprego,desemprego,serviço|cl.3.23 pv.16.3 2ts.3.10 pv.14.23 ec.9.10 sl.90.17 mt.6.33',
'Salvação|salvo,ser salvo,novo nascimento|jo.3.3 jo.3.16 at.4.12 at.16.31 rm.10.9 rm.10.10 ef.2.8 ef.2.9 tt.3.5',
'Espírito Santo|batismo no espírito santo,consolador,dons|at.1.8 at.2.4 jo.14.16 jo.14.26 gl.5.22 1co.12.4 ef.5.18 rm.8.26',
'Santidade|santificação,pureza,consagração|1pe.1.16 hb.12.14 1ts.4.3 rm.12.1 rm.12.2 sl.119.9 2co.7.1 mt.5.8',
'Humildade|orgulho,soberba,vaidade|tg.4.6 1pe.5.6 pv.16.18 fp.2.3 mt.23.12 pv.11.2 mq.6.8',
'Sabedoria|direção,decisão,escolha,orientação|tg.1.5 pv.3.5 pv.3.6 pv.9.10 sl.32.8 sl.119.105 is.30.21 pv.16.9',
'Proteção|livramento,segurança,perigo,socorro,refúgio|sl.91.1 sl.91.11 sl.121.7 sl.121.8 sl.46.1 pv.18.10 2ts.3.3 sl.34.7',
'Gratidão|agradecimento,agradecer,ação de graças|1ts.5.18 sl.100.4 sl.103.2 cl.3.17 sl.107.1 ef.5.20',
'Louvor|adoração,adorar,louvar|sl.150.6 jo.4.24 sl.34.1 hb.13.15 sl.95.6 sl.100.2',
'Vitória|vencer,batalha,luta,guerra espiritual,armadura|rm.8.37 1co.15.57 ef.6.11 ef.6.12 2co.10.4 1jo.5.4 ex.14.14 2cr.20.15',
'Sofrimento|provação,tribulação,dificuldade,problemas,deserto|rm.8.18 rm.8.28 tg.1.2 tg.1.3 sl.34.19 1pe.4.12 2co.4.17 jo.16.33',
'Solidão|sozinho,abandonado,solitário|hb.13.5 sl.27.10 sl.68.6 mt.28.20 is.49.15 dt.31.8',
'Ira|raiva,nervosismo,paciência com o próximo|ef.4.26 pv.15.1 tg.1.19 tg.1.20 pv.14.29 pv.16.32',
'Paciência|esperar,espera,perseverança|sl.40.1 rm.12.12 tg.5.7 hb.10.36 ec.3.1 is.40.31 lc.21.19',
'Língua|fofoca,palavras,maledicência,mentira|tg.3.5 tg.3.6 pv.18.21 ef.4.29 pv.12.22 sl.141.3 pv.11.13',
'Inveja|ciúme,cobiça,comparação|pv.14.30 tg.3.16 gl.5.26 ex.20.17 1co.13.4 sl.37.1',
'Volta de Jesus|arrebatamento,segunda vinda,fim dos tempos|1ts.4.16 1ts.4.17 mt.24.36 mt.24.44 jo.14.3 at.1.11 ap.22.12 1co.15.52',
'Evangelismo|evangelizar,missões,pregar,ganhar almas|mc.16.15 mt.28.19 mt.28.20 at.1.8 rm.1.16 rm.10.14 2tm.4.2 pv.11.30',
'Igreja|comunhão,congregar,unidade|hb.10.25 sl.133.1 at.2.42 mt.18.20 1co.12.27 mt.16.18 sl.122.1',
'Amizade|amigo,companheiro|pv.17.17 pv.18.24 jo.15.13 ec.4.9 ec.4.10 pv.27.17 1co.15.33',
'Juventude|jovem,mocidade,adolescente|ec.12.1 sl.119.9 1tm.4.12 2tm.2.22 ec.11.9 1jo.2.14',
'Promessas de Deus|promessa,milagre,impossível|2co.1.20 lc.1.37 jr.32.27 nm.23.19 is.55.11 hb.10.23 mt.19.26',
];

const limpo = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

export function acharTema(consulta) {
    const q = limpo(consulta).replace(/^(versiculos? |textos? |passagens? )?(sobre |de |da |do )?/, '');
    if (q.length < 2) return null;
    let melhor = null;
    for (const linha of TEMAS) {
        const [nome, outras, refs] = linha.split('|');
        for (const forma of [nome, ...outras.split(',')].map(limpo)) {
            const nota = forma === q ? 1000 : ` ${q} `.includes(` ${forma} `) ? forma.length : (q.length >= 5 && forma.startsWith(q)) ? 1 : 0;
            if (nota && (!melhor || nota > melhor.nota)) melhor = { nota, nome, refs: refs.split(' ') };
        }
    }
    return melhor && { nome: melhor.nome, refs: melhor.refs };
}
