import { formatDate } from "../../lib/format";
import {
  getProfileForDisplay,
  getRegisteredProfile,
} from "../../lib/registeredProfile";

export default function Profile() {
  const profile = getProfileForDisplay();
  const registeredProfile = getRegisteredProfile();
  const rows: [string, string][] = [
    ["File number", profile.fileNo],
    ["Full name", profile.name],
    ["Email", profile.email],
    ["Phone", profile.phone],
    ["Address", profile.address],
    ["Date of birth", formatDate(profile.dob)],
    ["Department", profile.department],
    ["Level", profile.level],
    ["Registration no.", profile.regNo],
    ...(registeredProfile?.medicalReceiptNo
      ? [["Medical receipt number", registeredProfile.medicalReceiptNo] as [
          string,
          string,
        ]]
      : []),
    ["Next of kin", profile.nextOfKinName],
    ["Next of kin address", profile.nextOfKinAddress],
    ["Next of kin phone", profile.nextOfKinPhone],
  ];

  return (
    <div>
      <h1 className="mb-6 font-serif text-2xl font-bold">Profile</h1>
      {registeredProfile?.profileImage && (
        <img
          src={registeredProfile.profileImage}
          alt={`${profile.name} profile`}
          className="mb-5 h-28 w-28 rounded-full border border-line object-cover"
        />
      )}
      <dl className="grid gap-x-6 gap-y-3 border border-line bg-white p-5 sm:grid-cols-[180px_1fr]">
        {rows.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="text-muted">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-sm text-muted">
        To change these details, contact the clinic.
      </p>
    </div>
  );
}
