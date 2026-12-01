import React from "react";

export default function BenefitsSection({ usps }) {
  return (
    <section className="relative w-full overflow-hidden bg-[#FFF2D7] px-8 py-[72px] text-[#20263a] max-md:px-5 max-md:py-[52px] max-sm:px-[15px]" id="why-us" aria-labelledby="usp-heading">
      <div className="pointer-events-none absolute -left-24 top-12 h-64 w-64 rounded-full bg-[#FFB40D]/45 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#FFB40D]/35 blur-3xl" />
      <div className="mx-auto max-w-[1160px]">
        <div className="relative z-[1] mb-9 flex items-end justify-between gap-6 max-md:mb-7 max-md:flex-col max-md:items-start max-md:gap-2">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#FFB40D] bg-[#fff7e5] px-3 py-[7px] text-[9px] font-extrabold uppercase tracking-[1.2px] text-[#9A6500]"><span className="h-1.5 w-1.5 rounded-full bg-[#FFB40D]" />THE Press Bangalore ADVANTAGE</p>
            <h2 className="mt-3 font-heading text-[clamp(27px,3vw,38px)] font-bold leading-tight tracking-[-1.2px] text-[#20263a]" id="usp-heading">More Than Printing.<br className="hidden max-md:block" /> <span className="text-[#66423A]">We Bring Your <br></br>Brand to Life.
</span></h2>
          </div>
          <p className="max-w-[330px] pb-1 text-xs leading-[1.7] text-black font-bold">From selecting the right materials to the finishing touches, we focus on quality, customization, and dependable service at every step.
</p>
        </div>
        <div className="relative z-[1] grid grid-cols-4 gap-4 max-lg:grid-cols-2 max-md:gap-3 max-[480px]:grid-cols-2">
          {usps.map(({ title, description, icon: Icon, subtitle }, index) => (
            <article className="group relative flex min-h-[260px] flex-col overflow-hidden rounded-[18px] border border-[#f2e4c4] bg-gradient-to-br from-white via-[#fffaf0] to-[#ffedc2] p-5 text-[#20263a] shadow-[0_14px_32px_#5b430e18] transition duration-300 hover:-translate-y-2 hover:border-[#FFB40D] hover:shadow-[0_22px_42px_#6b4a0828] max-md:min-h-[235px] max-md:p-4 max-[480px]:min-h-0" key={title}>
              {/* <span className="pointer-events-none absolute -right-3 -top-5 font-heading text-[108px] font-extrabold leading-none text-[#805400]/[.06] transition duration-300 group-hover:scale-110 group-hover:text-[#E9A400]/[.12]">0{index + 1}</span> */}
              <div className="relative flex items-start justify-center">
                <span className="relative grid h-[54px] w-[54px] place-items-center rounded-2xl bg-gradient-to-br from-[#E9A400] to-[#FFD166] text-white shadow-[0_7px_18px_#FFB40D35] transition duration-300 group-hover:rotate-[-5deg] max-md:h-[48px] max-md:w-[48px]"><Icon size={24} strokeWidth={1.8} /></span>
                {/* <span className="relative mt-1 text-[9px] font-bold tracking-[1.4px] text-white/45">0{index + 1} <span className="text-[#805400]">/</span> 04</span> */}
              </div>
              <h3 className="relative mt-5 font-heading text-[16px] text-center font-extrabold leading-snug tracking-[-.3px] text-[#20263a] max-md:mt-4 max-md:text-[14px]">{title}</h3>
              <p className="relative mt-2 min-h-[57px] text-center text-[11px] leading-[1.7] text-black font-medium max-md:min-h-[52px] max-md:text-[10px]">{description}</p>
              <div className="relative mt-auto flex items-center justify-center gap-2 border-t border-[#ffedc2]  pt-3 text-[9px] font-bold uppercase tracking-[.65px] text-[#9A6500]"><span className="h-[5px] w-[5px] rounded-full bg-[#FFB40D] " />{subtitle}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
