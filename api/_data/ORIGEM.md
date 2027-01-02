# Dicionários bíblicos em domínio público (lidos só pelo servidor)

| Arquivo | Obra | Verbetes | XML de origem (sha256) |
|---|---|---|---|
| easton.json.gz | M. G. Easton, Illustrated Bible Dictionary, 3a ed., 1897 | 3962 | easton_ebd2.xml (10e3f432e38ee8197c30a613576dc363af3f29fa4aa90ebd0782533df906e5f1) |
| smith.json.gz | William Smith, Smith's Bible Dictionary (edição CCEL, impressa em 1884) | 4555 | smith_bibledict.xml (f0aa85b544f70384e24715dcb172ea0b687f8d5646994335e84c8dc44e5aca43) |

- XML ThML da Christian Classics Ethereal Library (ccel.org), obtidos em 02/01/2027 do repositório
  https://github.com/neuu-org/bible-dictionary-dataset (commit b8e82aa7ca847f4d97fb432cd965e398a111333c,
  pasta data/00_raw/ccel/xml). O repositório declara CC BY 4.0 para a sua compilação (c) 2026 NEUU; as obras
  originais são de domínio público. Só o texto dos XML foi usado; nenhum script do repositório foi executado.
- Conversão: scripts/build-dicionarios.py (retira marcação e parênteses com referências bíblicas).
- Conferência por amostragem do Easton com outra cópia (github.com/garydavenport73/eastons-bible-dictionary-json):
  Sychar, Talent, Captivity, Well, Cubit, Penny e Furlong com o mesmo começo e o mesmo vocabulário.
  Samaria e Gerizim começam igual, mas diferem no tamanho. O Smith não teve segunda cópia.
- Não incluídos: ISBE (1915), por não ter sido obtida uma cópia em texto.
