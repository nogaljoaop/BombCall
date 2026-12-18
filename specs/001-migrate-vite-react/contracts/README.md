# Contratos

Esta feature não expõe API. O único contrato externo é o formato salvo no navegador, que precisa
continuar idêntico ao do app legado para não perder histórico.

- [local-storage.schema.json](./local-storage.schema.json): formato do estado persistido.
  Chave: `bombcall_cs2_pro_v2`.
- Regra de leitura: valor ausente, inválido ou com mapa desconhecido é ignorado e o app abre no
  estado padrão (mapa `Mirage`, histórico vazio), sem mostrar erro.
- Regra de escrita: falha ao gravar (armazenamento cheio ou bloqueado) é ignorada em silêncio.
- A futura sincronização com o backend terá seu próprio contrato em outra feature.
