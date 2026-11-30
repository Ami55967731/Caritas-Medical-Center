import { sampleProfile } from "../data/sample";
import type { Profile } from "../types";

const storageKey = "caritas-clinic.registered-profile";

export interface RegisteredProfile extends Profile {
  medicalReceiptNo: string;
  profileImage: string;
  passwordHash?: string;
}

type RegistrationDetails = Omit<
  RegisteredProfile,
  "fileNo" | "profileImage" | "passwordHash"
> & {
  profileImage: File;
  passwordHash: string;
};

async function createProfileImage(file: File): Promise<string> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error("The selected profile image could not be opened.");
  }

  try {
    const scale = Math.min(1, 512 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));

    const context = canvas.getContext("2d");
    if (!context) throw new Error("Could not process the profile image.");

    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const image = canvas.toDataURL("image/jpeg", 0.82);
    if (image === "data:,") {
      throw new Error("Could not process the profile image.");
    }
    return image;
  } finally {
    bitmap.close();
  }
}

function isRegisteredProfile(value: unknown): value is RegisteredProfile {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const record = value as Record<string, unknown>;
  return (
    [
      "fileNo",
      "name",
      "email",
      "phone",
      "address",
      "dob",
      "department",
      "level",
      "regNo",
      "medicalReceiptNo",
      "nextOfKinName",
      "nextOfKinAddress",
      "nextOfKinPhone",
      "profileImage",
    ].every((key) => typeof record[key] === "string") &&
    typeof record.profileImage === "string" &&
    record.profileImage.startsWith("data:image/") &&
    (record.passwordHash === undefined ||
      typeof record.passwordHash === "string")
  );
}

export async function saveRegisteredProfile(
  details: RegistrationDetails,
): Promise<void> {
  const profileImage = await createProfileImage(details.profileImage);
  const profile: RegisteredProfile = {
    ...details,
    fileNo: "Pending clinic assignment",
    profileImage,
  };
  window.localStorage.setItem(storageKey, JSON.stringify(profile));
}

export function updateRegisteredProfile(
  details: Omit<
    RegisteredProfile,
    "fileNo" | "profileImage" | "passwordHash"
  >,
): RegisteredProfile {
  const current = getRegisteredProfile();
  if (!current) throw new Error("No registered student profile was found.");

  const updated: RegisteredProfile = {
    ...current,
    ...details,
    fileNo: current.fileNo,
    profileImage: current.profileImage,
  };
  window.localStorage.setItem(storageKey, JSON.stringify(updated));
  return updated;
}

export function updateRegisteredPasswordHash(passwordHash: string): void {
  const current = getRegisteredProfile();
  if (!current) throw new Error("No registered student profile was found.");
  window.localStorage.setItem(
    storageKey,
    JSON.stringify({ ...current, passwordHash }),
  );
}

export function getRegisteredProfile(): RegisteredProfile | null {
  const stored = window.localStorage.getItem(storageKey);
  if (stored === null) return null;

  const parsed: unknown = JSON.parse(stored);
  if (!isRegisteredProfile(parsed)) {
    throw new Error("The saved registration profile is invalid.");
  }
  return parsed;
}

export function getProfileForDisplay(): Profile {
  const profile = getRegisteredProfile();
  if (!profile) return sampleProfile;
  return {
    fileNo: profile.fileNo,
    name: profile.name,
    email: profile.email,
    phone: profile.phone,
    address: profile.address,
    dob: profile.dob,
    department: profile.department,
    level: profile.level,
    regNo: profile.regNo,
    nextOfKinName: profile.nextOfKinName,
    nextOfKinAddress: profile.nextOfKinAddress,
    nextOfKinPhone: profile.nextOfKinPhone,
  };
}
