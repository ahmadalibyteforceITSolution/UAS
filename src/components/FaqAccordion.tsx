"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "How does the 90-Day Money-Back Guarantee work?",
    a: "We stand behind every MyoMed™ wellness essential. Try your device at home for up to 90 days—if you aren't completely satisfied with your everyday comfort, reach out to our support team for a hassle-free return.",
  },
  {
    q: "Is Free Shipping & Cash on Delivery available?",
    a: "Yes! We offer fast nationwide shipping with Cash on Delivery available across 150+ cities. Orders placed before 4:00 PM are carefully packed and dispatched the same day.",
  },
  {
    q: "Are MyoMed™ devices safe for seniors and daily use?",
    a: "Yes. Every device includes a built-in 15-minute smart auto shut-off timer, regulated gentle heat levels, and cordless USB-C rechargeable power. If you have a pacemaker or recent surgery, please consult your doctor before use.",
  },
  {
    q: "How do I contact Customer Support if I need help?",
    a: "Our support team is ready to assist with order tracking, setup, or warranty requests via support@myomedhealth.in or through our Track Order page.",
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#101010]/10 border-y border-[#101010]/10 bg-white">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition hover:bg-[#FBFBFB]"
            >
              <span className="text-[14.5px] font-medium text-[#101010] sm:text-[15.5px]">
                {item.q}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#103B68] transition-transform duration-300 ${
                  isOpen ? "rotate-180 text-[#16A6A5]" : ""
                }`}
              />
            </button>
            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-5 text-[14px] leading-[1.75] text-[#101010]/70">
                  {item.a}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
