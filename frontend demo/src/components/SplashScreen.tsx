import { useCallback, useEffect, useRef, useState } from "react";
import logo from "../assets/caritas university logo 1.png";

const SHOW_MS = 2400; // how long the splash stays fully visible
const FADE_MS = 600; // fade-out time

export default function SplashScreen({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  // Keep the latest onComplete without restarting the timers when it changes.
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const finished = useRef(false);
  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    setVisible(false);
    onCompleteRef.current();
  }, []);

  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const showMs = reduceMotion ? 1200 : SHOW_MS;

  useEffect(() => {
    const t1 = setTimeout(() => setLeaving(true), showMs);
    const t2 = setTimeout(finish, showMs + FADE_MS);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [showMs, finish]);

  // Stop the page behind from scrolling while the splash is up.
  useEffect(() => {
    document.body.style.overflow = visible ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-label="Loading Caritas University Medical Centre"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-white transition-opacity ease-out ${
        leaving ? "opacity-0" : "opacity-100"
      }`}
      style={{ transitionDuration: `${FADE_MS}ms` }}
    >
      <div
        className={`flex flex-col items-center px-6 text-center transition-transform duration-[600ms] ease-out ${
          leaving ? "-translate-y-2" : ""
        }`}
      >
        <img src={logo} alt="" className="splash-logo h-28 w-auto" />

        <h1
          className="splash-rise mt-8 font-serif text-[1.65rem] font-bold leading-tight text-brand sm:text-3xl"
          style={{ animationDelay: "350ms" }}
        >
          Caritas University Medical Centre
        </h1>

        <div
          className="splash-line mt-5 h-px w-14 bg-brand"
          aria-hidden="true"
        />

        <p
          className="splash-rise mt-5 text-xs font-medium uppercase tracking-[0.2em] text-muted"
          style={{ animationDelay: "800ms" }}
        >
          Student health services
        </p>

        <div
          className="splash-fade mt-12 h-[2px] w-44 overflow-hidden rounded-full bg-line"
          style={{ animationDelay: "600ms" }}
          aria-hidden="true"
        >
          <div
            className="splash-progress h-full w-full bg-brand"
            style={{ animationDuration: `${showMs}ms` }}
          />
        </div>
      </div>
    </div>
  );
}