import { Status } from "@/lib/site-data";

interface StatusTagProps {
  status: Status;
  className?: string;
}

export function StatusTag({ status, className = "" }: StatusTagProps) {
  // Dot Color mapping:
  // - Completed: Green dot
  // - Ongoing: Yellow dot
  const dotClass = status === "Ongoing" ? "dot-ongoing" : "dot-completed";

  return (
    <span className={`status-tag status-tag-${status.toLowerCase()} ${className}`}>
      <span className={`status-dot ${dotClass}`} aria-hidden="true" />
      <span className="status-label">{status}</span>
    </span>
  );
}
