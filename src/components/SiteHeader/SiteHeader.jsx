import React, { useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { phoneNumber } from "../contact.js";
import serviceCategories from "../serviceCategories.js";

export default function SiteHeader({ menuOpen, setMenuOpen, closeMenu }) {
  const [servicesOpen, setServicesOpen] = useState(false);
  const closeNavigation = () => {
    setServicesOpen(false);
    closeMenu();
  };

  return (
    <header className="sticky top-0 z-20 border-b border-neutral-800 bg-black/95 text-white backdrop-blur-md">
      <div className="mx-auto flex min-h-[76px] w-[calc(100%_-_56px)] max-w-[1240px] items-center gap-8 max-lg:gap-5 max-md:min-h-[66px] max-md:w-[calc(100%_-_36px)] max-md:gap-2.5">
        <a className="inline-flex shrink-0 items-center gap-[11px] max-sm:gap-2" href="#top" onClick={closeMenu} aria-label="Press Bangalore home">
          <img
            className="h-[42px] w-auto object-contain max-md:h-[38px] max-sm:h-[34px]"
            src="/logo/Press_Bangalor_logo.png"
            alt="Press Bangalore"
          />
        </a>

        <nav className={`ml-auto flex items-center justify-start  mx-auto gap-[clamp(18px,2.5vw,34px)] max-lg:gap-[15px] max-md:absolute max-md:left-0 max-md:right-0 max-md:top-full max-md:hidden max-md:items-stretch max-md:flex-col max-md:gap-0 max-md:border-b max-md:border-neutral-800 max-md:bg-black max-md:px-[18px] max-md:pb-4 max-md:pt-2 max-md:shadow-xl${menuOpen ? " max-md:!flex" : ""}`} aria-label="Main navigation">
          <div className="relative">
            <button
              className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#e1e3e6] transition-colors hover:text-[#FFB40D] max-md:w-full max-md:justify-between max-md:border-b max-md:border-neutral-800 max-md:px-2 max-md:py-3"
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              onClick={() => setServicesOpen((open) => !open)}
            >
              Services <ChevronDown size={15} className={`transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
            </button>
            {servicesOpen && (
              <div id="services-menu" className="absolute left-0 top-full z-30 mt-2 grid min-w-56 gap-1 rounded-lg border border-neutral-700 bg-[#111] p-2 shadow-xl max-md:static max-md:mt-0 max-md:rounded-none max-md:border-0 max-md:border-b max-md:border-neutral-800 max-md:bg-black max-md:px-3 max-md:py-2 max-md:shadow-none">
                {serviceCategories.map(({ name, id }) => (
                  <a
                    className="rounded px-3 py-2 text-[12px] font-semibold text-[#e1e3e6] transition-colors hover:bg-white/10 hover:text-[#FFB40D] max-md:py-2.5"
                    href={`#${id}`}
                    key={id}
                    onClick={closeNavigation}
                  >
                    {name}
                  </a>
                ))}
              </div>
            )}
          </div>
          <a className="text-[13px] font-semibold text-[#e1e3e6] transition-colors hover:text-[#FFB40D] max-md:border-b max-md:border-neutral-800 max-md:px-2 max-md:py-3" href="#our-work" onClick={closeNavigation}>Our work</a>
          <a className="text-[13px] font-semibold text-[#e1e3e6] transition-colors hover:text-[#FFB40D] max-md:border-b max-md:border-neutral-800 max-md:px-2 max-md:py-3" href="#why-us" onClick={closeNavigation}>Why us</a>
          {/* <a className="text-[13px] font-semibold text-[#e1e3e6] transition-colors hover:text-[#FFB40D] max-md:border-b max-md:border-neutral-800 max-md:px-2 max-md:py-3" href="#deliverables" onClick={closeMenu}>Deliverables</a> */}
          {/* <a className="inline-flex items-center gap-1 rounded-full bg-[#fff7e5] px-[13px] py-2.5 text-[13px] font-semibold text-[#9A6500] max-md:mt-2.5 max-md:justify-center" href="#quote" onClick={closeMenu}>Get a quote <ArrowUpRight size={14} /></a> */}
        </nav>

        <div className="ml-0 flex items-center gap-[9px] max-lg:gap-1.5 max-md:ml-auto">
          <a className="inline-flex min-h-[43px] items-center justify-center gap-[9px] rounded-lg border border-[#ded8eb] bg-white px-[17px] text-[14px] font-bold leading-tight text-[#303447] transition hover:-translate-y-px hover:border-[#FFB40D] hover:text-[#9A6500] max-lg:min-h-[40px] max-lg:px-3 max-lg:text-[14px] max-md:hidden" href={`tel:${phoneNumber}`}>Contact us</a>
          <a className="inline-flex min-h-[43px] items-center justify-center gap-[9px] rounded-lg bg-gradient-to-r from-[#D98B00] to-[#FFD166] px-[17px] text-[14px] font-bold leading-tight text-white shadow-[0_5px_12px_#FFB40D30] transition hover:-translate-y-px hover:from-[#9A6500] hover:to-[#D98B00] max-lg:min-h-[40px] max-lg:px-3 max-lg:text-[14px] max-md:min-h-9 max-md:px-[11px] max-md:text-[12px] max-sm:px-[9px] max-sm:text-[10px]" href="#quote">Get a quote</a>
          <button
            className="hidden h-[37px] w-[37px] shrink-0 place-items-center rounded-lg border border-neutral-700 bg-[#151619] text-white max-md:grid max-sm:h-[34px] max-sm:w-[34px]"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
    </header>
  );
}
