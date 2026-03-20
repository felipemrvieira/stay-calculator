import { AccommodationId, ACCOMMODATIONS } from "@/lib/tarifario";
import { getNightsBetweenInputs, parseDateInput } from "@/lib/date-input";

export type BookingFormValues = {
  accommodationId: AccommodationId;
  checkIn: string;
  checkOut: string;
  adults: number;
};

export type BookingFieldErrors = {
  checkIn?: string;
  checkOut?: string;
  adults?: string;
};

export const INITIAL_BOOKING_FORM: BookingFormValues = {
  accommodationId: "suite-jardim",
  checkIn: "",
  checkOut: "",
  adults: 2,
};

export function getNightsPreview(values: BookingFormValues): number | null {
  return getNightsBetweenInputs(values.checkIn, values.checkOut);
}

export function validateBookingForm(values: BookingFormValues): BookingFieldErrors {
  const errors: BookingFieldErrors = {};
  const checkInDate = parseDateInput(values.checkIn);
  const checkOutDate = parseDateInput(values.checkOut);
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
    const nights = getNightsBetweenInputs(values.checkIn, values.checkOut);

    if (nights === null) {
      errors.checkOut = "Informe um check-out válido.";
    } else if (nights <= 0) {
      errors.checkOut = "O check-out deve ser após o check-in.";
    } else if (nights < minimumNights) {
      errors.checkOut = `Essa acomodação exige mínimo de ${minimumNights} noites.`;
    }
  }

  return errors;
}

export function hasFieldErrors(errors: BookingFieldErrors): boolean {
  return Object.keys(errors).length > 0;
}
