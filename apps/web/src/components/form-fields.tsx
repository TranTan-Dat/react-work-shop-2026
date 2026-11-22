import { forwardRef, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { cn } from "../utils/cn";

const controlClass =
  "w-full rounded-[10px] border bg-white px-[30px] text-base text-black outline-none transition-colors placeholder:text-subtle focus-visible:ring-2 focus-visible:ring-brand";

type FieldShellProps = {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
  className?: string;
};

export function FieldShell({ label, htmlFor, error, children, className }: FieldShellProps) {
  return (
    <div className={cn("grid gap-5", className)}>
      <label className="font-medium" htmlFor={htmlFor}>
        {label}
      </label>
      {children}
      {error ? (
        <p className="-mt-3 text-sm text-danger" id={`${htmlFor}-error`} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string; id: string };

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, error, id, className, ...props },
  ref,
) {
  return (
    <FieldShell error={error} htmlFor={id} label={label}>
      <input
        aria-describedby={error ? `${id}-error` : undefined}
        aria-invalid={error ? true : undefined}
        className={cn(controlClass, "h-[75px]", error ? "border-danger" : "border-subtle", className)}
        id={id}
        ref={ref}
        {...props}
      />
    </FieldShell>
  );
});

type SelectFieldProps = SelectHTMLAttributes<HTMLSelectElement> & { label: string; error?: string; id: string; options: string[] };

export const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(function SelectField(
  { label, error, id, options, className, ...props },
  ref,
) {
  return (
    <FieldShell error={error} htmlFor={id} label={label}>
      <select
        aria-describedby={error ? `${id}-error` : undefined}
        aria-invalid={error ? true : undefined}
        className={cn(controlClass, "h-[75px] text-subtle", error ? "border-danger" : "border-subtle", className)}
        id={id}
        ref={ref}
        {...props}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </FieldShell>
  );
});

type TextAreaFieldProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string; error?: string; id: string };

export const TextAreaField = forwardRef<HTMLTextAreaElement, TextAreaFieldProps>(function TextAreaField(
  { label = "", error, id, className, ...props },
  ref,
) {
  return (
    <FieldShell error={error} htmlFor={id} label={label}>
      <textarea
        aria-describedby={error ? `${id}-error` : undefined}
        aria-invalid={error ? true : undefined}
        className={cn(controlClass, "min-h-[75px] py-6", error ? "border-danger" : "border-subtle", className)}
        id={id}
        ref={ref}
        {...props}
      />
    </FieldShell>
  );
});
