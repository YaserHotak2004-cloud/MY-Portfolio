import { Link } from "react-router";
import Seo from "../Seo/Seo.jsx";

export default function Home() {
  return (
    <section className="relative flex min-h-screen w-full items-center overflow-hidden bg-canvas px-6 py-20 text-dark md:px-10 lg:px-16">
      <Seo page="home" />

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-white/50 blur-[130px]" />

      <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-brown/10 blur-[140px]" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="max-w-4xl">
          {/* Introduction Label */}
          <div className="mb-7 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-brown"></span>
            <p className="font-inter text-sm font-semibold uppercase tracking-[4px] text-slate">
              Welcome to My Portfolio
            </p>
          </div>

          {/* Main Heading */}
          <h1 className="font-agrave text-5xl font-extrabold leading-tight sm:text-6xl lg:text-7xl">
            Building Digital
            <span className="block text-brown">Experiences</span>
            That Matter.
          </h1>

          {/* Developer Role */}
          <h2 className="mt-7 text-xl font-bold sm:text-2xl">
            I'm Yaser MORTAZA
            <span className="mx-3 text-slate">|</span>
            <span className="text-brown">Front-End Developer</span>
          </h2>

          {/* Description */}
          <p className="mt-6 max-w-2xl font-inter text-sm leading-8 text-slate sm:text-base">
            I&apos;m a front-end developer based in Kabul, Afghanistan. I create
            modern, responsive, and user-friendly websites with a focus on clean
            code, thoughtful design, and meaningful digital experiences. I turn
            creative ideas into functional web solutions using modern
            technologies.
          </p>

          {/* Technologies */}
          <div className="mt-8 flex flex-wrap gap-3">
            {["React.js", "JavaScript", "Tailwind CSS", "HTML5", "CSS3"].map(
              (tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-dark"
                >
                  {tech}
                </span>
              ),
            )}
          </div>

          {/* Action Buttons */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/projects"
              className="inline-flex items-center gap-3 rounded-lg bg-brown px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-dark"
            >
              Explore My Work
              <i className="fa-solid fa-arrow-right"></i>
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-3 rounded-lg border border-brown px-7 py-3.5 text-sm font-semibold text-brown transition-all duration-300 hover:bg-surface"
            >
              Hire Me
              <i className="fa-solid fa-paper-plane"></i>
            </Link>
          </div>

          {/* Bottom Information */}
          <div className="mt-16 grid max-w-xl grid-cols-2 gap-8 border-t border-border pt-8 sm:grid-cols-3">
            <div>
              <h3 className="text-2xl font-extrabold text-brown">03+</h3>
              <p className="mt-2 text-xs font-medium text-slate">
                Completed Projects
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-extrabold text-brown">09+</h3>
              <p className="mt-2 text-xs font-medium text-slate">
                Technical Skills
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-extrabold text-brown">100%</h3>
              <p className="mt-2 text-xs font-medium text-slate">
                Passion for Coding
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
