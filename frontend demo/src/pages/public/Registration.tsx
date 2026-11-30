import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { clearDemoRole } from "../../auth/demoSession";
import Container from "../../components/Container";
import Field from "../../components/Field";
import PageHead from "../../components/PageHead";
import { btnPrimary, inputCls } from "../../components/ui";
import { saveRegisteredProfile } from "../../lib/registeredProfile";
import { hashStudentPassword } from "../../lib/studentCredentials";

const required = (message: string) => z.string().trim().min(1, message);

// Fields match the paper clinic file. The file number is assigned by the clinic.
const schema = z.object({
  name: required("Enter your full name."),
  address: required("Enter your address."),
  dob: required("Enter your date of birth."),
  phone: required("Enter a phone number."),
  email: z.string().trim().email("Enter a valid email address."),
  department: required("Enter your department."),
  level: required("Enter your level."),
  regNo: required("Enter your registration number."),
  medicalReceiptNo: z.string().trim(),
  nextOfKinName: required("Enter your next of kin’s name."),
  nextOfKinAddress: required("Enter your next of kin’s address."),
  nextOfKinPhone: required("Enter your next of kin’s phone number."),
  password: z.string().min(8, "Use at least 8 characters."),
  profileImage: z
    .custom<FileList>(
      (files) =>
        typeof FileList !== "undefined" &&
        files instanceof FileList &&
        files.length === 1,
      "Upload a profile image.",
    )
    .refine(
      (files) => files.item(0)?.type.startsWith("image/") ?? false,
      "Choose an image file.",
    )
    .refine(
      (files) => (files.item(0)?.size ?? Infinity) <= 5 * 1024 * 1024,
      "Choose an image smaller than 5 MB.",
    ),
});
type FormValues = z.infer<typeof schema>;

function ageFrom(dob: string) {
  if (!dob) return "";
  const d = new Date(dob);
  const now = new Date();
  let age = now.getFullYear() - d.getFullYear();
  if (
    now.getMonth() < d.getMonth() ||
    (now.getMonth() === d.getMonth() && now.getDate() < d.getDate())
  )
    age--;
  return age >= 0 ? String(age) : "";
}

function Legend({ children }: { children: string }) {
  return (
    <legend className="pr-3 font-serif text-xl font-semibold">
      {children}
    </legend>
  );
}

