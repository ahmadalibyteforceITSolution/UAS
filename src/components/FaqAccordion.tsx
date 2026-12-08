"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "Is Cash on Delivery (COD) available across Pakistan?",
    a: "Yes! We offer Cash on Delivery across 150+ cities including Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, and Peshawar. Orders above Rs. 5,000 ship completely free.",
  },
  {
    q: "How long does delivery take?",
    a: "Orders placed before 4:00 PM are dispatched the same day. Major cities receive delivery within 2–3 working days, and remote areas within 3–5 working days.",
  },
  {
    q: "Are VeloMed devices safe for seniors and daily use?",
    a: "Absolutely. Every device includes a built-in 15-minute smart auto shut-off timer, regulated graphene heat levels, and low-voltage USB-C rechargeable batteries. If you have a pacemaker or recent surgery, please consult your doctor before use.",
  },
  {
    q: "What does the 30-Day Relief Guarantee & 1-Year Warranty cover?",
    a: "If you don't feel noticeable comfort within 30 days, you can request a hassle-free return. Additionally, all devices carry a 1-year replacement warranty covering battery, heating elements, and motors.",
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q}>
            <button
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
            >
              <span className="text-sm font-bold text-slate-900 sm:text-base">
                {item.q}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-brand-700 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 text-sm leading-relaxed text-slate-600">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
