import { useEffect, useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { getDemoRole, setDemoRole } from "../../auth/demoSession";
import Container from "../../components/Container";
import Field from "../../components/Field";
import PageHead from "../../components/PageHead";
import { btnPrimary, inputCls } from "../../components/ui";
import { getRegisteredProfile } from "../../lib/registeredProfile";
import { verifyStudentPassword } from "../../lib/studentCredentials";

const staffEmail = "cumcadmin@gmail.com";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const notice = (location.state as { notice?: unknown } | null)?.notice;
  const from = (location.state as { from?: unknown } | null)?.from;
  const studentDestination =
    typeof from === "string" && from.startsWith("/student/")
      ? from
      : "/student";

  useEffect(() => {
    const role = getDemoRole();
    if (!role) return;
    navigate(role === "staff" ? "/staff" : studentDestination, {
      replace: true,
    });
  }, [navigate, studentDestination]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password)
      return setError("Enter your email and password.");

    if (email.trim().toLowerCase() === staffEmail) {
      const demoStaffPassword = import.meta.env.VITE_DEMO_STAFF_PASSWORD;
      if (!demoStaffPassword) {
        return setError("Staff demo sign-in is not configured.");
      }
      if (password !== demoStaffPassword) {
        return setError("Invalid email or password.");
      }
      setDemoRole("staff");
      navigate("/staff");
      return;
    }

    try {
      const profile = getRegisteredProfile();
      if (profile) {
        if (profile.email.trim().toLowerCase() !== email.trim().toLowerCase()) {
          return setError("No student account was found for that email.");
        }
        if (!profile.passwordHash) {
          return setError("Reset your password before signing in.");
        }
        if (!(await verifyStudentPassword(password, profile.passwordHash))) {
          return setError("Invalid email or password.");
        }
      }
    } catch (cause) {
      return setError(
        cause instanceof Error
          ? `Could not verify sign-in: ${cause.message}`
          : "Could not verify sign-in.",
      );
    }

    setDemoRole("student");
    navigate(studentDestination);
  }

  return (
    <>
      <PageHead title="Sign in" />
      <Container>
        <form onSubmit={onSubmit} noValidate className="max-w-md py-12">
          {typeof notice === "string" && (
            <p
              role="status"
              className="mb-5 rounded-sm border border-[#1d7a46] bg-[#eef8f2] p-3.5 text-[#14532f]"
            >
              {notice}
            </p>
          )}
          {error && (
            <p
              role="alert"
              className="mb-5 rounded-sm border border-[#b3261e] bg-[#fdf0ef] p-3.5 text-[#7a1914]"
            >
              {error}
            </p>
          )}
          <Field id="email" label="Email address">
            <input
              id="email"
              type="email"
              autoComplete="username"
              className={inputCls}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Field>
          <Field id="password" label="Password">
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                className={`${inputCls} pr-20`}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
          <p className="-mt-2 mb-5 text-right text-sm">
            <Link
              to="/forgot-password"
              className="font-semibold text-brand underline underline-offset-2"
            >
              Forgot password?
            </Link>
          </p>
          <button className={btnPrimary}>Sign in</button>
        </form>
      </Container>
    </>
  );
}
