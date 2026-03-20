"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  BookingFieldErrors,
  BookingFormValues,
  getNightsPreview,
  hasFieldErrors,
  INITIAL_BOOKING_FORM,
  validateBookingForm,
} from "@/lib/booking-form";
import { parseDateInput } from "@/lib/date-input";
import { CalculateTarifarioData, calculateTarifario } from "@/lib/tarifario";

export function useStayCalculator() {
  const [form, setForm] = useState<BookingFormValues>(INITIAL_BOOKING_FORM);
  const [result, setResult] = useState<CalculateTarifarioData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<BookingFieldErrors>({});
  const [isLoading, setIsLoading] = useState(false);

  const checkInDate = useMemo(() => parseDateInput(form.checkIn), [form.checkIn]);
  const checkOutDate = useMemo(
    () => parseDateInput(form.checkOut),
    [form.checkOut],
  );
  const nightsPreview = useMemo(() => getNightsPreview(form), [form]);
  const submitDisabled = !checkInDate || !checkOutDate || form.adults < 1;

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

  return {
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
  };
}
