"use client";

import Image from "next/image";
import { useState, useEffect, useCallback, JSX } from "react";
import { FaHome, FaUser, FaCode, FaEnvelope } from "react-icons/fa";
import { FaNewspaper } from "react-icons/fa6";
import { Satisfy, Raleway } from "next/font/google";
import Link from "next/link";
import dynamic from "next/dynamic";

// Dynamically import Clouds component (no SSR)
const Clouds = dynamic(() => import("@/components/Clouds"), {
  ssr: false,
  loading: () => null,
});

type SectionKey = "header" | "about" | "opensources" | "blog" | "contact";

const sectionIds: SectionKey[] = [
  "header",
  "about",
  "opensources",
  "blog",
  "contact",
];

const satisfy = Satisfy({ weight: "400", subsets: ["latin"], display: "swap" });
const raleway = Raleway({ weight: "400", subsets: ["latin"], display: "swap" });

// Throttle function to limit function calls
function throttle<T extends (...args: unknown[]) => unknown>(
  func: T,
  limit: number
): T {
  let inThrottle = false;
  return ((...args: unknown[]) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  }) as T;
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionKey>("header");

  const handleScroll = useCallback(
    throttle(() => {
      let current: SectionKey = "header";
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= 100) {
            current = id;
          }
        }
      });
      setActiveSection(current);
    }, 100),
    []
  );

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <>
      <section id="header" className="relative w-full h-screen overflow-hidden">
        <Clouds />
        <picture className="absolute inset-0 z-0">
          <source
            media="(min-width: 1064px)"
            srcSet="/navarasu/img/navarasu_desktop.avif"
          />
          <source
            media="(min-width: 640px)"
            srcSet="/navarasu/img/navarasu_tab.avif"
          />
          <Image
            src="/navarasu/img/navarasu_mob.avif"
            alt="Responsive Background"
            width={800}
            height={600}
            className="w-full h-full object-cover object-[0.01%]"
            loading="eager"
            priority
            sizes="100vw"
          />
        </picture>

        <div className="absolute inset-0 bg-[rgba(41,37,37,0.37)] z-10" />

        <div className="absolute inset-0 z-20 grid grid-cols-10 grid-rows-7 py-0 justify-center px-4 md:px-16">
          <div className="col-start-3 col-span-8 row-start-3 row-span-2 sm:col-start-6 md:px-16 text-left">
            <div className="pr-2">
              <h1
                className={`${satisfy.className} text-white text-[80px] font-bold`}
              >
                Navarasu
              </h1>
            </div>

            <div>
              <p
                className={`${raleway.className} text-[#eee] text-[28.8px] leading-tight md:text-[28px]`}
              >
                An Intense Seeker, Seeking a Profound Experience of Life
              </p>
            </div>

            <a
              href="#about"
              className={`${raleway.className} px-[30px] text-center h-[43px] w-[142px] leading-[46px] text-[15px] text-white shadow-none inline-block mt-6 rounded-full bg-[#ff3366] hover:bg-[#e52e5f] transition-all`}
            >
              <span className="text-center font-bold">ABOUT ME</span>
            </a>
          </div>
        </div>

        <button
          className="fixed top-4 left-4 z-50 lg:hidden text-white text-2xl"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <div className="w-[36.58px] h-[32px] bg-[#12121299] mt-2 cursor-pointer">
            <i className="fas fa-bars text-xl text-white-800"></i>
          </div>
        </button>

        <header
          className={`fixed top-0 left-0 h-full w-3/4 max-w-[250px] bg-black/90 text-white z-50 transform transition-transform duration-700 ease-in-out ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          } lg:hidden`}
        >
          <span className="fixed top-4 left-44 z-50 lg:hidden text-white text-2xl">
            <button
              onClick={() => setMenuOpen(false)}
              className="text-white text-xl"
              aria-label="Close menu"
            >
              <h6>X</h6>
            </button>
          </span>

          <nav className="pt-20" aria-label="Mobile navigation">
            <ul className="flex flex-col space-y-12 text-[20px] font-[Raleway,sans-serif]">
              <li>
                <Link
                  href="#header"
                  onClick={() => setMenuOpen(false)}
                  className={`group flex items-center gap-3 px-4 py-4 rounded-full duration-700 ${
                    activeSection === "header"
                      ? "bg-[#fe4066] text-white font-semibold"
                      : "text-white hover:bg-[#fe4066]"
                  }`}
                >
                  <FaHome className="text-lg" />
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#about"
                  onClick={() => setMenuOpen(false)}
                  className={`group flex items-center gap-3 px-4 py-4 rounded-full duration-700 ${
                    activeSection === "about"
                      ? "bg-[#fe4066] text-white font-semibold"
                      : "text-white hover:bg-[#fe4066]"
                  }`}
                >
                  <FaUser className="text-lg" />
                  <span>About</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#opensources"
                  onClick={() => setMenuOpen(false)}
                  className={`group flex items-center gap-3 px-4 py-4 rounded-full duration-700 ${
                    activeSection === "opensources"
                      ? "bg-[#fe4066] text-white font-semibold"
                      : "text-white hover:bg-[#fe4066]"
                  }`}
                >
                  <FaCode className="text-lg" />
                  <span>Open Source</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#blog"
                  onClick={() => setMenuOpen(false)}
                  className={`group flex items-center gap-3 px-4 py-4 rounded-full duration-700 ${
                    activeSection === "blog"
                      ? "bg-[#fe4066] text-white font-semibold"
                      : "text-white hover:bg-[#fe4066]"
                  }`}
                >
                  <FaNewspaper className="text-lg" />
                  <span>Blog</span>
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className={`group flex items-center gap-3 px-4 py-4 rounded-full duration-700 ${
                    activeSection === "contact"
                      ? "bg-[#fe4066] text-white font-semibold"
                      : "text-white hover:bg-[#fe4066]"
                  }`}
                >
                  <FaEnvelope className="text-lg" />
                  <span>Contact</span>
                </Link>
              </li>
            </ul>
          </nav>
        </header>

        {/* Desktop side nav */}
        <nav
          className="hidden lg:grid fixed top-1/4 left-3 z-40 gap-7 p-2 rounded-lg text-[#45505b]"
          aria-label="Desktop navigation"
        >
          {sectionIds.map((id) => {
            const iconsMap: Record<SectionKey, JSX.Element> = {
              header: <FaHome />,
              about: <FaUser />,
              opensources: <FaCode />,
              blog: <FaNewspaper />,
              contact: <FaEnvelope />,
            };
            const labelsMap: Record<SectionKey, string> = {
              header: "Home",
              about: "About",
              opensources: "Open Source",
              blog: "Blog",
              contact: "Contact",
            };

            return (
              <a
                key={id}
                href={`#${id}`}
                className={`group relative w-[50px] h-[50px] flex items-center rounded-full transition-all duration-700 overflow-visible 
                ${
                  id === "opensources"
                    ? "hover:w-[170px]"
                    : "hover:w-[130px]"
                } 
                hover:bg-[#fe4066] px-4 
                ${
                  activeSection === id
                    ? "bg-[#fe4066] text-white"
                    : "bg-[#f2f3f5] hover:text-white"
                } shadow-md cursor-pointer`}
              >
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-lg z-10">
                  {iconsMap[id]}
                </span>
                <span
                  className={`ml-8 opacity-0 group-hover:opacity-100 transition-opacity duration-700 whitespace-nowrap text-[17.6px] font-[Raleway,sans-serif]`}
                >
                  {labelsMap[id]}
                </span>
              </a>
            );
          })}
        </nav>
      </section>
    </>
  );
}
