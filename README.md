# CoopBeer

Site público da CoopBeer, iniciativa cooperativista em formação no Rio de Janeiro.

**Site:** https://coopbeer.github.io/

## Desenvolvimento

HTML, CSS e JavaScript estáticos, sem bibliotecas de execução, fontes externas, cookies ou rastreadores. A confirmação de idade guarda apenas a resposta na sessão local do navegador. Para visualizar localmente:

```sh
python3 -m http.server 8000
```

Abra http://localhost:8000. Execute `python3 tests/check_site.py` para verificar a estrutura e os links locais e `node --test tests/age-gate.test.js` para testar a confirmação de idade.

## Publicação

GitHub Pages, a partir da raiz da branch `main`. Alterações no site são publicadas após atualização da branch e implantação pelo Pages.

## Conteúdo e identidade

A CoopBeer está em formação. A identidade visual desta versão é provisória e não utiliza a Cooperative Marque oficial. O encontro de 22/01/2027 é apresentado como previsto, sem anunciar a constituição jurídica ou condições de venda ainda não confirmadas.

O rodapé contém uma referência visual ao movimento SomosCoop, vinculada ao seu site oficial e identificada como convite para conhecer o movimento. O arquivo `assets/somoscoop.webp` é a [marca oficial publicada pelo movimento](https://somos.coop.br/images/logo_somoscoop_verde.webp), sem alterações. Não é o carimbo de identificação de produtos e serviços, nem uma declaração de registro ou certificação da CoopBeer. A CoopBeer está em processo de constituição; confirmar com o Sistema OCB/RJ as condições de uso institucional da marca.

O repositório é público. Use issues para tarefas, correções ou melhorias concretas do site. Não publique dados pessoais, informações financeiras internas ou convites de grupos privados no repositório.

### Identidade visual e imagens

- `assets/logo-original.webp`: recorte da imagem original da marca provisória fornecida pelo grupo.
- `assets/logo.webp`: versão com fundo transparente obtida do recorte original, sem alterar a geometria da marca.
- `assets/logo.svg` e `assets/favicon.svg`: versões vetorizadas provisórias.
- `assets/hero.webp`: imagem ilustrativa gerada por IA, com a marca aplicada a um copo. Não é fotografia documental nem representa um produto já comercializado pela CoopBeer. Exibida com o enquadramento completo.

Os arquivos são servidos localmente, sem bancos externos.

### Consumo responsável e acesso por maiores de idade

O site é exclusivamente institucional: não há pedidos, pagamento, venda online ou cadastro de consumidores. Por precaução, o site utiliza uma confirmação de idade por autodeclaração, com o conteúdo inicialmente oculto e a decisão armazenada apenas no `sessionStorage` da aba. Não são coletados documentos, CPF, biometria ou data de nascimento.

A confirmação é um dispositivo de acesso seletivo inspirado no Anexo P do CONAR, não uma aferição confiável de idade conforme o ECA Digital. Não é controle de acesso ao servidor: o HTML e os arquivos estáticos são públicos. Antes de oferecer funcionalidades, produtos ou conteúdos legalmente restritos a menores, reavaliar o enquadramento e implementar os mecanismos confiáveis exigidos pelo art. 9º da Lei nº 15.211/2025, sem usar a autodeclaração como prova de idade.

Referências consultadas em 11/12/2026:

- [ECA, arts. 81 e 243](https://www.planalto.gov.br/ccivil_03/leis/l8069compilado.htm).
- [Lei Estadual RJ nº 6.153/2012, arts. 2º e 4º](https://www.legisweb.com.br/legislacao/?id=159903).
- [Código do CONAR, Anexo P e Resolução 02/2008](https://www.conar.org.br/codigos).
- [ECA Digital, art. 9º](https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/l15211.htm).
- [ANPD: Guia de Aferição de Idade, publicado em 09/12/2026](https://www.gov.br/anpd/pt-br/assuntos/noticias/anpd-publica-guia-sobre-mecanismos-de-afericao-de-idade-e-estende-prazo-para-plataformas-se-adaptarem-a-implantacao-dessas-solucoes).

Em operações presenciais no RJ, afixar avisos com a referência legal em todos os ambientes pertinentes, exigir documento oficial para comprovar maioridade e recusar o fornecimento quando ela não for comprovada. O aviso no site não substitui essas medidas.
