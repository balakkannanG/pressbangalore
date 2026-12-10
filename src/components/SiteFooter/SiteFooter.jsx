import React from "react";
import { ArrowDown, ArrowUpRight, MessageCircle } from "lucide-react";
import { phoneNumber } from "../contact.js";

export default function SiteFooter({ whatsappLink }) {
  return (
    <footer className="border-t border-neutral-800 bg-black pt-12 text-white">
      <div className="mx-auto grid w-[min(1160px,calc(100%_-_64px))] grid-cols-[1.35fr_.8fr_.95fr_.85fr_.85fr] gap-[45px] pb-[39px] max-md:w-[min(calc(100%_-_40px),560px)] max-md:grid-cols-2 max-md:gap-x-[22px] max-md:gap-y-[29px] max-sm:w-[calc(100%_-_30px)] max-sm:gap-x-[15px]">
        <div className="max-md:col-span-full flex flex-col items-center gap-[11px] max-md:items-center">
          <a className="inline-flex shrink-0 items-center" href="#top" aria-label="Press Bangalore home">
            <img
              className="h-[60px] w-auto object-contain max-md:h-[38px] max-sm:h-[34px]"
              src="/logo/Press_Bangalor_logo.png"
              alt="Press Bangalore"
            />
          </a>
                    <p className="-mt-2 max-w-[270px] text-[14px] max-md:text-[10px] leading-[1.7] uppercase text-[#D98B00] font-bold text-center">Unit Of Cauvery Graphics</p>
                 
          <p className="mt-4 max-w-[270px] text-[11px] leading-[1.7] text-[#b5bec8] text-center">Press Bangalore solutions for local businesses, events and ideas worth sharing.</p>
          <a className="mt-[14px] inline-flex items-center gap-[7px] text-[10px] font-bold text-[#D98B00]" href={whatsappLink} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Say hello on WhatsApp <ArrowUpRight size={14} /></a>
        </div>
        <div className="flex flex-col items-start gap-[11px] max-md:items-center max-md:text-center">
          <h3 className="mb-1 font-heading text-sm font-bold">Explore</h3>
          <a className="text-xs leading-[1.55] text-[#b5bec8] hover:text-[#FFB40D]" href="#services">Our services</a>
          <a className="text-xs leading-[1.55] text-[#b5bec8] hover:text-[#FFB40D]" href="#our-work">Our work</a>
          <a className="text-xs leading-[1.55] text-[#b5bec8] hover:text-[#FFB40D]" href="#why-us">Why choose us</a>
          <a className="text-xs leading-[1.55] text-[#b5bec8] hover:text-[#FFB40D]" href="#deliverables">Deliverables</a>
        </div>
        <div className="flex flex-col items-start gap-[11px] max-md:items-center max-md:text-center">
          <h3 className="mb-1 font-heading text-sm font-bold">Get in touch</h3>
          <a className="text-xs leading-[1.55] text-[#b5bec8] hover:text-[#FFB40D]" href={`tel:${phoneNumber}`}>Call</a>
          <a className="text-xs leading-[1.55] text-[#b5bec8] hover:text-[#FFB40D]" href={whatsappLink} target="_blank" rel="noreferrer">WhatsApp</a>
          <a className="text-xs leading-[1.55] text-[#b5bec8] hover:text-[#FFB40D]" href="#quote">Request a quote</a>
          <span className="text-xs leading-[1.55] text-[#b5bec8]">RT Nagar, Bengaluru - 560032</span>
       
        </div>
        <div className="flex flex-col items-start gap-[11px] max-md:items-center max-md:text-center">
          <h3 className="mb-1 font-heading text-sm font-bold">Workshop hours</h3>
          <p className="text-xs leading-[1.7] text-[#aab4be]">Monday – Saturday<br /><b className="font-semibold text-white">9:00 AM – 6:00 PM</b></p>
          <p className="text-xs leading-[1.7] text-[#aab4be]">Sunday<br /><b className="font-semibold text-white">Holiday</b></p>
          
        </div>
        <div className="flex flex-col items-center gap-[11px] max-md:items-center max-md:text-center ">
             <a className="inline-flex shrink-0 items-center" href="#top" aria-label="Press Bangalore home">
            <img
              className="h-[120px] w-full object-contain max-md:h-[38px] max-sm:h-[80px] lg:-mt-4"
              src="/logo/Cauvery_Graphics_Logo.png"
              alt="Cauvery Graphics"
            />
          </a>
             <p className="text-xs leading-[1.55] text-[#b5bec8] text-center">GST-NO : <br/> <b className="font-semibold text-white">29ADXPV8531D1ZR</b></p>
          <p className="text-xs leading-[1.55] text-[#b5bec8] text-center">UR-No. : <br></br><b className="font-semibold text-white">UDYAM-KR-03-0001565</b></p>
        </div>
      </div>
      <div className="mx-auto mb-0 flex min-h-12 w-[min(1160px,calc(100%_-_64px))] items-center justify-between border-t border-neutral-800 text-xs text-[#9da7b2] max-md:mb-[58px] max-md:w-[min(calc(100%_-_40px),560px)] max-md:flex-col max-md:justify-center max-md:gap-2 max-md:py-3 max-md:text-center max-sm:w-[calc(100%_-_30px)]"><span>© 2026 Press Bangalore · All rights reserved.</span>
      {/* <a className="inline-flex items-center gap-[5px] text-xs text-[#9da7b2]" href="https://www.heireachmedia.com/" target="_blank" rel="noreferrer">Made with passion by : <img src="/logo/heireachmedia-footer.png" className="h-[30px] w-[200px]" width="200" height="31" alt="Heireach Media" loading="lazy" decoding="async" /> </a> */}
      <a className="inline-flex items-center gap-[5px] text-xs text-[#FFB40D]" href="#top">Back to top <ArrowDown className="rotate-180" size={14} /></a></div>
    </footer>
  );
}
