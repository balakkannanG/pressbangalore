import React from "react";
import { PhoneCall } from "lucide-react";
import { phoneNumber } from "../contact.js";

export default function QuickContact({ whatsappLink }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 hidden min-h-[58px] grid-cols-2 border-t border-[#e8e6e1] bg-white shadow-[0_-5px_18px_#17202c12] max-md:grid" aria-label="Quick contact">
      <a className="flex items-center justify-center gap-[7px] text-[10px] font-bold text-[#8a501e]" href={`tel:${phoneNumber}`}><PhoneCall size={18} /><span>Call</span></a>
      <a className="flex items-center justify-center gap-[7px] bg-[#20bf69] text-[10px] font-bold text-white" href={whatsappLink} target="_blank" rel="noreferrer"><img className="h-[18px] w-[18px]" src="https://cdn.simpleicons.org/whatsapp/ffffff" alt="" aria-hidden="true" /><span>WhatsApp</span></a>
  
    </div>
  );
}
