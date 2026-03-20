# Stay Calculator

Calculadora de estadia desenvolvida para o desafio técnico da Hospedin.

O app permite:
- selecionar acomodação;
- escolher check-in e check-out;
- informar número de adultos;
- calcular e exibir valor final da reserva.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4

## Como executar

### Pré-requisitos

- Node.js 20+
- npm 10+

### Passos

```bash
npm install
npm run dev
```

Acesse: `http://localhost:3000`

### Comandos úteis

```bash
npm run lint
npm run build
```

## Regras Implementadas

### Acomodações

- **Suíte Jardim**
- Diária: `R$ 300`
- Mínimo: `2` noites
- Taxa de limpeza: `R$ 80`

- **Chalé Família**
- Diária: `R$ 450`
- Mínimo: `2` noites
- Taxa de limpeza: `R$ 100`

### Regras de preço

- Sábado e domingo têm acréscimo de `20%` na diária.
- Estadias com mais de `7` noites têm desconto de `10%` sobre o total calculado (`diárias + taxa de limpeza`).

### Validações

- Check-out deve ser posterior ao check-in.
- A estadia deve respeitar o mínimo de noites da acomodação.
- Campos obrigatórios com feedback visual.
- Número de adultos deve ser maior ou igual a `1`.
- Entrada de datas no padrão BR (`DD/MM/AAAA`) com suporte a calendário nativo.

## Resultado exibido ao usuário

- Nome da acomodação
- Número de noites
- Valor das diárias
- Taxa de limpeza
- Desconto (quando aplicável)
- Total final

## Página de evolução

- Rota: `/evolucao`
- Conteúdo: roadmap técnico de evolução para produção (API Rails, integração frontend/backend, autenticação, qualidade, observabilidade e deploy).

## Decisões Técnicas

- **Regra de negócio desacoplada da UI**
- `calculateTarifario()` em `lib/tarifario.ts`.

- **Validação e estado separados**
- Regras de formulário em `lib/booking-form.ts`.
- Estado/fluxo da tela no hook `hooks/useStayCalculator.ts`.

- **Utilitários de data centralizados**
- Conversões e parsing em `lib/date-input.ts` (`DD/MM/AAAA` e ISO por compatibilidade).

- **Componente reutilizável de data**
- `BrDateInput` encapsula máscara BR e abertura do calendário nativo.

- **Componentização simples e legível**
- `BookingForm`, `ResultCard`, `ErrorAlert`, `SuccessAlert`, `TariffRulesCard`.

## Estrutura do Projeto

```text
app/
  globals.css
  layout.tsx
  page.tsx
  evolucao/page.tsx
components/
  BrDateInput.tsx
  BookingForm.tsx
  ResultCard.tsx
  ErrorAlert.tsx
  SuccessAlert.tsx
  TariffRulesCard.tsx
hooks/
  useStayCalculator.ts
lib/
  booking-form.ts
  date-input.ts
  tarifario.ts
```

## Cenários validados

- Período inválido (check-out <= check-in)
- Menor que mínimo de noites
- Cálculo com finais de semana (acréscimo de 20%)
- Cálculo com mais de 7 noites (desconto de 10%)
- Troca entre acomodações com valores diferentes
- Preenchimento de datas no padrão BR com seleção via calendário

## Qualidade

- `npm run lint` sem erros
- `npm run build` sem erros
