import { useId, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from "react";
import { cn } from "../../lib/cn";

const fieldClasses = (hasError: boolean, className?: string) =>
  cn(
    "w-full rounded-sm border bg-surface-muted px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70",
    "transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30",
    hasError ? "border-danger" : "border-line",
    className,
  );

interface FieldWrapperProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}

function FieldWrapper({ id, label, error, hint, children }: FieldWrapperProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="text-xs text-ink-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="text-xs font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

const describedBy = (id: string, error?: string, hint?: string) =>
  error ? `${id}-error` : hint ? `${id}-hint` : undefined;

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
  label: string;
  error?: string;
  hint?: string;
  id?: string;
}

export const Input = ({ label, error, hint, id, className, ...props }: InputProps) => {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  return (
    <FieldWrapper id={fieldId} label={label} error={error} hint={hint}>
      <input
        id={fieldId}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedBy(fieldId, error, hint)}
        className={fieldClasses(Boolean(error), className)}
        {...props}
      />
    </FieldWrapper>
  );
};

interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> {
  label: string;
  error?: string;
  hint?: string;
  id?: string;
}

export const Textarea = ({ label, error, hint, id, className, rows = 5, ...props }: TextareaProps) => {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  return (
    <FieldWrapper id={fieldId} label={label} error={error} hint={hint}>
      <textarea
        id={fieldId}
        rows={rows}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedBy(fieldId, error, hint)}
        className={fieldClasses(Boolean(error), cn("resize-y", className))}
        {...props}
      />
    </FieldWrapper>
  );
};

export default Input;
