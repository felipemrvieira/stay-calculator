import { ACCOMMODATIONS } from "@/lib/tarifario";

function RuleItem({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <li className="rounded-xl border border-[#e5d8ca] bg-[#fffcf8] px-4 py-3">
      <p className="text-sm font-semibold text-[#3a2d24]">{title}</p>
      <p className="mt-1 text-sm text-[#715e4e]">{description}</p>
    </li>
  );
}

export function TariffRulesCard() {
  return (
    <section className="rounded-[1.75rem] border border-[#dccdbd] bg-[#fff9f2] p-6">
      <h3 className="[font-family:var(--font-cormorant)] text-2xl font-semibold text-[#2f241c]">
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
