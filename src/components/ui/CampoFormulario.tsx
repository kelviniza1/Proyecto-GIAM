import type { ReactNode } from "react";

type Props = {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  obligatorio?: boolean;
  children: (aria: { "aria-invalid": boolean; "aria-describedby"?: string }) => ReactNode;
};

const CampoFormulario = ({ id, label, error, hint, obligatorio = false, children }: Props) => {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={`form__field${error ? " has-error" : ""}`}>
      <label className="form__label" htmlFor={id}>
        {label}
        {obligatorio ? (
          <span className="form__required" aria-hidden="true">
            {" "}
            *
          </span>
        ) : (
          <span className="form__optional"> (opcional)</span>
        )}
      </label>

      {children({ "aria-invalid": Boolean(error), "aria-describedby": describedBy })}

      {hint && (
        <p className="form__hint" id={hintId}>
          {hint}
        </p>
      )}
      {error && (
        <p className="form__error" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
};

export default CampoFormulario;
