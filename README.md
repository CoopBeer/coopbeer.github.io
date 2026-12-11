# CoopBeer

Site público da CoopBeer, iniciativa cooperativista em formação no Rio de Janeiro.

**Site:** https://coopbeer.github.io/

## Desenvolvimento

HTML e CSS estáticos, sem dependências de execução, fontes externas, cookies ou rastreadores. Para visualizar localmente:

```sh
python3 -m http.server 8000
```

Abra http://localhost:8000. Execute `python3 tests/check_site.py` para verificar a estrutura e os links locais.

## Publicação

GitHub Pages, a partir da raiz da branch `main`. Alterações no site são publicadas após atualização da branch e implantação pelo Pages.

## Conteúdo e identidade

A CoopBeer está em formação. A identidade visual desta versão é provisória e não utiliza a Cooperative Marque oficial. O encontro de 22/01/2027 é apresentado como previsto, sem anunciar a constituição jurídica ou condições de venda ainda não confirmadas.

O repositório é público. Use issues para tarefas, correções ou melhorias concretas do site. Não publique dados pessoais, informações financeiras internas ou convites de grupos privados no repositório.

### Identidade visual e imagens

- `assets/logo-original.webp`: recorte da imagem original da marca provisória fornecida pelo grupo.
- `assets/logo.webp`: versão com fundo transparente obtida do recorte original, sem alterar a geometria da marca.
- `assets/logo.svg` e `assets/favicon.svg`: versões vetorizadas provisórias.
- `assets/hero.webp`: imagem ilustrativa gerada por IA, com a marca aplicada a um copo. Não é fotografia documental nem representa um produto já comercializado pela CoopBeer. Exibida com o enquadramento completo.

Os arquivos são servidos localmente, sem bancos externos.
