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
    <div className="flex items-center justify-between gap-2 border-b border-[#e9ddd0] py-2 text-sm last:border-none">
      <span className="text-[#705d4f]">{label}</span>
      <span className="text-right font-semibold text-[#34271f]">{value}</span>
    </div>
  );
}

export function ResultCard({ result }: ResultCardProps) {
  if (!result) {
    return (
      <section className="rounded-[1.75rem] border border-dashed border-[#cdb8a4] bg-[#fffaf3] p-6 text-[#7b6657]">
        <h3 className="[font-family:var(--font-cormorant)] text-2xl font-semibold text-[#3a2d24]">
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
    <section className="rounded-[1.75rem] border border-[#d8c9ba] bg-[#fffefb] p-6 shadow-[0_16px_48px_-36px_rgba(58,35,20,0.8)]">
      <div className="mb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#9a856f]">
          Resultado
        </p>
        <h3 className="[font-family:var(--font-cormorant)] text-3xl font-semibold text-[#2f241c]">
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

      <div className="mt-5 rounded-xl bg-[#f5ede2] px-4 py-3">
        <p className="text-xs uppercase tracking-[0.2em] text-[#7c6757]">Total final</p>
        <p className="text-2xl font-bold text-[#9d4b36]">
          {formatCurrency(result.total)}
        </p>
        {result.weekendNights > 0 && (
          <p className="mt-1 text-xs text-[#6f5a4d]">
            {result.weekendNights} noite(s) com acréscimo de fim de semana.
          </p>
        )}
      </div>
    </section>
  );
}
