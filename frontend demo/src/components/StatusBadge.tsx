import type { AppointmentStatus } from "../types";

const styles: Record<AppointmentStatus, string> = {
  pending: "bg-[#fff4dc] text-[#7a4b00]",
  confirmed: "bg-[#eef8f2] text-[#14532f]",
  declined: "bg-[#fdf0ef] text-[#7a1914]",
};
const labels: Record<AppointmentStatus, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  declined: "Declined",
};

export default function StatusBadge({ status }: { status: AppointmentStatus }) {
  return (
    <span
      className={`rounded-sm px-2 py-0.5 text-sm font-medium ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}
