import "./Button.css";

/** <Button href="#x">link</Button> renders <a>, otherwise <button>. variant: "ghost" | "solid". */
export default function Button({ variant = "ghost", wide = false, className = "", children, ...props }) {
  const cls = ["btn", variant === "solid" && "btn--solid", wide && "btn--wide", className].filter(Boolean).join(" ");
  return props.href
    ? <a className={cls} {...props}>{children}</a>
    : <button type="button" className={cls} {...props}>{children}</button>;
}
