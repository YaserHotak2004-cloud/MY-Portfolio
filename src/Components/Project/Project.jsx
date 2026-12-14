import { Link } from "react-router";
import Seo from "../Seo/Seo.jsx";
import { projects } from "../../data/projects.js";

import project404 from "../Assets/project-404.webp";
import projectCocacola from "../Assets/project-cocacola.webp";
import projectFashion from "../Assets/project-fashion.webp";

const projectImages = {
  "not-found-page": project404,
  "coca-cola": projectCocacola,
  "afg-fashion": projectFashion,
};

export default function Project() {
  const liveProjects = projects.filter(
    (project) => project.status === "Live",
  ).length;

  const inDevelopment = projects.length - liveProjects;

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-canvas px-6 py-20 text-dark md:px-10">
      <Seo page="projects" />

      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-white/50 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl pt-10">
        {/* Section Heading */}
        <p className="mb-4 font-inter text-sm font-semibold uppercase tracking-[4px] text-slate">
          My Portfolio
        </p>

        <h1 className="max-w-3xl font-inter text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
          Every Project Built to{" "}
          <span className="text-brown">Inspire Users</span>
        </h1>

        <p className="mt-6 max-w-2xl text-sm leading-7 text-slate sm:text-base">
          Explore my recent work, where creativity meets technology. Each
          project represents my passion for building modern, responsive, and
          user-friendly web experiences.
        </p>

        {/* Project Statistics */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-border bg-white p-6">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-surface">
              <i className="fa-solid fa-layer-group text-xl text-brown" aria-hidden="true"></i>
            </div>
            <p className="text-3xl font-extrabold">
              {projects.length.toString().padStart(2, "0")}
            </p>
            <p className="mt-2 text-sm text-slate">Total Projects</p>
          </div>

          <div className="rounded-2xl border border-border bg-white p-6">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-surface">
              <i className="fa-solid fa-globe text-xl text-brown" aria-hidden="true"></i>
            </div>
            <p className="text-3xl font-extrabold">
              {liveProjects.toString().padStart(2, "0")}
            </p>
            <p className="mt-2 text-sm text-slate">Live Projects</p>
          </div>

          <div className="rounded-2xl border border-border bg-white p-6">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-surface">
              <i className="fa-solid fa-code text-xl text-brown" aria-hidden="true"></i>
            </div>
            <p className="text-3xl font-extrabold">
              {inDevelopment.toString().padStart(2, "0")}
            </p>
            <p className="mt-2 text-sm text-slate">In Development</p>
          </div>
        </div>

        {/* Projects Heading */}
        <div className="mt-16 mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[3px] text-slate">
              Selected Work
            </p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              My Recent Projects
            </h2>
          </div>

          <span className="rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-brown">
            {projects.length} Projects
          </span>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => {
            const image = projectImages[project.id];

            return (
              <article
                key={project.id}
                id={project.id}
                className="group overflow-hidden rounded-2xl border border-border bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-brown hover:shadow-xl"
              >
                {/* Project Image */}
                <div className="relative overflow-hidden">
                  {image ? (
                    <img
                      src={image}
                      alt={`${project.title} website preview built by Yaser Mortaza`}
                      width="800"
                      height="520"
                      loading="lazy"
                      decoding="async"
                      className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-52 w-full flex-col items-center justify-center bg-surface">
                      <i className="fa-solid fa-hotel text-5xl text-brown" aria-hidden="true"></i>

                      <p className="mt-3 text-sm font-semibold text-slate">
                        Project Under Development
                      </p>
                    </div>
                  )}

                  {/* Project Status */}
                  <span
                    className={`absolute right-3 top-3 rounded-full border px-3 py-1 text-xs font-semibold ${
                      project.status === "Live"
                        ? "border-brown/20 bg-white/95 text-brown"
                        : "border-border bg-surface/95 text-slate"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                {/* Project Information */}
                <div className="p-5">
                  <h3 className="mb-3 text-xl font-bold text-dark transition-colors duration-300 group-hover:text-brown">
                    {project.title}
                  </h3>

                  <p className="mb-5 text-sm leading-6 text-slate">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-dark"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Live Project / Coming Soon */}
                  {project.liveLink ? (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-brown px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-dark"
                    >
                      View Live Project
                      <i
                        className="fa-solid fa-arrow-up-right-from-square"
                        aria-hidden="true"
                      ></i>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-brown">
                      Coming Soon
                      <i className="fa-solid fa-clock" aria-hidden="true"></i>
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Call To Action */}
        <div className="relative mt-20 overflow-hidden rounded-3xl border border-border bg-white px-6 py-12 text-center sm:px-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-surface blur-[80px]" />

          <div className="relative">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-surface">
              <i className="fa-solid fa-lightbulb text-2xl text-brown" aria-hidden="true"></i>
            </div>

            <h2 className="mt-6 text-2xl font-extrabold sm:text-3xl">
              Have a Project in Mind?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate">
              I&apos;m always interested in exploring new ideas and creating
              meaningful digital experiences. Let&apos;s build something great
              together.
            </p>

            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-3 rounded-lg bg-brown px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-dark"
            >
              Let&apos;s Talk
              <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
