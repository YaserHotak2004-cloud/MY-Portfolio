import { Link } from "react-router";
import { EMAIL } from "../../seo/site.js";

const footerLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden border-t border-border bg-canvas px-6 py-8 md:px-10">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -top-20 left-1/2 h-40 w-72 -translate-x-1/2 rounded-full bg-white/50 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-20 right-10 h-40 w-40 rounded-full bg-brown/10 blur-[100px]" />

      {/* Top Line */}
      <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-brown/50 to-transparent" />

      <div className="relative mx-auto max-w-6xl">
        {/* Footer Brand */}
        <div className="mb-7 text-center">
          <p className="font-agrave text-xl font-bold tracking-wide text-dark">
            Yaser <span className="text-brown">MORTAZA</span>
          </p>

          <p className="mt-2 font-inter text-xs tracking-wide text-slate">
            Front-End Developer | Building Digital Experiences
          </p>
        </div>

        {/* Footer Navigation */}
        <nav aria-label="Footer" className="mb-7">
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {footerLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="font-inter text-sm font-medium text-slate transition-colors duration-300 hover:text-brown"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact & Social Links */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5">
          {/* Email */}
          <a
            href={`mailto:${EMAIL}`}
            className="group flex items-center gap-2 font-inter text-sm text-slate transition-all duration-300 hover:-translate-y-1 hover:text-brown"
          >            <i className="fa-solid fa-envelope text-lg text-brown/80 transition-colors duration-300 group-hover:text-dark" />
            Email
          </a>

          {/* WhatsApp */}
          <a
            href="https://wa.me/93730942171"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 font-inter text-sm text-slate transition-all duration-300 hover:-translate-y-1 hover:text-brown"
          >
            <i className="fa-brands fa-whatsapp text-lg text-brown/80 transition-colors duration-300 group-hover:text-dark" />
            WhatsApp
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/YaserHotak2004-cloud"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 font-inter text-sm text-slate transition-all duration-300 hover:-translate-y-1 hover:text-brown"
          >
            <i className="fa-brands fa-github text-lg text-brown/80 transition-colors duration-300 group-hover:text-dark" />
            GitHub
          </a>

          {/* Facebook */}
          <a
            href="https://www.facebook.com/profile.php?id=61591192395276"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 font-inter text-sm text-slate transition-all duration-300 hover:-translate-y-1 hover:text-brown"
          >
            <i className="fa-brands fa-facebook text-lg text-brown/80 transition-colors duration-300 group-hover:text-dark" />
            Facebook
          </a>
        </div>

        {/* Divider */}
        <div className="my-7 h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />

        {/* Footer Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row">
          {/* Copyright */}
          <p className="font-inter text-xs text-slate">
            © {currentYear}{" "}
            <span className="font-semibold text-brown">Yaser MORTAZA</span>. All
            Rights Reserved.
          </p>

          {/* Developer Credit */}
          <p className="font-inter text-xs text-slate">
            Designed & Developed with{" "}
            <i className="fa-solid fa-heart mx-1 text-brown" />
            by <span className="font-semibold text-brown">Yaser</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
