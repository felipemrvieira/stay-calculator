"use client";

import Link from "next/link";
import { BookingForm } from "@/components/BookingForm";
import { ErrorAlert } from "@/components/ErrorAlert";
import { ResultCard } from "@/components/ResultCard";
import { SuccessAlert } from "@/components/SuccessAlert";
import { TariffRulesCard } from "@/components/TariffRulesCard";
import { useStayCalculator } from "@/hooks/useStayCalculator";

export default function Home() {
  const {
    form,
    result,
    error,
    successMessage,
    fieldErrors,
    isLoading,
    nightsPreview,
    submitDisabled,
    handleFormChange,
    handleSubmit,
  } = useStayCalculator();

  return (
    <main className="min-h-screen bg-[#ffffff] text-[#222222]">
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
          <nav className="flex items-center gap-3">
            <Link
              className="hidden rounded-full border border-[#e8e1f7] bg-[#f6f2ff] px-4 py-2 text-sm font-semibold text-[#7b61b5] transition-colors hover:bg-[#ede6ff] sm:inline-flex"
              href="/evolucao"
            >
              Evolução do projeto
            </Link>
            <p className="hidden text-sm font-medium text-[#6a6a6a] lg:block">
              Challenge: calculadora de estadia
            </p>
          </nav>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-5 py-8 sm:px-8 sm:py-10">
        <section className="space-y-3">
          <h1 className="max-w-3xl text-3xl leading-tight font-semibold tracking-tight text-[#222222] sm:text-4xl">
            Quanto vai custar a sua próxima reserva?
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-[#6a6a6a] sm:text-base">
            Selecione acomodação, período e quantidade de adultos para calcular
            diárias, taxa de limpeza e total final com regras de fim de semana e
            desconto por estadia longa.
          </p>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
          <BookingForm
            values={form}
            isLoading={isLoading}
            submitDisabled={submitDisabled}
            nightsPreview={nightsPreview}
            fieldErrors={fieldErrors}
            onChange={handleFormChange}
            onSubmit={handleSubmit}
          />

          <div className="grid gap-6 lg:sticky lg:top-6 lg:self-start">
            {error && <ErrorAlert message={error} />}
            {successMessage && <SuccessAlert message={successMessage} />}
            <ResultCard result={result} />
            <TariffRulesCard />
          </div>
        </section>
      </div>
    </main>
  );
}
