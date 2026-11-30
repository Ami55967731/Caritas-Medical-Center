import { sampleProfile } from "../../data/sample";
import { formatDate } from "../../lib/format";
import { getVisits } from "../../lib/visits";

export default function Records() {
  const visits = getVisits().filter(
    (visit) => visit.fileNo === sampleProfile.fileNo,
  );

  return (
    <div>
      <h1 className="mb-6 font-serif text-2xl font-bold">My records</h1>
      {visits.length === 0 ? (
        <p className="text-muted">No visits recorded yet.</p>
      ) : (
        <ul className="space-y-4">
          {visits.map((v) => (
            <li key={v.id} className="border border-line bg-white p-5">
              <p className="mb-2 font-serif text-lg font-semibold">
                {formatDate(v.date)} · Attended by {v.attendedBy}
              </p>
              <dl className="grid gap-x-6 gap-y-1 sm:grid-cols-[140px_1fr]">
                <dt className="text-muted">Complaint</dt>
                <dd>{v.complaint}</dd>
                <dt className="text-muted">Diagnosis</dt>
                <dd>{v.diagnosis}</dd>
                <dt className="text-muted">Treatment</dt>
                <dd>{v.treatment}</dd>
                <dt className="text-muted">Prescription</dt>
                <dd>{v.prescription}</dd>
              </dl>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
