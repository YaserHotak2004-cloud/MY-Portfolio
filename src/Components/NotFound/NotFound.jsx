import { Link } from "react-router";
import Seo from "../Seo/Seo.jsx";

const suggestions = [
  { label: "Home", path: "/", icon: "fa-house" },
  { label: "About", path: "/about", icon: "fa-user" },
  { label: "Projects", path: "/projects", icon: "fa-folder-open" },
  { label: "Contact", path: "/contact", icon: "fa-envelope" },
];

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen w-full items-center overflow-hidden bg-canvas px-6 py-20 text-dark md:px-10 lg:px-16">
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-white/50 blur-[130px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-brown/10 blur-[140px]" />

      <Seo page="notFound" />

      <div className="relative z-10 mx-auto w-full max-w-3xl text-center">
        <p className="font-agrave text-7xl font-extrabold leading-none text-brown sm:text-8xl">
          404
        </p>

        <h1 className="mt-4 font-agrave text-3xl font-bold leading-tight sm:text-4xl">
          This page doesn&apos;t exist
        </h1>

        <p className="mx-auto mt-5 max-w-xl font-inter text-sm leading-8 text-slate sm:text-base">
          The link may be broken or the page may have moved. Try one of the
          pages below, or head back home.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {suggestions.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-white px-5 py-3 font-inter text-sm font-semibold text-dark transition-all duration-300 hover:-translate-y-1 hover:border-brown hover:text-brown"
            >
              <i className={`fa-solid ${item.icon} text-brown`} aria-hidden="true" />
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
