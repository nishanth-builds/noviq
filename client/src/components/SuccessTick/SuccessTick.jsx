import "./SuccessTick.css";

export default function SuccessTick({ size = 84 }) {
  return (
    <svg className="tick" viewBox="0 0 52 52" width={size} height={size} aria-hidden="true">
      <circle cx="26" cy="26" r="24" /><path d="M14 27l8 8 16-17" />
    </svg>
  );
}
