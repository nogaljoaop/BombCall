# Plano: 002-novo-visual

## Decisões

- **Geometria**: `frontend/scripts/map-gen/` lê o CS2 instalado (só leitura) e gera contornos vetoriais
  simplificados e rotas pela malha de navegação. Só o JSON resultante entra no projeto; nenhuma
  textura ou arquivo do jogo é copiado. O app não depende do jogo para rodar.
- **Dados**: callouts em pixels do radar; estratégias em notação curta (`src/data/tactics.ts`).
- **Interface**: CSS puro com variáveis (Tailwind removido) e fonte Archivo empacotada (OFL).
- **Armazenamento**: mesma chave `bombcall_cs2_pro_v2`, só com campos opcionais novos
  (`contracts/local-storage.schema.json`), então o histórico antigo continua válido.

## Constitution Check (1.3.0)

| Princípio | Situação |
|---|---|
| I. Stack | Atende no frontend; backend Rust adiado para a feature de backend |
| II. Offline e PWA | Offline atende; PWA instalável adiado |
| III. Dados | Adiado: segue em `localStorage` até existir o backend |
| IV. Interface | Visual novo depende da emenda 1.2.0 (falta o ok do segundo sócio); inglês adiado; acessibilidade atende |
| IV. Artes da Valve | Só contornos simplificados derivados do radar. Site de demonstração com aviso de projeto de fã. **Rever antes de vender** |
| V. Firefox | Atende (E2E no Firefox) |
| VI. Qualidade | Testes, comentários e revisão pelo `revisor-senior` |
| VII. Licença | Archivo é OFL; demais dependências MIT/Apache |
