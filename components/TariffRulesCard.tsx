import { ACCOMMODATIONS } from "@/lib/tarifario";

function RuleItem({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <li className="rounded-2xl border border-[#ededed] bg-[#fafafa] px-4 py-3">
      <p className="text-sm font-semibold text-[#222222]">{title}</p>
      <p className="mt-1 text-sm text-[#6a6a6a]">{description}</p>
    </li>
  );
}

export function TariffRulesCard() {
  return (
    <section className="animate-fade-in-up rounded-[1.6rem] border border-[#e9e9e9] bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.05)]">
      <h3 className="text-2xl font-semibold tracking-tight text-[#222222]">
        Regras aplicadas
      </h3>

      <ul className="mt-4 grid gap-3">
        <RuleItem
          title={ACCOMMODATIONS["suite-jardim"].name}
          description="Diária de R$ 300, mínimo de 2 noites e taxa de limpeza de R$ 80."
        />
        <RuleItem
          title={ACCOMMODATIONS["chale-familia"].name}
          description="Diária de R$ 450, mínimo de 2 noites e taxa de limpeza de R$ 100."
        />
        <RuleItem
          title="Finais de semana"
          description="Sábado e domingo recebem acréscimo de 20% na diária."
        />
        <RuleItem
          title="Estadias longas"
          description="Acima de 7 noites, desconto de 10% sobre o total."
        />
      </ul>
    </section>
  );
}
