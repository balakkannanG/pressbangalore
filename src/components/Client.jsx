import React from "react";

const clientLogos = Array.from({ length: 35 }, (_, index) => {
  const number = index + 1;
  const extension = number === 13 ? "JPG" : "jpg";

  return {
    name: `Client ${number}`,
    src: `/logo/companylogo/${number}.${extension}`,
  };
});

function LogoGroup({ logos, hidden = false }) {
  return (
    <div className="flex shrink-0 items-center gap-4 pr-4" aria-hidden={hidden}>
      {logos.map(({ name, src }) => (
        <div
          className="flex h-[80px] w-[178px] shrink-0 items-center justify-center gap-3 rounded-xl border border-[#e9e7e2] bg-white px-5 shadow-[0_3px_12px_#17202c0a] max-sm:h-[58px] max-sm:w-[150px] max-sm:gap-2.5 max-sm:px-3"
          key={name}
        >
          <img
            className="h-full w-full object-contain"
            src={src}
            alt={hidden ? "" : `${name} logo`}
            loading="lazy"
            decoding="async"
          />
        </div>
      ))}
    </div>
  );
}

export default function Client() {
  const firstRowLogos = clientLogos.slice(0, 17);
  const secondRowLogos = clientLogos.slice(17);

  return (
    <section
      className="overflow-hidden bg-[#FFF2D7] py-12 text-[#20263a] max-md:py-10"
      aria-labelledby="client-heading"
    >
      <div className="mx-auto mb-7 w-[min(1160px,calc(100%_-_64px))] text-center max-md:w-[calc(100%_-_40px)] max-sm:w-[calc(100%_-_30px)]">
        <p className="text-[10px] font-extrabold uppercase tracking-[1.3px] text-[#D98B00]">
        PRINT INSPIRATION
        </p>
        <h2
          className="mt-2 font-heading text-[clamp(22px,3vw,30px)] font-extrabold tracking-[-.8px] text-[#20263a]"
          id="client-heading"
        >
          Great Brands Start with a Lasting Impression.
        </h2>
        <p className="mt-2 text-[11px] text-black font-bold">
          Explore creative branding and print ideas that help businesses express their identity across every touchpoint.
        </p>
      </div>

      <div className="client-marquee overflow-hidden">
        <div className="client-marquee-track client-marquee-track-left flex w-max">
          <LogoGroup logos={firstRowLogos} />
          <LogoGroup logos={firstRowLogos} hidden />
        </div>
        <div className="client-marquee-track client-marquee-track-right mt-5 flex w-max">
          <LogoGroup logos={secondRowLogos} />
          <LogoGroup logos={secondRowLogos} hidden />
        </div>
      </div>
    </section>
  );
}
