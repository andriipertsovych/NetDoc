export default function AppButton({ children, type = 'button', disabled = false, onClick, variant = 'primary', ...props }) {
  return <button className={`button ${variant}`} type={type} disabled={disabled} onClick={onClick} {...props}>{children}</button>
}
