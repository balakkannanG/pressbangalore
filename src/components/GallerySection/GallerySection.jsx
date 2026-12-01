import React from "react";

export default function GallerySection({ gallery }) {
  return (
    <section className="w-full bg-[#FFF2D7] px-8 py-[76px] pb-[82px] text-[#20263a] max-md:px-5 max-md:py-[58px] max-md:pb-[62px] max-sm:px-[15px]" id="deliverables">
      <div className="mx-auto max-w-[1160px]">
        <h2 className="mb-[30px] font-heading text-[clamp(29px,3.5vw,42px)] font-bold leading-[1.14] tracking-[-1.6px] max-md:mb-[22px] max-md:text-[32px] max-md:tracking-[-1.2px] max-sm:text-[29px]">Deliverables</h2>
        <div className="grid grid-cols-4 gap-3 max-md:grid-cols-2 max-md:gap-[9px]">
          {gallery.map((item) => (
            <figure className="group aspect-square overflow-hidden rounded-xl bg-gray-700" key={item.image}>
              <img className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" src={item.image} alt={item.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
