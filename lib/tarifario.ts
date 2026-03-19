const MS_IN_DAY = 1000 * 60 * 60 * 24;

export type AccommodationId = "suite-jardim" | "chale-familia";

type AccommodationConfig = {
  id: AccommodationId;
  name: string;
  nightlyRate: number;
  minimumNights: number;
  cleaningFee: number;
};

export const ACCOMMODATIONS: Record<AccommodationId, AccommodationConfig> = {
  "suite-jardim": {
    id: "suite-jardim",
    name: "Suíte Jardim",
    nightlyRate: 300,
    minimumNights: 2,
    cleaningFee: 80,
  },
  "chale-familia": {
    id: "chale-familia",
    name: "Chalé Família",
    nightlyRate: 450,
    minimumNights: 2,
    cleaningFee: 100,
  },
};

export type CalculateTarifarioInput = {
  accommodationId: AccommodationId;
  checkIn: string;
  checkOut: string;
  adults: number;
};

type TariffErrorCode =
  | "INVALID_ACCOMMODATION"
  | "INVALID_DATE"
  | "INVALID_PERIOD"
  | "MINIMUM_NIGHTS"
  | "INVALID_ADULTS";

export type CalculateTarifarioError = {
  code: TariffErrorCode;
  message: string;
};

export type CalculateTarifarioData = {
  accommodationName: string;
  adults: number;
  nights: number;
  weekendNights: number;
  nightlySubtotal: number;
  cleaningFee: number;
  discountValue: number;
  total: number;
};

export type CalculateTarifarioResult =
  | { ok: true; data: CalculateTarifarioData }
  | { ok: false; error: CalculateTarifarioError };

function parseDateOnly(dateValue: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateValue)) {
    return null;
  }

  const [year, month, day] = dateValue.split("-").map(Number);
  const parsedDate = new Date(Date.UTC(year, month - 1, day));

  if (
    parsedDate.getUTCFullYear() !== year ||
    parsedDate.getUTCMonth() !== month - 1 ||
    parsedDate.getUTCDate() !== day
  ) {
    return null;
  }

  return parsedDate;
}

function toMoney(value: number): number {
  return Number(value.toFixed(2));
}

function isWeekend(date: Date): boolean {
  const weekDay = date.getUTCDay();
  return weekDay === 0 || weekDay === 6;
}

export function calculateTarifario({
  accommodationId,
  checkIn,
  checkOut,
  adults,
}: CalculateTarifarioInput): CalculateTarifarioResult {
  const accommodation = ACCOMMODATIONS[accommodationId];

  if (!accommodation) {
    return {
      ok: false,
      error: {
        code: "INVALID_ACCOMMODATION",
        message: "A acomodação selecionada é inválida.",
      },
    };
  }

  if (!Number.isInteger(adults) || adults < 1) {
    return {
      ok: false,
      error: {
        code: "INVALID_ADULTS",
        message: "Informe ao menos 1 adulto para calcular a estadia.",
      },
    };
  }

  const checkInDate = parseDateOnly(checkIn);
  const checkOutDate = parseDateOnly(checkOut);

  if (!checkInDate || !checkOutDate) {
    return {
      ok: false,
      error: {
        code: "INVALID_DATE",
        message:
          "Datas inválidas. Preencha check-in e check-out no formato correto.",
      },
    };
  }

  const nights = Math.floor(
    (checkOutDate.getTime() - checkInDate.getTime()) / MS_IN_DAY,
  );

  if (nights <= 0) {
    return {
      ok: false,
      error: {
        code: "INVALID_PERIOD",
        message: "O check-out deve ser após o check-in.",
      },
    };
  }

  if (nights < accommodation.minimumNights) {
    return {
      ok: false,
      error: {
        code: "MINIMUM_NIGHTS",
        message: `${accommodation.name} exige mínimo de ${accommodation.minimumNights} noites.`,
      },
    };
  }

  let nightlySubtotal = 0;
  let weekendNights = 0;

  for (let offset = 0; offset < nights; offset += 1) {
    const currentDate = new Date(checkInDate.getTime() + offset * MS_IN_DAY);
    const weekendNight = isWeekend(currentDate);
    const currentNightlyRate = weekendNight
      ? accommodation.nightlyRate * 1.2
      : accommodation.nightlyRate;

    if (weekendNight) {
      weekendNights += 1;
    }

    nightlySubtotal += currentNightlyRate;
  }

  const subtotal = nightlySubtotal + accommodation.cleaningFee;
  const discountValue = nights > 7 ? subtotal * 0.1 : 0;
  const total = subtotal - discountValue;

  return {
    ok: true,
    data: {
      accommodationName: accommodation.name,
      adults,
      nights,
      weekendNights,
      nightlySubtotal: toMoney(nightlySubtotal),
      cleaningFee: toMoney(accommodation.cleaningFee),
      discountValue: toMoney(discountValue),
      total: toMoney(total),
    },
  };
}
