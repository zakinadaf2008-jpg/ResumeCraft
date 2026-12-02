import type { ButtonHTMLAttributes, ReactNode, Ref } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
  ref?: Ref<HTMLButtonElement>;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-coral text-aubergine hover:brightness-95 focus-visible:outline-aubergine font-semibold shadow-xs',
  secondary:
    'bg-aubergine text-warm-white hover:bg-aubergine/90 focus-visible:outline-aubergine font-semibold',
  outline:
    'border border-control-border bg-paper text-aubergine hover:bg-warm-white focus-visible:outline-aubergine font-medium',
  danger:
    'bg-error text-paper hover:brightness-95 focus-visible:outline-error font-semibold',
  ghost:
    'bg-transparent text-aubergine hover:bg-aubergine/5 focus-visible:outline-aubergine font-medium',
};

export function Button({
  variant = 'primary',
  className = '',
  type = 'button',
  children,
  ref,
  ...props
}: ButtonProps) {
  return (
    <button
      ref={ref}
      type={type}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
