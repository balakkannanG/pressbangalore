import React from "react";
import { ArrowLeft, ArrowRight, PhoneCall } from "lucide-react";
import { phoneNumber } from "../contact.js";

export default function HeroSection({ slides, slide, setSlide }) {
  const currentSlide = slides[slide];

  return (
    <section
      className="relative flex h-[min(620px,44vw)] min-h-[clamp(430px,44vw,620px)] items-center overflow-hidden bg-gray-600 text-white max-md:h-[68vh] max-md:min-h-[455px] max-md:max-h-[580px] max-sm:h-[67vh] max-sm:min-h-[430px]"
      aria-label="Featured Press Bangalore banners"
      aria-roledescription="carousel"
    >
      <img
        className="absolute inset-0 h-full w-full animate-[hero-image-in_.6s_ease_both] object-cover object-center max-md:object-[57%_center] max-sm:object-[60%_center]"
        src={currentSlide.image}
        alt={currentSlide.alt}
        key={currentSlide.image}
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#101722e8_0%,#101722c9_35%,#10172254_66%,#10172212_100%)] max-md:bg-[linear-gradient(90deg,#101722df_0%,#101722b5_58%,#10172255_100%),linear-gradient(0deg,#10172270,transparent_60%)]" />
      <div className="relative z-[1] mx-auto w-[min(1160px,calc(100%_-_64px))] py-[60px] max-md:w-[calc(100%_-_40px)] max-md:pb-[78px] max-md:pt-[50px] max-sm:w-[calc(100%_-_30px)] max-sm:pt-[38px]" aria-live="polite">
        <span className="flex w-fit items-center gap-[9px] rounded-full border border-white/30 bg-[#10172256] px-3 py-2 text-[10px] font-bold uppercase tracking-[.65px] text-white max-md:gap-[7px] max-md:text-[8px] max-sm:max-w-full max-sm:px-[9px] max-sm:py-[7px] max-sm:text-[7px] max-sm:tracking-[.4px]">
          <span className="h-[7px] w-[7px] shrink-0 rounded-full bg-[#f2a651] shadow-[0_0_0_4px_#f2a65135]" /> {currentSlide.eyebrow} <span className="text-[#f3bd7b]">·</span>
        </span>
        <h1 className="mt-[22px] max-w-[650px] font-heading text-[clamp(42px,5vw,66px)] font-extrabold leading-[1.04] tracking-[-2.6px] drop-shadow-[0_3px_22px_#0005] max-md:mt-[18px] max-md:max-w-[540px] max-md:text-[clamp(39px,9vw,56px)] max-md:tracking-[-2px] max-sm:max-w-[350px] max-sm:text-[38px] max-sm:tracking-[-1.7px]">{currentSlide.title}</h1>
        <p className="mt-[15px] max-w-[495px] text-[15px] leading-[1.7] text-[#f0f1f2] drop-shadow-[0_2px_10px_#0008] max-md:max-w-[430px] max-md:text-[13px] max-sm:max-w-[330px] max-sm:text-xs">{currentSlide.caption}</p>
        {/* <a href="#quote" className="mt-[23px] inline-flex min-h-[43px] items-center justify-center gap-[9px] rounded-lg bg-[linear-gradient(135deg,#D98B00cc,#FFD166cc)] px-[17px] text-[13px] font-bold text-white shadow-[0_5px_12px_#d86a1629] transition hover:-translate-y-px hover:bg-[linear-gradient(135deg,#D98B00,#FFD166)]max-sm:min-h-10 max-sm:text-[11px]">
          {currentSlide.action} <ArrowRight size={16} />
        </a> */}
         <div className="mt-5 flex items-center gap-5 max-md:flex-col-2">
          <a
            className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-white/60 bg-[#101722a8] px-4 text-[12px] font-bold text-white transition hover:border-white hover:bg-[#101722e8] lg:min-h-[48px] lg:min-w-[180px] lg:px-8 lg:text-[14px] max-md:w-full"
            href={`tel:${phoneNumber}`}
          >
            <PhoneCall size={16} />
            Call us
          </a>
          <a
            className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-[#20bf69] px-4 text-[12px] font-bold text-white transition hover:bg-[#18a958] lg:min-h-[48px] lg:min-w-[180px] lg:px-8 lg:text-[14px] max-md:w-full"
            href={`https://wa.me/${phoneNumber}`}
            target="_blank"
            rel="noreferrer"
          >
            <img
              className="h-4 w-4"
              src="https://cdn.simpleicons.org/whatsapp/ffffff"
              alt=""
              aria-hidden="true"
            />
            WhatsApp
          </a>
        </div>
      </div>
      <div className="absolute bottom-[25px] right-[max(32px,calc((100vw-1160px)/2))] z-[2] flex items-center gap-4 max-md:bottom-[18px] max-md:left-5 max-md:right-5 max-md:flex-col max-md:items-stretch max-md:gap-3 max-sm:bottom-[15px] max-sm:left-[15px] max-sm:right-[15px]">
       
        <div className="flex items-center justify-center gap-2">
          <button
            className="grid h-[34px] w-[34px] place-items-center rounded-full border border-white/55 bg-[#10172272] text-white transition hover:border-white hover:bg-[#101722c9]"
            type="button"
            onClick={() => setSlide((slide - 1 + slides.length) % slides.length)}
            aria-label="Previous banner"
          >
            <ArrowLeft size={17} />
          </button>
          {slides.map((item, index) => (
            <button
              type="button"
              key={item.title}
              className={`h-2 rounded-full transition-all ${slide === index ? "w-6 bg-white" : "w-2 bg-white/60"}`}
              onClick={() => setSlide(index)}
              aria-label={`Show banner ${index + 1}: ${item.title}`}
              aria-current={slide === index ? "true" : undefined}
            />
          ))}
          <button
            className="grid h-[34px] w-[34px] place-items-center rounded-full border border-white/55 bg-[#10172272] text-white transition hover:border-white hover:bg-[#101722c9]"
            type="button"
            onClick={() => setSlide((slide + 1) % slides.length)}
            aria-label="Next banner"
          >
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
}
