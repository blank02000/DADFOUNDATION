/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Globe, Linkedin, ChevronDown } from 'lucide-react';

export function ContactView() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    { q: 'Is there any direct fee for surgical procedures under DAD Foundation?', a: 'No, every surgery, therapy diagnostics, orthotic alignment, and counseling segment is fully cost-free for families who satisfy critical threshold economic criteria.' },
    { q: 'Where are the remote medical units deployed?', a: 'We serve multiple villages weekly across states. We publish current routes and calendars inside our camp schedules.' },
    { q: 'Can volunteers track their hours to obtain official credentials?', a: 'Yes! Registered volunteers can log task codes and hours. These are verified by senior administrators to release official certification papers.' }
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 space-y-16 pb-20 font-sans">
      
      {/* Intro Header */}
      <section className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#1B7330] bg-[#1B7330]/10 px-3 py-1 rounded-full">Reach Support</span>
        <h1 className="text-3xl font-extrabold text-[#0A2240] tracking-tight">Connect With Our Center</h1>
        <p className="text-xs md:text-sm font-semibold text-slate-500 leading-relaxed">
          Need details regarding patient admission? Want to audit recent administrative expenditure charts? Reach out to us directly by phone or email below.
        </p>
      </section>

      {/* Support Coordinates details */}
      <section className="max-w-3xl mx-auto space-y-8">
        <div className="space-y-8">
          <div className="bg-white p-6 sm:p-8 rounded-[32px] border border-slate-100 shadow-xs space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#0A2240] border-b border-slate-100 pb-3">
              Office Locations
            </h3>

            <div className="flex gap-4 items-start">
              <div className="p-3 bg-[#1B7330]/10 text-[#1B7330] rounded-xl shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Registered Address</h4>
                <p className="text-xs font-semibold text-[#0A2240] leading-relaxed">
                  City Cottage, KH No 208, Kasumpti, <br />
                  Shimla Urban(T), Shimla - 171009, Himachal Pradesh
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="p-3 bg-slate-100 text-[#0A2240] rounded-xl shrink-0 border border-slate-200/50">
                <Phone className="w-5 h-5 text-[#1B7330]" />
              </div>
              <div className="space-y-1">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Contact</h4>
                <p className="text-xs font-semibold text-[#0A2240]">
                  <a href="tel:+919833321315" className="hover:text-[#1B7330] transition-colors">
                    +91 98333 21315
                  </a>
                  <br />
                  <span className="text-slate-500 font-medium">(Response lines available 09:00 AM - 06:00 PM)</span>
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="p-3 bg-slate-100 text-[#0A2240] rounded-xl shrink-0 border border-slate-200/50">
                <Mail className="w-5 h-5 text-[#1B7330]" />
              </div>
              <div className="space-y-1">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email</h4>
                <p className="text-xs font-semibold text-[#0A2240]">
                  <a href="mailto:dadfoundation.ngo@gmail.com" className="hover:text-[#1B7330] transition-colors">
                    dadfoundation.ngo@gmail.com
                  </a>
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="p-3 bg-slate-100 text-[#0A2240] rounded-xl shrink-0 border border-slate-200/50">
                <Globe className="w-5 h-5 text-[#1B7330]" />
              </div>
              <div className="space-y-1">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Website</h4>
                <p className="text-xs font-semibold text-[#0A2240]">
                  <a
                    href="https://www.dadfoundation.org.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1B7330] transition-colors"
                  >
                    www.dadfoundation.org.in
                  </a>
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="p-3 bg-slate-100 text-[#0A2240] rounded-xl shrink-0 border border-slate-200/50">
                <Linkedin className="w-5 h-5 text-[#1B7330]" />
              </div>
              <div className="space-y-1">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">LinkedIn</h4>
                <p className="text-xs font-semibold text-[#0A2240]">
                  <a
                    href="https://www.linkedin.com/company/dad-foundation-ngo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#1B7330] transition-colors break-all"
                  >
                    linkedin.com/company/dad-foundation-ngo
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#1B7330]/5 rounded-2xl border border-[#1B7330]/10 p-6 space-y-2">
            <h4 className="text-xs font-bold text-[#1B7330] uppercase">Emergency Medical support</h4>
            <p className="text-[11px] font-semibold text-slate-500 leading-relaxed">
              If you represent an orphan center seeking reconstructive orthopedic therapy loops, reach out to our team directly at <strong>dadfoundation.ngo@gmail.com</strong>.
            </p>
          </div>
        </div>

      </section>

      {/* FAQs Section */}
      <section className="space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-2xl font-extrabold text-[#0A2240] tracking-tight">Frequently Asked Queries</h2>
          <p className="text-xs font-semibold text-slate-500">Clear guides answering community questions.</p>
        </div>

        <div className="max-w-4xl mx-auto divide-y divide-slate-100 border border-slate-100 rounded-[32px] overflow-hidden bg-white shadow-xs">
          {faqs.map((f, i) => {
            const isOpen = openFaq === i;
            return (
              <div key={i} className="bg-white">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : i)}
                  className="w-full flex justify-between items-center px-6 py-4.5 text-left font-bold text-sm text-[#0A2240] hover:text-[#1B7330] transition-colors cursor-pointer"
                >
                  <span>{f.q}</span>
                  <ChevronDown className={`w-4 h-4 text-[#1B7330] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-xs font-semibold text-slate-500 leading-relaxed">
                    {f.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
