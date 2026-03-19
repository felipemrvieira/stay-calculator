type SuccessAlertProps = {
  message: string;
};

export function SuccessAlert({ message }: SuccessAlertProps) {
  return (
    <section
      aria-live="polite"
      className="animate-fade-in-up rounded-2xl border border-[#d9f0d3] bg-[#f2fbef] px-4 py-3 text-sm font-medium text-[#2f7a1f]"
    >
      {message}
    </section>
  );
}
