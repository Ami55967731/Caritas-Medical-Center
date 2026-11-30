import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import Container from "../../components/Container";
import Field from "../../components/Field";
import PageHead from "../../components/PageHead";
import { btnPrimary, inputCls } from "../../components/ui";
import {
  getRegisteredProfile,
  updateRegisteredPasswordHash,
} from "../../lib/registeredProfile";
import { hashStudentPassword } from "../../lib/studentCredentials";

type Step = "request" | "verify" | "done";

function createVerificationCode(): string {
  const values = crypto.getRandomValues(new Uint32Array(1));
  return String(values[0] % 1_000_000).padStart(6, "0");
}

export default function ForgotPassword() {
  const [step, setStep] = useState<Step>("request");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [demoCode, setDemoCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  function requestCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    try {
      const profile = getRegisteredProfile();
      if (!profile || profile.email.trim().toLowerCase() !== email.trim().toLowerCase()) {
        setError("No registered student account was found for that email.");
        return;
      }
      setDemoCode(createVerificationCode());
      setCode("");
      setStep("verify");
    } catch (cause) {
      setError(
        cause instanceof Error
          ? `Could not start password reset: ${cause.message}`
          : "Could not start password reset.",
      );
    }
  }

  async function resetPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (code !== demoCode) {
      setError("Enter the verification code shown above.");
      return;
    }
    if (password.length < 8) {
      setError("Use at least 8 characters for your new password.");
      return;
    }
    if (password !== confirmPassword) {
      setError("The passwords do not match.");
      return;
    }

    try {
      updateRegisteredPasswordHash(await hashStudentPassword(password));
      setStep("done");
      setDemoCode("");
      setCode("");
      setPassword("");
      setConfirmPassword("");
    } catch (cause) {
      setError(
        cause instanceof Error
          ? `Could not update your password: ${cause.message}`
          : "Could not update your password.",
      );
    }
  }

  return (
    <>
      <PageHead title="Reset your password" />
      <Container>
        <div className="max-w-md py-12">
          <p className="mb-5 rounded-sm border border-[#9a6b00] bg-[#fff7df] p-3.5 text-[#604300]">
            Demo only: this prototype displays the verification code in this
            browser. It does not send email and is not secure for real accounts.
          </p>
          {error && (
            <p
              role="alert"
              className="mb-5 rounded-sm border border-[#b3261e] bg-[#fdf0ef] p-3.5 text-[#7a1914]"
            >
              {error}
            </p>
          )}
          {step === "request" && (
            <form onSubmit={requestCode}>
              <p className="mb-4 text-muted">
                Enter the email address used when registering your student
                account.
              </p>
              <Field id="email" label="Email address">
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  className={inputCls}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </Field>
              <button className={btnPrimary}>Verify email</button>
            </form>
          )}
          {step === "verify" && (
            <form onSubmit={resetPassword}>
              <p className="mb-4 text-muted">
                Demo verification for <strong>{email}</strong>
              </p>
              <p
                role="status"
                className="mb-4 rounded-sm border border-line bg-surface p-3"
              >
                Demo verification code:{" "}
                <strong className="font-mono tracking-widest">{demoCode}</strong>
              </p>
              <Field id="verification-code" label="Verification code">
                <input
                  id="verification-code"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  required
                  className={inputCls}
                  value={code}
                  onChange={(event) => setCode(event.target.value)}
                />
              </Field>
              <Field id="new-password" label="New password">
                <input
                  id="new-password"
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  required
                  className={inputCls}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
              </Field>
              <Field id="confirm-password" label="Confirm new password">
                <input
                  id="confirm-password"
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  required
                  className={inputCls}
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                />
              </Field>
              <button className={btnPrimary}>Create new password</button>
            </form>
          )}
          {step === "done" && (
            <div>
              <p role="status" className="mb-4 text-[#14532f]">
                Your demo password has been updated. Sign in with your new
                password.
              </p>
              <Link to="/login" className={btnPrimary}>
                Return to sign in
              </Link>
            </div>
          )}
          {step !== "done" && (
            <p className="mt-5">
              <Link
                to="/login"
                className="font-semibold text-brand underline underline-offset-2"
              >
                Back to sign in
              </Link>
            </p>
          )}
        </div>
      </Container>
    </>
  );
}
