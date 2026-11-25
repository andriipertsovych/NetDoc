export default function StatusBadge({ status }) {
  return <span className="status" data-status={status}>{status}</span>
}
