import { Link, useLocation } from "react-router";
import mypic from "../Assets/mypic.webp";
import portVideo from "../Assets/c24dcfc9f7c5d0463893f71a972aab76.mp4";
import { useState } from "react";

export default function Navbar() {
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/", icon: "fa-house" },
    { name: "About", path: "/About", icon: "fa-user" },
    { name: "Project", path: "/Project", icon: "fa-folder-open" },
    { name: "Contact", path: "/Contact", icon: "fa-envelope" },
  ];

  const [menuopen, setmenuopen] = useState(false);

  return (
    <>
      {/* Mobile Header */}
      <header className="fixed left-0 top-0 z-50 flex h-16 w-full items-center justify-between border-b border-border bg-sidebar px-5 md:hidden">
        {/* Profile / Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src={mypic}
            alt="Yaser Profile"
            className="h-10 w-10 rounded-full border-2 border-brown"
          />

          <h1 className="text-xl font-bold text-dark">
            Yaser
            <span className="ml-1 text-sm italic text-brown">MORTAZA</span>
          </h1>
        </Link>

        {/* Hamburger Button */}
        <button
          onClick={() => setmenuopen(!menuopen)}
          className="text-2xl text-brown transition-colors hover:text-dark"
          aria-label={menuopen ? "Close menu" : "Open menu"}
        >
          <i className={`fa-solid ${menuopen ? "fa-xmark" : "fa-bars"}`}></i>
        </button>
      </header>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col justify-between border-r border-border bg-sidebar p-5 transition-transform duration-300
        ${menuopen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0`}
      >
        {/* Profile / Logo and Navigation */}
        <div>
          <Link to="/" className="group flex items-center gap-3">
            <img
              src={mypic}
              alt="Yaser Profile"
              className="h-12 w-12 rounded-full border-2 border-brown object-cover shadow-lg transition-transform duration-300 group-hover:scale-110"
            />

            <h1 className="font-inter text-2xl font-extrabold text-dark">
              Yaser
              <span className="ml-1 font-agrave text-[14px] italic text-brown">
                MORTAZA
              </span>
            </h1>
          </Link>

          {/* Navigation */}
          <nav className="mt-12 flex flex-col gap-3 px-2">
            {navLinks.map((item) => {
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setmenuopen(false)}
                  className={`group flex items-center gap-3 rounded-xl p-3 text-[13px] transition-all duration-300 ${
                    isActive
                      ? "bg-brown text-white shadow-md"
                      : "text-dark hover:bg-sidebar-hover hover:pl-5 hover:text-brown"
                  }`}
                >
                  <i
                    className={`fa-solid ${item.icon} w-5 text-center text-base transition-transform duration-300 group-hover:scale-110`}
                  ></i>

                  <span className="font-inter font-medium">{item.name}</span>

                  {isActive && (
                    <span className="ml-auto h-2 w-2 rounded-full bg-white"></span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Video and Social Links */}
        <div className="border-t border-border pt-5">
          <div className="mb-5 hidden overflow-hidden rounded-xl border border-border shadow-lg min-[481px]:block">
            <video
              src={portVideo}
              autoPlay
              muted
              loop
              playsInline
              className="h-32 w-full object-cover"
            />
          </div>

          <p className="mb-4 font-inter text-sm font-semibold tracking-wide text-dark">
            Follow Me
          </p>

          <div className="flex flex-col gap-4">
            <a
              href="https://www.facebook.com/profile.php?id=61591192395276"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-slate transition-all duration-300 hover:translate-x-2 hover:text-brown"
            >
              <i className="fa-brands fa-facebook text-lg"></i>
              <span className="font-inter text-xs">Facebook</span>
            </a>

            <a
              href="https://github.com/YaserHotak2004-cloud"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-slate transition-all duration-300 hover:translate-x-2 hover:text-brown"
            >
              <i className="fa-brands fa-github text-lg"></i>
              <span className="font-inter text-xs">GitHub</span>
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
