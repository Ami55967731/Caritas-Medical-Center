import { useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import Field from "../../components/Field";
import { btnPrimary, inputCls } from "../../components/ui";
import { sampleFiles } from "../../data/sample";
import { formatDate } from "../../lib/format";
import { markQueueItemSeen } from "../../lib/queue";
import { getVisits, saveVisit } from "../../lib/visits";
import type { Visit } from "../../types";

const empty = {
  fileNo: "",
  attendedBy: "",
  complaint: "",
  diagnosis: "",
  treatment: "",
  prescription: "",
};

function today() {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export default function RecordVisit() {
  const [params] = useSearchParams();
  const [form, setForm] = useState({
    ...empty,
    fileNo: params.get("file") ?? "",
  });
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [visits, setVisits] = useState<Visit[]>(getVisits);
  const date = today();
  const student = sampleFiles.find((file) => file.fileNo === form.fileNo);
  const studentVisits = visits.filter((visit) => visit.fileNo === form.fileNo);
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm({ ...form, [k]: e.target.value });

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSaved(false);
    if (Object.values(form).some((v) => !v.trim()))
      return setError("Fill in every field.");
    if (!student)
      return setError("Choose a student file from the list.");
    setError("");
    const visit: Visit = {
      ...form,
      id: String(Date.now()),
      date,
    };
    let updatedVisits: Visit[];
    try {
      updatedVisits = saveVisit(visit);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? `Could not save the visit: ${cause.message}`
          : "Could not save the visit in this browser.",
      );
      return;
    }

    setVisits(updatedVisits);
    setForm({
      ...form,
      complaint: "",
      diagnosis: "",
      treatment: "",
      prescription: "",
    });
    setSaved(true);
    try {
      markQueueItemSeen(form.fileNo);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? `Visit recorded, but the queue could not be updated: ${cause.message}`
          : "Visit recorded, but the queue could not be updated.",
      );
    }
  }

  return (
    <div>
      <h1 className="mb-2 font-serif text-2xl font-bold">Student file</h1>
      <p className="mb-6 text-muted">
        Review visit history or record a consultation for a student.
      </p>
      <form
        onSubmit={onSubmit}
        noValidate
        className="max-w-2xl border border-line bg-white p-5"
      >
        {error && (
          <p
            role="alert"
            className="mb-4 rounded-sm border border-[#b3261e] bg-[#fdf0ef] p-3 text-[#7a1914]"
          >
            {error}
          </p>
        )}
        {saved && (
          <p
            role="status"
            className="mb-4 rounded-sm border border-[#1d7a46] bg-[#eef8f2] p-3 text-[#14532f]"
          >
            Visit recorded.
          </p>
        )}
        <Field id="fileNo" label="File number">
          <select
            id="fileNo"
            className={inputCls}
            value={form.fileNo}
            onChange={set("fileNo")}
          >
            <option value="">Select a student file</option>
            {sampleFiles.map((file) => (
              <option key={file.fileNo} value={file.fileNo}>
                {file.name} · {file.fileNo}
              </option>
            ))}
          </select>
        </Field>
        {student && (
          <p className="mb-4 text-sm text-muted">
            {student.department} · {student.level} level · {student.phone}
          </p>
        )}
        <Field id="date" label="Date attended">
          <input id="date" className={inputCls} value={date} readOnly />
        </Field>
        <Field id="attendedBy" label="Staff name">
          <input
            id="attendedBy"
            className={inputCls}
            value={form.attendedBy}
            onChange={set("attendedBy")}
          />
        </Field>
        <Field id="complaint" label="Complaint">
          <textarea
            id="complaint"
            className={`${inputCls} min-h-[84px]`}
            value={form.complaint}
            onChange={set("complaint")}
          />
        </Field>
        <Field id="diagnosis" label="Diagnosis">
          <textarea
            id="diagnosis"
            className={`${inputCls} min-h-[84px]`}
            value={form.diagnosis}
            onChange={set("diagnosis")}
          />
        </Field>
        <Field id="treatment" label="Treatment / care instructions">
          <textarea
            id="treatment"
            className={`${inputCls} min-h-[84px]`}
            value={form.treatment}
            onChange={set("treatment")}
          />
        </Field>
        <Field id="prescription" label="Prescribed drugs / prescription">
          <textarea
            id="prescription"
            className={`${inputCls} min-h-[84px]`}
            value={form.prescription}
            onChange={set("prescription")}
          />
        </Field>
        <button className={btnPrimary}>Save visit</button>
      </form>
      {student && (
        <section className="mt-8">
          <h2 className="mb-4 font-serif text-xl font-semibold">
            Visit history · {student.name}
          </h2>
          {studentVisits.length === 0 ? (
            <p className="text-muted">No visits recorded for this file yet.</p>
          ) : (
            <ul className="space-y-4">
              {studentVisits.map((visit) => (
                <li
                  key={visit.id}
                  className="border border-line bg-white p-5"
                >
                  <p className="mb-3 font-semibold">
                    {formatDate(visit.date)} · Attended by {visit.attendedBy}
                  </p>
                  <dl className="grid gap-x-6 gap-y-1 sm:grid-cols-[180px_1fr]">
                    <dt className="text-muted">Complaint</dt>
                    <dd>{visit.complaint}</dd>
                    <dt className="text-muted">Diagnosis</dt>
                    <dd>{visit.diagnosis}</dd>
                    <dt className="text-muted">Treatment</dt>
                    <dd>{visit.treatment}</dd>
                    <dt className="text-muted">Prescription</dt>
                    <dd>{visit.prescription}</dd>
                  </dl>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
