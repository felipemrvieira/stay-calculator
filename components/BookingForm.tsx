import { FormEvent } from "react";
import { AccommodationId, ACCOMMODATIONS } from "@/lib/tarifario";

export type BookingFormValues = {
  accommodationId: AccommodationId;
  checkIn: string;
  checkOut: string;
  adults: number;
};

type BookingFormProps = {
  values: BookingFormValues;
  isLoading: boolean;
  submitDisabled?: boolean;
  nightsPreview: number | null;
  fieldErrors: {
    checkIn?: string;
    checkOut?: string;
    adults?: string;
  };
  onChange: (nextValues: BookingFormValues) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function BookingForm({
  values,
  isLoading,
  submitDisabled = false,
  nightsPreview,
  fieldErrors,
  onChange,
  onSubmit,
}: BookingFormProps) {
  function updateField<K extends keyof BookingFormValues>(
    field: K,
    value: BookingFormValues[K],
  ) {
    onChange({
      ...values,
      [field]: value,
    });
  }

  return (
    <section className="animate-fade-in-up rounded-[1.6rem] border border-[#e9e9e9] bg-white p-5 shadow-[0_8px_30px_rgba(0,0,0,0.06)] sm:p-7">
      <div className="mb-6 flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#6a6a6a]">
            Busca
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-[#222222] sm:text-3xl">
            Simular estadia
          </h2>
        </div>
        <span className="rounded-full bg-[#f2eefb] px-3 py-1 text-xs font-semibold text-[#7b61b5]">
          instantâneo
        </span>
      </div>

      <form className="grid gap-4" onSubmit={onSubmit}>
        <label className="grid gap-1.5">
          <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6a6a6a]">
            Acomodação
          </span>
          <select
            className="h-14 rounded-2xl border border-[#dddddd] bg-white px-4 text-sm font-medium text-[#222222] outline-none transition-all focus:border-[#222222] focus:ring-2 focus:ring-black/10"
            value={values.accommodationId}
            onChange={(event) =>
              updateField("accommodationId", event.target.value as AccommodationId)
            }
          >
            {Object.values(ACCOMMODATIONS).map((accommodation) => (
              <option key={accommodation.id} value={accommodation.id}>
                {accommodation.name}
              </option>
            ))}
          </select>
        </label>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1.5">
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6a6a6a]">
              Check-in
            </span>
            <input
              aria-invalid={Boolean(fieldErrors.checkIn)}
              className={`h-14 rounded-2xl bg-white px-4 text-sm font-medium text-[#222222] outline-none transition-all focus:ring-2 ${
                fieldErrors.checkIn
                  ? "border border-[#ff6b6b] focus:border-[#ff6b6b] focus:ring-[#ff6b6b]/20"
                  : "border border-[#dddddd] focus:border-[#222222] focus:ring-black/10"
              }`}
              required
              type="date"
              value={values.checkIn}
              onChange={(event) => updateField("checkIn", event.target.value)}
            />
            {fieldErrors.checkIn && (
              <span className="text-xs font-medium text-[#c13515]">
                {fieldErrors.checkIn}
              </span>
            )}
          </label>

          <label className="grid gap-1.5">
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6a6a6a]">
              Check-out
            </span>
            <input
              aria-invalid={Boolean(fieldErrors.checkOut)}
              className={`h-14 rounded-2xl bg-white px-4 text-sm font-medium text-[#222222] outline-none transition-all focus:ring-2 ${
                fieldErrors.checkOut
                  ? "border border-[#ff6b6b] focus:border-[#ff6b6b] focus:ring-[#ff6b6b]/20"
                  : "border border-[#dddddd] focus:border-[#222222] focus:ring-black/10"
              }`}
              min={values.checkIn || undefined}
              required
              type="date"
              value={values.checkOut}
              onChange={(event) => updateField("checkOut", event.target.value)}
            />
            {fieldErrors.checkOut && (
              <span className="text-xs font-medium text-[#c13515]">
                {fieldErrors.checkOut}
              </span>
            )}
          </label>
        </div>

        <label className="grid gap-1.5">
          <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6a6a6a]">
            Adultos
          </span>
          <input
            aria-invalid={Boolean(fieldErrors.adults)}
            className={`h-14 rounded-2xl bg-white px-4 text-sm font-medium text-[#222222] outline-none transition-all focus:ring-2 ${
              fieldErrors.adults
                ? "border border-[#ff6b6b] focus:border-[#ff6b6b] focus:ring-[#ff6b6b]/20"
                : "border border-[#dddddd] focus:border-[#222222] focus:ring-black/10"
            }`}
            min={1}
            required
            step={1}
            type="number"
            value={values.adults}
            onChange={(event) => {
              const parsedAdults = Number(event.target.value);
              updateField("adults", Number.isNaN(parsedAdults) ? 0 : parsedAdults);
            }}
          />
          {fieldErrors.adults && (
            <span className="text-xs font-medium text-[#c13515]">
              {fieldErrors.adults}
            </span>
          )}
        </label>

        <button
          className="mt-2 h-14 rounded-2xl bg-[#7b61b5] px-5 text-sm font-semibold tracking-[0.02em] text-white transition-colors hover:bg-[#694fa3] disabled:cursor-not-allowed disabled:bg-[#d4caea]"
          disabled={isLoading || submitDisabled}
          type="submit"
        >
          {isLoading ? "Calculando..." : "Calcular valor da estadia"}
        </button>

        <p className="rounded-xl bg-[#f7f7f7] px-3 py-2 text-xs font-medium text-[#595959]">
          {nightsPreview === null
            ? "Selecione check-in e check-out para visualizar a duração da estadia."
            : `Prévia: ${nightsPreview} noite(s) selecionada(s).`}
        </p>
      </form>
    </section>
  );
}
