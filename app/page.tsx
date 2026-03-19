"use client";

import { FormEvent, useState } from "react";
import {
  AccommodationId,
  ACCOMMODATIONS,
  CalculateTarifarioData,
  calculateTarifario,
} from "@/lib/tarifario";

type FormState = {
  accommodationId: AccommodationId;
  checkIn: string;
  checkOut: string;
  adults: number;
};

const INITIAL_FORM: FormState = {
  accommodationId: "suite-jardim",
  checkIn: "",
  checkOut: "",
  adults: 2,
};

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export default function Home() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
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
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col gap-8 px-6 py-12">
      <header className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">
          Stay Calculator
        </p>
        <h1 className="text-3xl font-semibold text-zinc-900">
          Simulação de valor da estadia
        </h1>
      </header>

      <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <label className="grid gap-2">
            <span className="text-sm font-medium text-zinc-700">Acomodação</span>
            <select
              className="rounded-xl border border-zinc-300 px-3 py-2"
              value={form.accommodationId}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  accommodationId: event.target.value as AccommodationId,
                }))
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
            <label className="grid gap-2">
              <span className="text-sm font-medium text-zinc-700">Check-in</span>
              <input
                className="rounded-xl border border-zinc-300 px-3 py-2"
                type="date"
                value={form.checkIn}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    checkIn: event.target.value,
                  }))
                }
              />
            </label>

            <label className="grid gap-2">
              <span className="text-sm font-medium text-zinc-700">Check-out</span>
              <input
                className="rounded-xl border border-zinc-300 px-3 py-2"
                type="date"
                value={form.checkOut}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    checkOut: event.target.value,
                  }))
                }
              />
            </label>
          </div>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-zinc-700">Adultos</span>
            <input
              className="rounded-xl border border-zinc-300 px-3 py-2"
              min={1}
              type="number"
              value={form.adults}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  adults: Number(event.target.value),
                }))
              }
            />
          </label>

          <button
            className="mt-2 rounded-xl bg-zinc-900 px-4 py-3 font-semibold text-zinc-50 transition-colors hover:bg-zinc-700"
            disabled={isLoading}
            type="submit"
          >
            {isLoading ? "Calculando..." : "Calcular valor da estadia"}
          </button>
        </form>
      </section>

      {error && (
        <section className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-red-700">
          {error}
        </section>
      )}

      {result && (
        <section className="space-y-2 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-950">
          <h2 className="text-lg font-semibold">Resumo</h2>
          <p>Acomodação: {result.accommodationName}</p>
          <p>Noites: {result.nights}</p>
          <p>Adultos: {result.adults}</p>
          <p>Diárias: {formatCurrency(result.nightlySubtotal)}</p>
          <p>Taxa de limpeza: {formatCurrency(result.cleaningFee)}</p>
          {result.discountValue > 0 && (
            <p>Desconto da estadia: -{formatCurrency(result.discountValue)}</p>
          )}
          <p className="text-xl font-semibold">
            Total final: {formatCurrency(result.total)}
          </p>
        </section>
      )}
    </main>
  );
}
