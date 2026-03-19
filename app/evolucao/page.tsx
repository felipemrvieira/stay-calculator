import Link from "next/link";

function SectionCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[1.6rem] border border-[#e9e9e9] bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.05)]">
      <h2 className="text-xl font-semibold tracking-tight text-[#222222] sm:text-2xl">
        {title}
      </h2>
      <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#5e5e5e] sm:text-base">
        {children}
      </div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#7b61b5]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function EvolucaoPage() {
  return (
    <main className="min-h-screen bg-white text-[#222222]">
      <header className="border-b border-[#ececec]">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#7b61b5] text-base font-extrabold text-[#f0da67]">
              h
            </span>
            <span className="text-base font-semibold tracking-tight text-[#7b61b5]">
              hospedin stays
            </span>
          </div>
          <Link
            className="rounded-full border border-[#e8e1f7] bg-[#f6f2ff] px-4 py-2 text-sm font-semibold text-[#7b61b5] transition-colors hover:bg-[#ede6ff]"
            href="/"
          >
            Voltar para calculadora
          </Link>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-5 py-8 sm:px-8 sm:py-10">
        <section className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7b61b5]">
            Roadmap técnico
          </p>
          <h1 className="max-w-4xl text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
            Evolução do Stay Calculator para produção
          </h1>
          <p className="max-w-4xl text-sm leading-relaxed text-[#5e5e5e] sm:text-base">
            Esta página descreve como a versão atual pode evoluir para um produto
            completo, com backend em Rails, persistência de dados, autenticação e
            monitoramento.
          </p>
        </section>

        <SectionCard title="Fase 1: API Rails e persistência">
          <BulletList
            items={[
              "Criar API Rails 8 em modo API-only com PostgreSQL.",
              "Modelar entidades: Property, RatePlan, ReservationQuote e User.",
              "Expor endpoint de cotação para centralizar a regra de negócio no backend.",
              "Salvar histórico de simulações para análise comercial e suporte.",
            ]}
          />
          <div className="rounded-2xl border border-[#efefef] bg-[#fafafa] p-4 font-mono text-xs text-[#494949] sm:text-sm">
            POST /api/v1/quotes
            <br />
            {"{ accommodation_id, check_in, check_out, adults }"}
            <br />
            {"=> { nights, nightly_subtotal, cleaning_fee, discount, total }"}
          </div>
        </SectionCard>

        <SectionCard title="Fase 2: Integração frontend + backend">
          <BulletList
            items={[
              "Substituir cálculo local por chamada HTTP para a API Rails.",
              "Implementar client/service layer no frontend para desacoplar transporte.",
              "Adicionar estados de loading, erro de rede e retry automático.",
              "Introduzir versionamento de contrato (v1, v2) para evitar quebras no app.",
            ]}
          />
        </SectionCard>

        <SectionCard title="Fase 3: Segurança e autenticação">
          <BulletList
            items={[
              "Adicionar autenticação com JWT (ou session cookie) para rotas privadas.",
              "Criar perfis: admin (gestão de tarifas) e operação (consulta de cotações).",
              "Aplicar rate limit na API e validação forte de parâmetros no backend.",
              "Registrar auditoria de alterações em tarifa e taxa de limpeza.",
            ]}
          />
        </SectionCard>

        <SectionCard title="Fase 4: Qualidade, observabilidade e deploy">
          <BulletList
            items={[
              "Testes: unitários (regra de cálculo), integração (endpoint) e E2E (fluxo da tela).",
              "Observabilidade com logs estruturados, métricas e tracing.",
              "CI/CD com lint, testes e build automatizados a cada pull request.",
              "Deploy: frontend em Vercel e API Rails em Render/Fly/Heroku com PostgreSQL gerenciado.",
            ]}
          />
        </SectionCard>

        <SectionCard title="Melhorias de produto">
          <BulletList
            items={[
              "Calendário com bloqueio de datas indisponíveis.",
              "Cupons/promos com regras por período e canal.",
              "Simulação de ocupação máxima por acomodação.",
              "Painel interno para edição de tarifas sem deploy.",
            ]}
          />
        </SectionCard>
      </div>
    </main>
  );
}
