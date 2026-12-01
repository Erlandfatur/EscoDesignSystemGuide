import { useId } from "react";
import type {
  InputHTMLAttributes,
  ReactNode,
  Ref,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

function AlertTriangleIcon() {
  return (
    <svg className="ic" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
  label: string;
  help?: string;
  error?: string;
  id?: string;
  inputRef?: Ref<HTMLInputElement>;
}

/**
 * Canonical Esco TextField.
 * - Visible label sits above the input; placeholder is an example only, never the label.
 * - Helper text sits below; error replaces helper text with an icon and plain fix guidance.
 */
export function TextField({
  label,
  help,
  error,
  id: providedId,
  required,
  className,
  inputRef,
  ...input
}: TextFieldProps) {
  const generatedId = useId();
  const id = providedId ?? generatedId;
  const noteId = `${id}-note`;
  const hasNote = Boolean(error || help);

  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>
        {label}
        {required && (
          <span className="field-req" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <input
        ref={inputRef}
        id={id}
        required={required}
        className={["finp", className ?? ""].filter(Boolean).join(" ")}
        aria-invalid={error ? true : undefined}
        aria-describedby={hasNote ? noteId : undefined}
        {...input}
      />
      {hasNote && (
        <p
          id={noteId}
          className={error ? "field-error" : "field-help"}
          role={error ? "alert" : undefined}
        >
          {error && <AlertTriangleIcon />}
          <span>{error ?? help}</span>
        </p>
      )}
    </div>
  );
}

export interface TextAreaFieldProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> {
  label: string;
  help?: string;
  error?: string;
  id?: string;
  textareaRef?: Ref<HTMLTextAreaElement>;
}

/**
 * Canonical Esco multiline text field (e.g. Remarks, cancellation reason).
 */
export function TextAreaField({
  label,
  help,
  error,
  id: providedId,
  required,
  rows = 3,
  className,
  textareaRef,
  ...textarea
}: TextAreaFieldProps) {
  const generatedId = useId();
  const id = providedId ?? generatedId;
  const noteId = `${id}-note`;
  const hasNote = Boolean(error || help);

  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>
        {label}
        {required && (
          <span className="field-req" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <textarea
        ref={textareaRef}
        id={id}
        rows={rows}
        required={required}
        className={["ftext", className ?? ""].filter(Boolean).join(" ")}
        aria-invalid={error ? true : undefined}
        aria-describedby={hasNote ? noteId : undefined}
        {...textarea}
      />
      {hasNote && (
        <p
          id={noteId}
          className={error ? "field-error" : "field-help"}
          role={error ? "alert" : undefined}
        >
          {error && <AlertTriangleIcon />}
          <span>{error ?? help}</span>
        </p>
      )}
    </div>
  );
}

export interface SelectFieldProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "id"> {
  label: string;
  help?: string;
  error?: string;
  id?: string;
  selectRef?: Ref<HTMLSelectElement>;
  children: ReactNode;
}

/**
 * Canonical Esco Form Select (40px native <select className="finp">).
 * Visible label sits above; helper or error sits below, wired with useId + aria-describedby.
 */
export function SelectField({
  label,
  help,
  error,
  id: providedId,
  required,
  className,
  selectRef,
  children,
  ...select
}: SelectFieldProps) {
  const generatedId = useId();
  const id = providedId ?? generatedId;
  const noteId = `${id}-note`;
  const hasNote = Boolean(error || help);

  return (
    <div className="field">
      <label className="field-label" htmlFor={id}>
        {label}
        {required && (
          <span className="field-req" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <select
        ref={selectRef}
        id={id}
        required={required}
        className={["finp", className ?? ""].filter(Boolean).join(" ")}
        aria-invalid={error ? true : undefined}
        aria-describedby={hasNote ? noteId : undefined}
        {...select}
      >
        {children}
      </select>
      {hasNote && (
        <p
          id={noteId}
          className={error ? "field-error" : "field-help"}
          role={error ? "alert" : undefined}
        >
          {error && <AlertTriangleIcon />}
          <span>{error ?? help}</span>
        </p>
      )}
    </div>
  );
}
