import { sampleFiles } from "../../data/sample";
import { formatDate } from "../../lib/format";
import { getQueue } from "../../lib/queue";
import { getVisits } from "../../lib/visits";

export default function StaffDashboard() {
  const queue = getQueue();
  const visits = getVisits();
  const stats: [string, number][] = [
    ["Waiting", queue.filter((q) => q.status === "waiting").length],
    ["Seen", queue.filter((q) => q.status === "done").length],
    ["Total files", sampleFiles.length],
  ];
  return (
    <div className="space-y-6">
      <h1 className="font-serif text-2xl font-bold">Staff dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map(([label, n]) => (
          <div key={label} className="border border-line bg-white p-4">
            <p className="text-sm text-muted">{label}</p>
            <p className="text-2xl font-semibold">{n}</p>
          </div>
        ))}
      </div>
      <section className="border border-line bg-white p-4">
        <h2 className="mb-2 font-serif text-lg font-semibold">Today’s queue</h2>
        <ul className="divide-y divide-line">
          {queue.map((q) => (
            <li key={q.id} className="flex justify-between py-2">
              <span>
                {q.name} · {q.level} · {q.fileNo}
              </span>
              <span className="text-sm text-muted">{q.status.replace("_", " ")}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="border border-line bg-white p-4">
        <h2 className="mb-2 font-serif text-lg font-semibold">Recent visits</h2>
        {visits.length === 0 ? (
          <p className="text-muted">No visits recorded yet.</p>
        ) : (
          <ul className="divide-y divide-line">
            {visits.slice(0, 3).map((visit) => (
              <li key={visit.id} className="py-2">
                {formatDate(visit.date)} · {visit.fileNo} · {visit.attendedBy}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
