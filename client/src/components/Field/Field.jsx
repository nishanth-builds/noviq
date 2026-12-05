import "./Field.css";

/** Labelled form control. as="input" | "select" | "textarea". Label is optional. */
export default function Field({ label, as: Tag = "input", full = false, children, ...props }) {
  return (
    <label className={"field" + (full ? " field--full" : "")}>
      {label && <span className="field__label">{label}</span>}
      <Tag className="field__control" {...props}>{children}</Tag>
    </label>
  );
}
