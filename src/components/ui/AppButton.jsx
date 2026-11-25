export default function AppButton({ children, type = 'button', disabled = false }) {
  return <button className="button" type={type} disabled={disabled}>{children}</button>
}
