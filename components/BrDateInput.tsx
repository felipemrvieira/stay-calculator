import { RefObject, useRef } from "react";
import { brToIsoDate, formatBrDate, isoToBrDate } from "@/lib/date-input";

type BrDateInputProps = {
  label: string;
  value: string;
  onChange: (nextValue: string) => void;
  error?: string;
  minValue?: string;
  pickerAriaLabel: string;
};

function openPicker(pickerRef: RefObject<HTMLInputElement | null>): void {
  const input = pickerRef.current;
  if (!input) {
    return;
  }

  if (typeof input.showPicker === "function") {
    input.showPicker();
    return;
  }

  input.focus();
  input.click();
}

export function BrDateInput({
  label,
  value,
  onChange,
  error,
  minValue,
  pickerAriaLabel,
}: BrDateInputProps) {
  const pickerRef = useRef<HTMLInputElement | null>(null);

  return (
    <label className="grid gap-1.5">
      <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#6a6a6a]">
        {label}
      </span>
      <div className="relative">
        <input
          aria-invalid={Boolean(error)}
          className={`h-14 w-full rounded-2xl bg-white px-4 pr-12 text-sm font-medium text-[#222222] outline-none transition-all focus:ring-2 ${
            error
              ? "border border-[#ff6b6b] focus:border-[#ff6b6b] focus:ring-[#ff6b6b]/20"
              : "border border-[#dddddd] focus:border-[#222222] focus:ring-black/10"
          }`}
          inputMode="numeric"
          maxLength={10}
          placeholder="DD/MM/AAAA"
          required
          type="text"
          value={value}
          onChange={(event) => onChange(formatBrDate(event.target.value))}
        />

        <button
          aria-label={pickerAriaLabel}
          className="absolute right-3 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg border border-[#e4e4e4] bg-[#f8f8f8] text-[#555555] hover:bg-[#f0f0f0]"
          onClick={() => openPicker(pickerRef)}
          type="button"
        >
          <svg
            aria-hidden="true"
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M8 2V5M16 2V5M3 9H21M5 5H19C20.1046 5 21 5.89543 21 7V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V7C3 5.89543 3.89543 5 5 5Z"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
            />
          </svg>
        </button>

        <input
          ref={pickerRef}
          className="pointer-events-none absolute right-0 top-0 h-0 w-0 opacity-0"
          min={minValue ? brToIsoDate(minValue) || undefined : undefined}
          tabIndex={-1}
          type="date"
          value={brToIsoDate(value)}
          onChange={(event) => onChange(isoToBrDate(event.target.value))}
        />
      </div>
      {error && <span className="text-xs font-medium text-[#c13515]">{error}</span>}
    </label>
  );
}
