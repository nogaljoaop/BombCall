# Quickstart: validar a migração

## Pré-requisitos
O Node.js **ainda não está instalado** nesta máquina. Instale e reabra o terminal:

```powershell
winget install OpenJS.NodeJS.LTS
```
```powershell
node --version
```

## Preparar o projeto (depois que as tarefas criarem `frontend/`)
```powershell
cd frontend
```
```powershell
npm install
```
```powershell
npx playwright install firefox
```

## Rodar e testar
```powershell
npm run dev
```
```powershell
npm test
```
```powershell
npm run test:e2e
```
```powershell
npm run build; npm run preview
```

## Cenários de validação
1. **Paridade de dados**: `npm test` passa, incluindo o teste que compara os 6 mapas com o HTML
   legado (SC-001).
2. **Fluxo completo**: no Firefox, escolher um mapa, trocar Bomb A/B e filtros, abrir uma
   estratégia, marcar inimigos e mortes de aliados, salvar o round e ver a leitura (SC-002).
3. **Persistência**: salvar rounds, recarregar a página e conferir mapa e histórico (US3).
4. **Dados do app antigo**: injetar no `localStorage` um valor no formato do legado e conferir que
   o app novo lê o histórico (SC-004). O navegador separa o armazenamento por origem, então a
   migração real é manual; o `frontend/README.md` explica como copiar o valor.
5. **Offline**: com a rede desligada (ou o teste E2E de rede), percorrer todos os fluxos. O teste
   falha se houver qualquer requisição para fora do servidor local (SC-003).
6. **Visual**: o teste E2E compara capturas de cada mapa e aba com as capturas de referência do
   HTML legado em `frontend/tests/e2e/baseline/`.
7. **Teclado e leitor de tela**: na aba Fim do Round, marcar um callout só com Tab e Enter/Espaço
   e conferir que o nome do callout e as contagens são anunciados.
8. **Tempo de resposta**: o teste E2E mede a troca de mapa e de aba abaixo de 100 ms (SC-005).

Resultado esperado: todos os testes passam e nenhuma requisição externa é registrada.
