"use client";

import { FormEvent, useState } from "react";
import { BookingForm, BookingFormValues } from "@/components/BookingForm";
import { ErrorAlert } from "@/components/ErrorAlert";
import { ResultCard } from "@/components/ResultCard";
import { TariffRulesCard } from "@/components/TariffRulesCard";
import { CalculateTarifarioData, calculateTarifario } from "@/lib/tarifario";

const INITIAL_FORM: BookingFormValues = {
  accommodationId: "suite-jardim",
  checkIn: "",
  checkOut: "",
  adults: 2,
};

export default function Home() {
  const [form, setForm] = useState<BookingFormValues>(INITIAL_FORM);
  const [result, setResult] = useState<CalculateTarifarioData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);

    const calculation = calculateTarifario(form);

    if (!calculation.ok) {
      setResult(null);
      setError(calculation.error.message);
      setIsLoading(false);
      return;
    }

    setResult(calculation.data);
    setError(null);
    setIsLoading(false);
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f5eee4] text-[#2f241b]">
      <div className="pointer-events-none absolute left-[-8rem] top-[-8rem] h-80 w-80 rounded-full bg-[#d5b189]/40 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-11rem] right-[-5rem] h-96 w-96 rounded-full bg-[#bd7f6d]/30 blur-3xl" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-10 sm:px-8 lg:py-14">
        <header className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8f7a68]">
            Hospedin Challenge
          </p>
          <h1 className="[font-family:var(--font-cormorant)] text-4xl leading-tight font-semibold text-[#261a13] sm:text-5xl">
            Calculadora de valor da estadia
          </h1>
          <p className="text-sm leading-relaxed text-[#675446] sm:text-base">
            Escolha acomodação, datas e hóspedes para calcular diárias, taxa de
            limpeza e total final da reserva.
          </p>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.06fr_0.94fr]">
          <BookingForm
            values={form}
            isLoading={isLoading}
            onChange={setForm}
            onSubmit={handleSubmit}
          />

          <div className="grid gap-6">
            {error && <ErrorAlert message={error} />}
            <ResultCard result={result} />
            <TariffRulesCard />
          </div>
        </section>
      </div>
    </main>
  );
}
