import { Link } from "react-router-dom";
import { btnPrimary } from "../../components/ui";
import {
  sampleAppointments,
  sampleProfile,
} from "../../data/sample";
import { formatDate } from "../../lib/format";
import { getVisits } from "../../lib/visits";

export default function StudentDashboard() {
  const next = sampleAppointments.find((a) => a.status !== "declined");
  const visits = getVisits().filter(
    (visit) => visit.fileNo === sampleProfile.fileNo,
  );
  return (
    <div className="space-y-6">
      <h1 className="font-serif text-2xl font-bold">
        Welcome, {sampleProfile.name}
      </h1>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="border border-line bg-white p-4">
          <p className="text-sm text-muted">File number</p>
          <p className="text-xl font-semibold">{sampleProfile.fileNo}</p>
        </div>
        <div className="border border-line bg-white p-4">
          <p className="text-sm text-muted">Next appointment</p>
          <p className="text-xl font-semibold">
            {next ? formatDate(next.date) : "None booked"}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-between border border-line bg-white p-4">
        <span>Need to see a doctor?</span>
        <Link to="/student/appointments" className={btnPrimary}>
          Book appointment
        </Link>
      </div>
      <section className="border border-line bg-white p-4">
        <h2 className="mb-2 font-serif text-lg font-semibold">Recent visits</h2>
        <ul className="divide-y divide-line">
          {visits.slice(0, 3).map((v) => (
            <li key={v.id} className="py-2">
              {formatDate(v.date)} · {v.complaint} · {v.attendedBy}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
