import type { ReactNode } from "react";

interface Props {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}

export default function Field({ id, label, error, hint, children }: Props) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="mb-1.5 block text-[0.95rem] font-medium">
        {label}
        {hint && (
          <span className="block text-[0.85rem] font-normal text-muted">
            {hint}
          </span>
        )}
      </label>
      {children}
      {error && <p className="mt-1 text-sm text-[#b3261e]">{error}</p>}
    </div>
  );
}
