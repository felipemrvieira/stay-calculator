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
  onChange: (nextValues: BookingFormValues) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function BookingForm({
  values,
  isLoading,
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
    <section className="rounded-[2rem] border border-[#d6c8b8] bg-[#fffaf2]/90 p-6 shadow-[0_16px_50px_-34px_rgba(43,24,10,0.8)] backdrop-blur-sm sm:p-8">
      <div className="mb-6 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8f7d6c]">
          Reserva
        </p>
        <h2 className="[font-family:var(--font-cormorant)] text-3xl font-semibold text-[#2a1e17] sm:text-4xl">
          Simule sua estadia
        </h2>
      </div>

      <form className="grid gap-5" onSubmit={onSubmit}>
        <label className="grid gap-2">
          <span className="text-sm font-semibold text-[#4f3f34]">Acomodação</span>
          <select
            className="h-12 rounded-xl border border-[#d9cdbc] bg-[#fffdf9] px-3 text-[#2f241c] outline-none transition-all focus:border-[#9d4b36] focus:ring-2 focus:ring-[#9d4b36]/20"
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

        <div className="grid gap-5 sm:grid-cols-2">
          <label className="grid gap-2">
            <span className="text-sm font-semibold text-[#4f3f34]">Check-in</span>
            <input
              className="h-12 rounded-xl border border-[#d9cdbc] bg-[#fffdf9] px-3 text-[#2f241c] outline-none transition-all focus:border-[#9d4b36] focus:ring-2 focus:ring-[#9d4b36]/20"
              type="date"
              value={values.checkIn}
              onChange={(event) => updateField("checkIn", event.target.value)}
            />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-semibold text-[#4f3f34]">Check-out</span>
            <input
              className="h-12 rounded-xl border border-[#d9cdbc] bg-[#fffdf9] px-3 text-[#2f241c] outline-none transition-all focus:border-[#9d4b36] focus:ring-2 focus:ring-[#9d4b36]/20"
              type="date"
              value={values.checkOut}
              onChange={(event) => updateField("checkOut", event.target.value)}
            />
          </label>
        </div>

        <label className="grid gap-2">
          <span className="text-sm font-semibold text-[#4f3f34]">
            Número de adultos
          </span>
          <input
            className="h-12 rounded-xl border border-[#d9cdbc] bg-[#fffdf9] px-3 text-[#2f241c] outline-none transition-all focus:border-[#9d4b36] focus:ring-2 focus:ring-[#9d4b36]/20"
            min={1}
            type="number"
            value={values.adults}
            onChange={(event) => {
              const parsedAdults = Number(event.target.value);
              updateField("adults", Number.isNaN(parsedAdults) ? 0 : parsedAdults);
            }}
          />
        </label>

        <button
          className="mt-2 h-12 rounded-xl bg-[#9d4b36] px-4 text-sm font-semibold tracking-[0.06em] text-[#fff8f3] transition-colors hover:bg-[#853d2b] disabled:cursor-not-allowed disabled:bg-[#cfb1a8]"
          disabled={isLoading}
          type="submit"
        >
          {isLoading ? "Calculando..." : "Calcular valor da estadia"}
        </button>
      </form>
    </section>
  );
}
