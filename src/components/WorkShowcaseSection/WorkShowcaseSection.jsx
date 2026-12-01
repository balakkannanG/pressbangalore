import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function WorkShowcaseSection({ projects }) {
  return (
    <section className="bg-[#FFF2D7] px-8 py-[76px] text-[#20263a] max-md:px-5 max-md:py-[58px] max-sm:px-[15px]" id="our-work">
      <div className="mx-auto max-w-[1160px]">
        <div className="mb-8 flex items-end justify-between gap-6 max-md:mb-6 max-md:flex-col max-md:items-start max-md:gap-3">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#FFB40D] bg-[#fff7e5] px-3 py-[7px] text-[9px] font-extrabold uppercase tracking-[1.2px] text-[#9A6500]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFB40D]" />
          Good Ideas Deserve Great Printing
            </p>
            <h2 className="mt-3 font-heading text-[clamp(29px,3.5vw,42px)] font-bold leading-[1.14] tracking-[-1.6px] max-md:text-[32px] max-md:tracking-[-1.2px] max-sm:text-[29px]">
             Print That Brings <span className="text-[#66423A]">Your Ideas to Life.</span>
            </h2>
          </div>
          <div className="flex max-w-[390px] items-center gap-3 max-md:max-w-[460px]">
            
            <p className="text-[12px] leading-[1.7] text-black font-bold max-sm:text-[11px]">
              Explore our collection of custom printing projects, from everyday business stationery and branded merchandise to packaging and promotional materials.

            </p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4 max-lg:grid-cols-3 max-md:grid-cols-2 max-md:gap-[11px] max-[480px]:gap-2">
          {projects.map((project, index) => (
            <article
              className="group overflow-hidden rounded-[14px] border border-[#f2e4c4] bg-white shadow-[0_8px_22px_#5b430e12] transition duration-300 hover:-translate-y-1 hover:border-[#FFB40D] hover:shadow-[0_18px_35px_#6b4a0824]"
              key={project.title}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#fff7e5]">
                <img
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  src={project.image}
                  alt={project.alt}
                  loading="lazy"
                  decoding="async"
                />
                {/* <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-[#101722c9] px-2.5 py-1 text-[8px] font-bold uppercase tracking-[.7px] text-white max-sm:left-2 max-sm:top-2 max-sm:px-2 max-sm:text-[7px]">
                  {project.category}
                </span> */}
                {/* <span className="absolute bottom-3 right-3 grid h-8 w-8 place-items-center rounded-full bg-white/95 text-[#202a35] transition duration-300 group-hover:-translate-y-1 group-hover:bg-[#f6b86c] max-sm:bottom-2 max-sm:right-2 max-sm:h-7 max-sm:w-7">
                  <ArrowUpRight size={16} />
                </span> */}
              </div>
              <div className="flex items-start justify-center
               gap-3 px-3.5 py-3.5 max-sm:gap-2 max-sm:px-2.5 max-sm:py-3">
                {/* <span className="pt-0.5 text-[9px] font-bold tracking-[.7px] text-[#f6b86c]">
                  {String(index + 1).padStart(2, "0")}
                </span> */}
                <h3 className="font-heading text-[12px] font-bold leading-[1.45] uppercase text-black max-sm:text-[10px] text-center">
                  {project.title}
                </h3>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between gap-5 rounded-xl border border-[#ffedc2] bg-[#fffaf0] px-5 py-4 max-sm:flex-col max-sm:items-start max-sm:px-4">
          <p className="text-[12px] leading-[1.6] text-black font-bold max-sm:text-[11px]">
            Looking for the right printing solution for your business? Tell us what you need, and get a quote tailored to your Business.

          </p>
          <a className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-gradient-to-r from-[#D98B00] to-[#FFD166] px-4 py-2.5 text-[11px] font-bold text-white transition hover:from-[#9A6500] hover:to-[#D98B00]" href="#quote">
            Get Quote <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
