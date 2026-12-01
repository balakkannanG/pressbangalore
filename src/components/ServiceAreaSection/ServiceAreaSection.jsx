import React from "react";
import { ArrowUpRight, Clock3, MapPin, Printer } from "lucide-react";

export default function ServiceAreaSection({ neighbourhoods, address }) {
  return (
    <section className="bg-[#FFF2D7] py-[78px] text-[#20263a] max-md:py-[60px]" id="area">
      <div className="mx-auto grid w-[min(1160px,calc(100%_-_64px))] grid-cols-[.92fr_1.08fr] items-center gap-[70px] max-lg:gap-10 max-md:w-[min(calc(100%_-_40px),560px)] max-md:grid-cols-1 max-md:gap-[27px] max-sm:w-[calc(100%_-_30px)]">
        <div>
          <p className="inline-flex rounded-full border border-[#FFB40D] bg-[#fff7e5] px-3 py-[7px] text-[9px] font-extrabold uppercase tracking-[1.1px] text-[#9A6500]">Right around the corner</p>
          <h2 className="mt-3 font-heading text-[clamp(29px,3.5vw,42px)] font-bold leading-[1.14] tracking-[-1.6px] text-[#20263a] max-md:text-[32px] max-md:tracking-[-1.2px] max-sm:text-[29px]">Made locally.<br /><span className="text-[#66423A]">Delivered nearby.</span></h2>
          <p className="mt-[13px] max-w-[465px] text-xs leading-[1.75] text-[#596174] max-md:text-[11px]">Our workshop is in Vidyaranyapura, serving businesses and events throughout North Bengaluru. Delivery and installation can be arranged for your project.</p>
          <div className="mt-5 flex flex-wrap gap-[7px]">
            {neighbourhoods.map((area) => <span className="inline-flex items-center gap-1 rounded-full border border-[#e9e3d7] bg-white px-[9px] py-[7px] text-[9px] font-semibold text-[#505a63]" key={area}><MapPin className="text-[#b86b2d]" size={13} />{area}</span>)}
          </div>
          <div className="mt-[23px] flex items-start gap-3 rounded-[11px] border border-[#ece6da] bg-white p-[14px]">
            <span className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-[9px] bg-[#fff3e4] text-[#b76726]"><MapPin size={19} /></span>
            <div><b className="text-[11px]">Visit our workshop</b><p className="mt-[5px] text-[10px] leading-[1.5] text-[#707982]">{address}</p></div>
            <a className="ml-auto text-[#a85c21]" href="https://maps.google.com/?q=113+Ramachandrapura+Main+Rd+Vidyaranyapura+Bengaluru" target="_blank" rel="noreferrer" aria-label="Open address in Google Maps"><ArrowUpRight size={17} /></a>
          </div>
          <p className="mt-3 flex items-center gap-[7px] text-[9px] text-[#596174]"><Clock3 className="text-[#D98B00]" size={16} /> Mon–Sat: 9:00 AM–9:00 PM <span>·</span> Sun: 10:00 AM–4:00 PM</p>
        </div>
        <div className="relative min-h-[400px] overflow-hidden rounded-2xl border border-[#d7e0d8] bg-[#e9eee4] shadow-[0_12px_28px_#17202c12] max-md:min-h-[310px]" aria-label="Map showing the Bengaluru service area">
          <div className="absolute inset-0 opacity-50" style={{ backgroundImage: "linear-gradient(31deg, transparent 48%, #fff 49%, #fff 51%, transparent 52%), linear-gradient(115deg, transparent 48%, #fff 49%, #fff 51%, transparent 52%)", backgroundSize: "80px 90px, 110px 80px" }} />
          <span className="absolute -left-[8%] top-[37%] h-[13px] w-[120%] -rotate-[26deg] border-y-2 border-white bg-[#e8d8b8] opacity-80" />
          <span className="absolute -left-[12%] top-[70%] h-[13px] w-[120%] rotate-[19deg] border-y-2 border-white bg-[#e8d8b8] opacity-80" />
          <span className="absolute left-1/4 top-[17%] h-[13px] w-[120%] rotate-[67deg] border-y-2 border-white bg-[#e8d8b8] opacity-80" />
          <span className="absolute -right-[15px] top-[4%] h-[110px] w-[220px] -rotate-[23deg] rounded-[50%] bg-[#c6e1e2]" />
          <div className="absolute left-[13%] top-[28%] text-[9px] font-bold tracking-[1.2px] text-[#7e9081]">YELAHANKA</div>
          <div className="absolute left-[19%] top-[70%] text-[9px] font-bold tracking-[1.2px] text-[#7e9081]">HEBBAL</div>
          <div className="absolute right-[24%] top-[20%] text-[9px] font-bold tracking-[1.2px] text-[#7e9081]">JAKKUR</div>
          <div className="absolute left-1/2 top-[49%] grid -translate-x-1/2 -translate-y-1/2 justify-items-center">
            <span className="grid h-[43px] w-[43px] rotate-[-45deg] place-items-center rounded-[50%_50%_50%_5px] border-4 border-white bg-[linear-gradient(135deg,#D98B00cc,#FFD166cc)] text-white shadow-[0_4px_12px_#17202c40]"><Printer className="rotate-45" size={18} /></span>
            <b className="relative z-[1] mt-[7px] whitespace-nowrap rounded bg-white px-2 py-[5px] text-[10px] shadow-[0_2px_8px_#17202c16]">Press Bangalore</b>
            <small className="relative z-[1] mt-[3px] whitespace-nowrap rounded bg-white px-2 py-[5px] text-[8px] text-[#79837e] shadow-[0_2px_8px_#17202c16]">Vidyaranyapura</small>
          </div>
          <span className="absolute right-[18px] top-4 grid justify-items-center text-[9px] font-bold text-[#64736c]">N <ArrowUpRight size={15} /></span>
          <span className="absolute bottom-[14px] left-[14px] flex items-center gap-[6px] rounded-[7px] border border-[#dce5db] bg-white/90 px-[11px] py-[9px] text-[9px] font-bold text-[#44534b]"><MapPin size={14} /> Serving North Bengaluru</span>
        </div>
      </div>
    </section>
  );
}
