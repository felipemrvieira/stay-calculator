type ErrorAlertProps = {
  message: string;
};

export function ErrorAlert({ message }: ErrorAlertProps) {
  return (
    <section className="rounded-2xl border border-[#e3a7a2] bg-[#fff0ef] px-4 py-3 text-sm font-medium text-[#8e3430]">
      {message}
    </section>
  );
}
