import { useState, type FormEvent } from "react";
import type { Appointment } from "../../types";
import Field from "../../components/Field";
import StatusBadge from "../../components/StatusBadge";
import { btnPrimary, inputCls } from "../../components/ui";
import { sampleAppointments } from "../../data/sample";
import { formatDate } from "../../lib/format";

export default function Appointments() {
  const [list, setList] = useState<Appointment[]>(sampleAppointments);
  const [date, setDate] = useState("");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(false);
    if (!date) return setError("Choose a date.");
    if (!reason.trim())
      return setError("Tell the clinic why you want to be seen.");
    setError("");
    // Backend later: send the request to the server here.
    setList([
      {
        id: String(Date.now()),
        date,
        reason: reason.trim(),
        status: "pending",
      },
      ...list,
    ]);
    setDate("");
    setReason("");
    setSent(true);
  }

  const today = new Date().toISOString().slice(0, 10);

  return (
    <div className="space-y-8">
      <h1 className="font-serif text-2xl font-bold">My appointments</h1>

      <form
        onSubmit={onSubmit}
        noValidate
        className="border border-line bg-white p-5"
      >
        <h2 className="mb-3 font-serif text-lg font-semibold">
          Request an appointment
        </h2>
        {error && (
          <p
            role="alert"
            className="mb-4 rounded-sm border border-[#b3261e] bg-[#fdf0ef] p-3 text-[#7a1914]"
          >
            {error}
          </p>
        )}
        {sent && (
          <p
            role="status"
            className="mb-4 rounded-sm border border-[#1d7a46] bg-[#eef8f2] p-3 text-[#14532f]"
          >
            Request added to your list.
          </p>
        )}
        <Field id="date" label="Preferred date">
          <input
            id="date"
            type="date"
            min={today}
            className={inputCls}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </Field>
        <Field id="reason" label="Reason for visit">
          <textarea
            id="reason"
            className={`${inputCls} min-h-[84px]`}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
        </Field>
        <button className={btnPrimary}>Request appointment</button>
      </form>

      <section className="border border-line bg-white p-5">
        <h2 className="mb-2 font-serif text-lg font-semibold">Your requests</h2>
        <ul className="divide-y divide-line">
          {list.map((a) => (
            <li
              key={a.id}
              className="flex items-center justify-between gap-4 py-3"
            >
              <span>
                <strong className="font-medium">{formatDate(a.date)}</strong> ·{" "}
                {a.reason}
              </span>
              <StatusBadge status={a.status} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
