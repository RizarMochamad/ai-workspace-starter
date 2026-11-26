import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" };

const styles = {
  primary: "bg-neutral-900 text-white hover:bg-neutral-700 disabled:opacity-50",
  ghost: "text-neutral-600 hover:bg-neutral-100",
};

export function Button({ variant = "primary", className = "", ...props }: Props) {
  return (
    <button
      className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${styles[variant]} ${className}`}
      {...props}
    />
  );
}
