import React from "react";
import { ArrowRight } from "lucide-react";
import { phoneNumber } from "../contact.js";
import serviceCategories from "../serviceCategories.js";

export default function ServicesSection({ services }) {
  return (
    <section className="w-full bg-[#FFF2D7] px-8 py-[76px] pb-[82px] text-[#20263a] max-md:px-5 max-md:py-[58px] max-md:pb-[62px] max-sm:px-[15px]" id="services">
      <div className="mx-auto max-w-[1160px]">
        <div className="mb-[30px] flex items-end justify-between gap-7 max-md:mb-[22px] max-md:flex-col max-md:items-start max-md:gap-[11px]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#FFB40D] bg-[#fff7e5] px-3 py-[7px] text-[9px] font-extrabold uppercase tracking-[1.1px] text-[#9A6500]">PRINTING SOLUTIONS FOR EVERY BUSINESS
</p>
            <h2 className="mt-3 font-heading text-[clamp(29px,3.5vw,42px)] font-bold leading-[1.14] tracking-[-1.6px] text-[#20263a] max-md:text-[32px] max-md:tracking-[-1.2px] max-sm:text-[29px]">All Your Printing Needs, <span className="text-[#66423A]"> Under One Roof</span></h2>
          </div>
          <p className="max-w-[385px] text-[12px] leading-[1.7] text-black font-bold max-md:text-xs">From business essentials to custom packaging, discover high-quality printing solutions designed to bring your brand to life.
</p>
        </div>
        {serviceCategories.map(({ name: category, id }) => {
          const categoryServices = services.filter((service) => service.category === category);

          if (!categoryServices.length) return null;

          return (
            <div className="mb-10 last:mb-0" key={category}>
              <div className="mb-4 flex items-center gap-3">
                <h3 id={id} className="w-full scroll-mt-24 font-heading text-[30px] font-extrabold uppercase tracking-[.8px] text-[#66423A] bg-gradient-to-r from-[#D98B00]/50 max-md:text-[19px] shadow-[0_2px_4px_#5b430e24] px-2">{category}</h3>
                {/* <span className="h-px w-full bg-gradient-to-r from-[#D98B00]/50 to-transparent" /> */}
              </div>
              <div className={`flex flex-wrap gap-4 max-md:gap-[6px] max-sm:gap-[5px] ${category === "ID Cards" ? "justify-start" : "justify-center"}`}>
                {categoryServices.map(({ name, image, imageAlt }) => (
                  <article className="w-[calc((100%_-_48px)_/_4)] max-lg:w-[calc((100%_-_16px)_/_2)] max-md:w-[calc((100%_-_6px)_/_2)] max-sm:w-[calc((100%_-_5px)_/_2)] overflow-hidden rounded-[13px] border border-[#ebe9e4] bg-white shadow-[0_8px_24px_#5b430e14] transition duration-200 hover:-translate-y-1 hover:shadow-[0_16px_35px_#5b430e24]" key={name}>
                    <div className="relative h-[200px] overflow-hidden bg-[#f2eee8] max-lg:h-[250px] max-md:h-[clamp(125px,34vw,190px)] max-sm:h-[122px]">
                      <img className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.04]" src={image} alt={imageAlt} loading="lazy" decoding="async" />
                    </div>
                    <div className="px-4 pb-[15px] pt-[17px] max-md:px-3 max-md:pb-3 max-md:pt-[13px] max-sm:px-[10px]">
                      <div className="flex items-center justify-center text-[#9c5a26]">
                        <h4 className="font-heading text-base  text-center font-[900] tracking-[-.3px] text-black max-md:text-[13px] ">{name}</h4>
                      </div>
                      <div className="mt-[14px] flex items-center justify-between gap-[7px] border-t border-[#efeeeb] pt-3 max-md:mt-[0px] max-md:flex-row">
                        <a
                          className="inline-flex min-h-9 w-auto flex-none items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[#20bf69] px-3 text-[10px] font-bold text-white transition hover:bg-[#18a958] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20bf69] max-md:self-start max-md:gap-1 max-md:px-2 max-md:text-[9px]"
                          href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(`Hi, I'd like a quote for ${name}.`)}`}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`WhatsApp us about ${name}`}
                          title={`WhatsApp us about ${name}`}
                        >
                          <img
                            className="h-4 w-4 shrink-0"
                            src="https://cdn.simpleicons.org/whatsapp/ffffff"
                            alt=""
                            aria-hidden="true"
                          />
                        </a>
                        <a
                          className="inline-flex min-h-9 w-full flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[linear-gradient(135deg,#D98B00,#FFD166)] px-2 text-[14px] font-bold text-white transition hover:bg-[linear-gradient(135deg,#D98B00,#FFD166)]focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange max-md:gap-1 max-md:px-1.5 max-md:text-[12px]"
                          href="#quote"
                          aria-label={`Get a quote for ${name}`}
                        >
                          Get a quote <ArrowRight size={14} />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
