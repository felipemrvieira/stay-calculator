import { CalculateTarifarioData } from "@/lib/tarifario";

type ResultCardProps = {
  result: CalculateTarifarioData | null;
};

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2 border-b border-[#efefef] py-2.5 text-sm last:border-none">
      <span className="text-[#6a6a6a]">{label}</span>
      <span className="text-right font-semibold text-[#222222]">{value}</span>
    </div>
  );
}

export function ResultCard({ result }: ResultCardProps) {
  if (!result) {
    return (
      <section className="animate-fade-in-up rounded-[1.6rem] border border-dashed border-[#dddddd] bg-white p-6 text-[#6a6a6a] shadow-[0_8px_30px_rgba(0,0,0,0.05)]">
        <h3 className="text-2xl font-semibold tracking-tight text-[#222222]">
          Resultado da simulação
        </h3>
        <p className="mt-2 text-sm leading-relaxed">
          Preencha o formulário e clique em calcular para ver noites, diárias,
          taxa de limpeza e total final.
        </p>
      </section>
    );
  }

  return (
    <section className="animate-fade-in-up rounded-[1.6rem] border border-[#e9e9e9] bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6a6a6a]">
          Resultado
        </p>
        <h3 className="text-2xl font-semibold tracking-tight text-[#222222] sm:text-3xl">
          {result.accommodationName}
        </h3>
      </div>

      <div className="space-y-1">
        <SummaryRow label="Número de noites" value={`${result.nights}`} />
        <SummaryRow label="Número de adultos" value={`${result.adults}`} />
        <SummaryRow
          label="Valor das diárias"
          value={formatCurrency(result.nightlySubtotal)}
        />
        <SummaryRow
          label="Taxa de limpeza"
          value={formatCurrency(result.cleaningFee)}
        />
        {result.discountValue > 0 && (
          <SummaryRow
            label="Desconto (10%)"
            value={`-${formatCurrency(result.discountValue)}`}
          />
        )}
      </div>

      <div className="mt-5 rounded-2xl bg-[#f3eefb] px-4 py-3">
        <p className="text-xs uppercase tracking-[0.14em] text-[#6a6a6a]">Total final</p>
        <p className="text-2xl font-bold text-[#7b61b5]">
          {formatCurrency(result.total)}
        </p>
        {result.weekendNights > 0 && (
          <p className="mt-1 text-xs text-[#6a6a6a]">
            {result.weekendNights} noite(s) com acréscimo de fim de semana.
          </p>
        )}
      </div>
    </section>
  );
}