export default function Registration() {
  const navigate = useNavigate();
  const [done, setDone] = useState(false);
  const [imagePreview, setImagePreview] = useState<string>();
  const [showPassword, setShowPassword] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  useEffect(
    () => () => {
      if (imagePreview) URL.revokeObjectURL(imagePreview);
    },
    [imagePreview],
  );

  useEffect(() => {
    if (!done) return;
    const timeout = window.setTimeout(() => {
      navigate("/login", {
        replace: true,
        state: { notice: "Registration received. Please sign in to continue." },
      });
    }, 1800);
    return () => window.clearTimeout(timeout);
  }, [done, navigate]);

  async function onValid(values: FormValues) {
    setSubmitError("");
    try {
      await saveRegisteredProfile({
        name: values.name,
        address: values.address,
        dob: values.dob,
        phone: values.phone,
        email: values.email,
        department: values.department,
        level: values.level,
        regNo: values.regNo,
        medicalReceiptNo: values.medicalReceiptNo,
        nextOfKinName: values.nextOfKinName,
        nextOfKinAddress: values.nextOfKinAddress,
        nextOfKinPhone: values.nextOfKinPhone,
        profileImage: values.profileImage[0],
        passwordHash: await hashStudentPassword(values.password),
      });
    } catch (cause) {
      setSubmitError(
        cause instanceof Error
          ? `Could not save your registration: ${cause.message}`
          : "Could not save your registration. Please try again.",
      );
      return;
    }
    clearDemoRole();
    setDone(true);
    reset();
    setImagePreview(undefined);
  }

  const e = (name: keyof FormValues) => ({ "aria-invalid": !!errors[name] });
  const profileImageRegistration = register("profileImage");

  return (
    <>
      <PageHead
        title="Student registration"
        intro="This creates your clinic file. fill the below form with the correct information to complete your registration."
      />
      <Container>
        <form
          onSubmit={handleSubmit(onValid)}
          noValidate
          className="max-w-[720px] py-12"
        >
          {done && (
            <p
              role="status"
              className="mb-5 rounded-sm border border-[#1d7a46] bg-[#eef8f2] p-3.5 text-[#14532f]"
            >
              Registration received. Redirecting you to sign in…
            </p>
          )}
          {submitError && (
            <p
              role="alert"
              className="mb-5 rounded-sm border border-[#b3261e] bg-[#fdf0ef] p-3.5 text-[#7a1914]"
            >
              {submitError}
            </p>
          )}

          <fieldset className="mb-7 border-t border-ink pb-3 pt-5">
            <Legend>Personal details</Legend>
            <Field
              id="profileImage"
              label="Profile image"
              hint="Upload an image file smaller than 5 MB. Required to complete registration."
              error={errors.profileImage?.message}
            >
              <input
                id="profileImage"
                type="file"
                accept="image/*"
                required
                className="block w-full text-sm file:mr-4 file:rounded-sm file:border-0 file:bg-surface file:px-4 file:py-2 file:font-semibold file:text-brand"
                {...e("profileImage")}
                {...profileImageRegistration}
                onChange={(event) => {
                  profileImageRegistration.onChange(event);
                  const file = event.target.files?.[0];
                  setImagePreview(
                    file && file.type.startsWith("image/")
                      ? URL.createObjectURL(file)
                      : undefined,
                  );
                }}
              />
              {imagePreview && (
                <img
                  src={imagePreview}
                  alt="Selected profile preview"
                  className="mt-3 h-24 w-24 rounded-full object-cover"
                />
              )}
            </Field>
            <Field id="name" label="Full name" error={errors.name?.message}>
              <input
                id="name"
                autoComplete="name"
                className={inputCls}
                {...e("name")}
                {...register("name")}
              />
            </Field>
            <Field id="address" label="Address" error={errors.address?.message}>
              <textarea
                id="address"
                autoComplete="street-address"
                className={`${inputCls} min-h-[84px]`}
                {...e("address")}
                {...register("address")}
              />
            </Field>
            <div className="grid gap-x-5 sm:grid-cols-2">
              <Field id="dob" label="Date of birth" error={errors.dob?.message}>
                <input
                  id="dob"
                  type="date"
                  autoComplete="bday"
                  className={inputCls}
                  {...e("dob")}
                  {...register("dob")}
                />
              </Field>
              <Field
                id="age"
                label="Age"
                hint="Worked out from your date of birth."
              >
                <input
                  id="age"
                  readOnly
                  tabIndex={-1}
                  className={inputCls}
                  value={ageFrom(watch("dob"))}
                />
              </Field>
              <Field
                id="phone"
                label="Phone number"
                error={errors.phone?.message}
              >
                <input
                  id="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  className={inputCls}
                  {...e("phone")}
                  {...register("phone")}
                />
              </Field>
              <Field
                id="email"
                label="University email"
                error={errors.email?.message}
              >
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  className={inputCls}
                  {...e("email")}
                  {...register("email")}
                />
              </Field>
            </div>
          </fieldset>

          <fieldset className="mb-7 border-t border-ink pb-3 pt-5">
            <Legend>Academic details</Legend>
            <Field
              id="department"
              label="Department"
              error={errors.department?.message}
            >
              <input
                id="department"
                className={inputCls}
                {...e("department")}
                {...register("department")}
              />
            </Field>
            <div className="grid gap-x-5 sm:grid-cols-2">
              <Field id="level" label="Level" error={errors.level?.message}>
                <input
                  id="level"
                  inputMode="numeric"
                  placeholder="e.g. 200"
                  className={inputCls}
                  {...e("level")}
                  {...register("level")}
                />
              </Field>
              <Field
                id="regNo"
                label="Registration number"
                error={errors.regNo?.message}
              >
                <input
                  id="regNo"
                  className={inputCls}
                  {...e("regNo")}
                  {...register("regNo")}
                />
              </Field>
            </div>
            <Field
              id="medicalReceiptNo"
              label="Medical receipt number (optional)"
              hint="From your medical fee payment receipt."
              error={errors.medicalReceiptNo?.message}
            >
              <input
                id="medicalReceiptNo"
                className={inputCls}
                {...e("medicalReceiptNo")}
                {...register("medicalReceiptNo")}
              />
            </Field>
          </fieldset>

          <fieldset className="mb-7 border-t border-ink pb-3 pt-5">
            <Legend>Next of kin (father or mother)</Legend>
            <Field
              id="nextOfKinName"
              label="Name"
              error={errors.nextOfKinName?.message}
            >
              <input
                id="nextOfKinName"
                className={inputCls}
                {...e("nextOfKinName")}
                {...register("nextOfKinName")}
              />
            </Field>
            <Field
              id="nextOfKinAddress"
              label="Address"
              error={errors.nextOfKinAddress?.message}
            >
              <textarea
                id="nextOfKinAddress"
                className={`${inputCls} min-h-[84px]`}
                {...e("nextOfKinAddress")}
                {...register("nextOfKinAddress")}
              />
            </Field>
            <Field
              id="nextOfKinPhone"
              label="Phone number"
              error={errors.nextOfKinPhone?.message}
            >
              <input
                id="nextOfKinPhone"
                type="tel"
                inputMode="tel"
                className={inputCls}
                {...e("nextOfKinPhone")}
                {...register("nextOfKinPhone")}
              />
            </Field>
          </fieldset>

          <fieldset className="mb-7 border-t border-ink pb-3 pt-5">
            <Legend>Create your login</Legend>
            <Field
              id="password"
              label="Password"
              hint="At least 8 characters."
              error={errors.password?.message}
            >
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  className={`${inputCls} pr-20`}
                  {...e("password")}
                  {...register("password")}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-brand underline underline-offset-2"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((shown) => !shown)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </Field>
          </fieldset>

          <button className={btnPrimary}>Submit registration</button>
        </form>
      </Container>
    </>
  );
}
