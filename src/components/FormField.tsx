import type { ReactNode } from 'react';

interface FormFieldProps {
  id: string;
  label: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  children: ReactNode;
}

export function FormField({
  id,
  label,
  error,
  helperText,
  required = false,
  children,
}: FormFieldProps) {
  const errorId = `${id}-error`;
  const helperId = `${id}-helper`;

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-aubergine">
        <span>{label}</span>
        {required ? (
          <span className="ml-1 text-error" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      <div className="mt-1.5">{children}</div>
      {helperText && !error ? (
        <p id={helperId} className="mt-1 text-xs text-muted-ink">
          {helperText}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} role="alert" className="mt-1 text-xs font-medium text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function inputClassName(hasError: boolean): string {
  return `block min-h-11 w-full rounded-lg border bg-paper px-3 py-2 text-sm text-aubergine placeholder:text-muted-ink/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aubergine ${
    hasError ? 'border-error' : 'border-control-border'
  }`;
}

export function textareaClassName(hasError: boolean): string {
  return `block w-full rounded-lg border bg-paper px-3 py-2.5 text-sm leading-relaxed text-aubergine placeholder:text-muted-ink/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aubergine ${
    hasError ? 'border-error' : 'border-control-border'
  }`;
}
