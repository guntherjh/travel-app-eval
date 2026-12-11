import type { ButtonHTMLAttributes } from "react";

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
}

export function ActionButton({ label, ...rest }: ActionButtonProps) {
  return (
    <button className="action-button" {...rest}>
      {label}
    </button>
  );
}
