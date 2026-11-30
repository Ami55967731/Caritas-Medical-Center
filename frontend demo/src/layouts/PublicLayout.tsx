import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import Header from "../components/Header";

export default function PublicLayout() {
  return (
    <>
      <a
        href="#main"
        className="absolute -left-[999px] top-0 z-20 bg-ink px-4 py-2.5 text-white focus:left-2 focus:top-2"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
