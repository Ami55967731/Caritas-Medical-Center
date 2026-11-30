import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import Field from "../../components/Field";
import { btnPrimary, inputCls } from "../../components/ui";
import { sampleFiles } from "../../data/sample";
import {
  getRegisteredProfile,
  updateRegisteredProfile,
  type RegisteredProfile,
} from "../../lib/registeredProfile";

type EditableProfile = Omit<
  RegisteredProfile,
  "fileNo" | "profileImage" | "passwordHash"
>;

export default function Files() {
  const [term, setTerm] = useState("");
  const [registeredProfile, setRegisteredProfile] =
    useState<RegisteredProfile | null>(getRegisteredProfile);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<EditableProfile | null>(null);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const registeredFile = registeredProfile
    ? {
        fileNo: registeredProfile.fileNo,
        name: registeredProfile.name,
        regNo: registeredProfile.regNo,
        department: registeredProfile.department,
        level: registeredProfile.level,
        phone: registeredProfile.phone,
      }
    : null;
  const files = [
    ...sampleFiles.filter(
      (file) => file.fileNo !== registeredProfile?.fileNo,
    ),
    ...(registeredFile ? [registeredFile] : []),
  ];
  const t = term.trim().toLowerCase();
  const results = files.filter(
    (f) =>
      !t ||
      [f.name, f.regNo, f.fileNo].some((v) => v.toLowerCase().includes(t)),
  );

  function startEditing() {
    if (!registeredProfile) return;
    const details: EditableProfile = {
      name: registeredProfile.name,
      address: registeredProfile.address,
      dob: registeredProfile.dob,
      phone: registeredProfile.phone,
      email: registeredProfile.email,
      department: registeredProfile.department,
      level: registeredProfile.level,
      regNo: registeredProfile.regNo,
      medicalReceiptNo: registeredProfile.medicalReceiptNo,
      nextOfKinName: registeredProfile.nextOfKinName,
      nextOfKinAddress: registeredProfile.nextOfKinAddress,
      nextOfKinPhone: registeredProfile.nextOfKinPhone,
    };
    setDraft(details);
    setError("");
    setSaved(false);
    setEditing(true);
  }

  function saveChanges(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft) return;
    setError("");
    setSaved(false);
    try {
      const updated = updateRegisteredProfile(draft);
      setRegisteredProfile(updated);
      setEditing(false);
      setDraft(null);
      setSaved(true);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? `Could not update the student file: ${cause.message}`
          : "Could not update the student file.",
      );
    }
  }

  function setField<K extends keyof EditableProfile>(
    key: K,
    value: EditableProfile[K],
  ) {
    setDraft((current) => (current ? { ...current, [key]: value } : current));
  }

  return (
    <div>
      <h1 className="mb-6 font-serif text-2xl font-bold">Student files</h1>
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
          Student details updated.
        </p>
      )}
      <Field id="q" label="Search by name, registration number or file number">
        <input
          id="q"
          className={inputCls}
          value={term}
          onChange={(e) => setTerm(e.target.value)}
        />
      </Field>
      {results.length === 0 ? (
        <p className="text-muted">No files found.</p>
      ) : (
        <div className="overflow-x-auto border border-line bg-white">
          <table className="w-full min-w-[700px] text-left text-[0.95rem]">
            <thead className="border-b border-line text-sm text-muted">
              <tr>
                <th className="p-3">File no.</th>
                <th className="p-3">Name</th>
                <th className="p-3">Reg. no.</th>
                <th className="p-3">Dept / level</th>
                <th className="p-3">Phone</th>
                <th className="p-3">Profile</th>
                <th className="p-3" aria-label="Actions" />
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {results.map((f) => (
                <tr key={f.fileNo}>
                  <td className="p-3">{f.fileNo}</td>
                  <td className="p-3">{f.name}</td>
                  <td className="p-3">{f.regNo}</td>
                  <td className="p-3">
                    {f.department} / {f.level}
                  </td>
                  <td className="p-3">{f.phone}</td>
                  <td className="p-3">
                    {registeredProfile?.fileNo === f.fileNo ? (
                      <img
                        src={registeredProfile.profileImage}
                        alt={`${f.name} profile`}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </td>
                  <td className="space-x-3 p-3">
                    <Link
                      className="font-semibold text-brand underline"
                      to={`/staff/record-visit?file=${encodeURIComponent(f.fileNo)}`}
                    >
                      Open file
                    </Link>
                    {registeredProfile?.fileNo === f.fileNo && (
                      <button
                        type="button"
                        className="font-semibold text-brand underline"
                        onClick={startEditing}
                      >
                        Edit details
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {editing && draft && (
        <form
          onSubmit={saveChanges}
          className="mt-8 max-w-2xl border border-line bg-white p-5"
        >
          <h2 className="mb-4 font-serif text-xl font-semibold">
            Edit registered student
          </h2>
          <div className="grid gap-x-5 sm:grid-cols-2">
            <Field id="edit-name" label="Full name">
              <input
                id="edit-name"
                required
                className={inputCls}
                value={draft.name}
                onChange={(event) => setField("name", event.target.value)}
              />
            </Field>
            <Field id="edit-email" label="Email">
              <input
                id="edit-email"
                type="email"
                required
                className={inputCls}
                value={draft.email}
                onChange={(event) => setField("email", event.target.value)}
              />
            </Field>
            <Field id="edit-phone" label="Phone number">
              <input
                id="edit-phone"
                type="tel"
                required
                className={inputCls}
                value={draft.phone}
                onChange={(event) => setField("phone", event.target.value)}
              />
            </Field>
            <Field id="edit-dob" label="Date of birth">
              <input
                id="edit-dob"
                type="date"
                required
                className={inputCls}
                value={draft.dob}
                onChange={(event) => setField("dob", event.target.value)}
              />
            </Field>
          </div>
          <Field id="edit-address" label="Address">
            <textarea
              id="edit-address"
              required
              className={`${inputCls} min-h-[84px]`}
              value={draft.address}
              onChange={(event) => setField("address", event.target.value)}
            />
          </Field>
          <div className="grid gap-x-5 sm:grid-cols-2">
            <Field id="edit-department" label="Department">
              <input
                id="edit-department"
                required
                className={inputCls}
                value={draft.department}
                onChange={(event) =>
                  setField("department", event.target.value)
                }
              />
            </Field>
            <Field id="edit-level" label="Level">
              <input
                id="edit-level"
                required
                className={inputCls}
                value={draft.level}
                onChange={(event) => setField("level", event.target.value)}
              />
            </Field>
            <Field id="edit-regNo" label="Registration number">
              <input
                id="edit-regNo"
                required
                className={inputCls}
                value={draft.regNo}
                onChange={(event) => setField("regNo", event.target.value)}
              />
            </Field>
            <Field id="edit-receipt" label="Medical receipt number">
              <input
                id="edit-receipt"
                className={inputCls}
                value={draft.medicalReceiptNo}
                onChange={(event) =>
                  setField("medicalReceiptNo", event.target.value)
                }
              />
            </Field>
          </div>
          <h3 className="mb-3 mt-4 font-serif text-lg font-semibold">
            Next of kin
          </h3>
          <Field id="edit-kin-name" label="Name">
            <input
              id="edit-kin-name"
              required
              className={inputCls}
              value={draft.nextOfKinName}
              onChange={(event) =>
                setField("nextOfKinName", event.target.value)
              }
            />
          </Field>
          <Field id="edit-kin-address" label="Address">
            <textarea
              id="edit-kin-address"
              required
              className={`${inputCls} min-h-[84px]`}
              value={draft.nextOfKinAddress}
              onChange={(event) =>
                setField("nextOfKinAddress", event.target.value)
              }
            />
          </Field>
          <Field id="edit-kin-phone" label="Phone number">
            <input
              id="edit-kin-phone"
              type="tel"
              required
              className={inputCls}
              value={draft.nextOfKinPhone}
              onChange={(event) =>
                setField("nextOfKinPhone", event.target.value)
              }
            />
          </Field>
          <div className="flex flex-wrap gap-3">
            <button className={btnPrimary}>Save student details</button>
            <button
              type="button"
              className="font-semibold text-brand underline"
              onClick={() => {
                setEditing(false);
                setDraft(null);
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
