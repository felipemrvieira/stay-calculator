"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { BookingForm, BookingFormValues } from "@/components/BookingForm";
import { ErrorAlert } from "@/components/ErrorAlert";
import { ResultCard } from "@/components/ResultCard";
import { SuccessAlert } from "@/components/SuccessAlert";
import { TariffRulesCard } from "@/components/TariffRulesCard";
import {
  ACCOMMODATIONS,
  CalculateTarifarioData,
  calculateTarifario,
} from "@/lib/tarifario";

const INITIAL_FORM: BookingFormValues = {
  accommodationId: "suite-jardim",
  checkIn: "",
  checkOut: "",
  adults: 2,
};

type BookingFieldErrors = {
  checkIn?: string;
  checkOut?: string;
  adults?: string;
};

function parseDateValue(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return null;
  }

  const parsedDate = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(parsedDate.getTime())) {
    return null;
  }

  return parsedDate;
}

function getNightsPreview(checkIn: string, checkOut: string): number | null {
  const checkInDate = parseDateValue(checkIn);
  const checkOutDate = parseDateValue(checkOut);

  if (!checkInDate || !checkOutDate) {
    return null;
  }

  return Math.floor(
    (checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24),
  );
}

function validateBookingForm(values: BookingFormValues): BookingFieldErrors {
  const errors: BookingFieldErrors = {};
  const checkInDate = parseDateValue(values.checkIn);
  const checkOutDate = parseDateValue(values.checkOut);
  const minimumNights = ACCOMMODATIONS[values.accommodationId].minimumNights;

  if (!values.checkIn || !checkInDate) {
    errors.checkIn = "Informe um check-in válido.";
  }

  if (!values.checkOut || !checkOutDate) {
    errors.checkOut = "Informe um check-out válido.";
  }

  if (!Number.isInteger(values.adults) || values.adults < 1) {
    errors.adults = "Informe ao menos 1 adulto.";
  }

  if (checkInDate && checkOutDate) {
    const nights = Math.floor(
      (checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24),
    );

    if (nights <= 0) {
      errors.checkOut = "O check-out deve ser após o check-in.";
    } else if (nights < minimumNights) {
      errors.checkOut = `Essa acomodação exige mínimo de ${minimumNights} noites.`;
    }
  }

  return errors;
}

function hasFieldErrors(errors: BookingFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}

export default function Home() {
  const [form, setForm] = useState<BookingFormValues>(INITIAL_FORM);
  const [result, setResult] = useState<CalculateTarifarioData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<BookingFieldErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const nightsPreview = getNightsPreview(form.checkIn, form.checkOut);
  const submitDisabled = !form.checkIn || !form.checkOut || form.adults < 1;

  function handleFormChange(nextFormValues: BookingFormValues) {
    setForm(nextFormValues);
    setError(null);
    setSuccessMessage(null);
    setFieldErrors({});
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateBookingForm(form);
    setFieldErrors(nextErrors);

    if (hasFieldErrors(nextErrors)) {
      setResult(null);
      setSuccessMessage(null);
      setError("Revise os campos destacados antes de calcular.");
      return;
    }

    setIsLoading(true);

    const calculation = calculateTarifario(form);

    if (!calculation.ok) {
      setResult(null);
      setSuccessMessage(null);
      setError(calculation.error.message);
      setIsLoading(false);
      return;
    }

    setResult(calculation.data);
    setError(null);
    setSuccessMessage(
      `Cálculo concluído: ${calculation.data.nights} noite(s) para ${calculation.data.adults} adulto(s).`,
    );
    setIsLoading(false);
  }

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
