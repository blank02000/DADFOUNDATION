/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Users, Heart, Award, Mail, Phone, Copy, Check } from 'lucide-react';

export function VolunteerView() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const volunteerEmail = 'dadfoundation.ngo@gmail.com';
  const volunteerPhone = '+91 98333 21315';

  const opportunities = [
    { title: 'Therapeutic Helper', desc: 'Assist professional physical therapists during sensory and posture recovery workshops.', timeline: 'Saturdays, weekly' },
    { title: 'Remote Clinic Companion', desc: 'Represent the foundation and assist visiting children with custom mobility aids.', timeline: 'Monthly mobile camps' },
    { title: 'Creative Educator Desk', desc: 'Direct inclusive interactive developmental painting and drawing tasks.', timeline: 'Flexible scheduling' },
    { title: 'Patient Admin Records', desc: 'Support basic clinical record tracking under strict zero-trust privacy compliance.', timeline: 'Weekdays' }
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(volunteerEmail);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 space-y-16 pb-20 font-sans">
      
      {/* Intro Header */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#1B7330] bg-[#1B7330]/10 px-3 py-1 rounded-full">Serve The Community</span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#0A2240] tracking-tight">Become a Champion of Hope</h1>
        <p className="text-xs md:text-sm font-semibold text-slate-500 leading-relaxed">
          Unlock your talent, professional medical training, or digital skills to empower our core clinical rehabilitation pillars and restore dignity.
        </p>
      </section>

      {/* Grid: Opportunities list vs Register form */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Open Opportunities */}
        <div className="lg:col-span-6 space-y-6">
          <h2 className="text-lg font-extrabold text-[#0A2240] tracking-tight flex items-center gap-1.5 border-b border-slate-100 pb-3">
            <Users className="w-5 h-5 text-[#1B7330]" /> Open Voluntarism Opportunities
          </h2>
          <div className="grid grid-cols-1 gap-4">
            {opportunities.map((op, idx) => (
              <div key={idx} className="bg-white p-5 rounded-3xl border border-slate-150 shadow-xs space-y-2">
                <span className="bg-[#1B7330]/10 text-[#1B7330] px-2.5 py-0.5 rounded-full text-[9px] font-bold tracking-wide uppercase">
                  {op.timeline}
                </span>
                <h3 className="text-base font-extrabold text-[#0A2240]">{op.title}</h3>
                <p className="text-xs font-semibold text-slate-500 leading-relaxed">{op.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Volunteer Application via Email */}
        <div className="lg:col-span-6 bg-white border border-slate-150 rounded-[32px] p-8 shadow-xs space-y-6">
          <h2 className="text-lg font-extrabold text-[#0A2240] tracking-tight flex items-center gap-1.5 border-b border-slate-100 pb-3">
            <Award className="w-5 h-5 text-[#1B7330]" /> Submit Volunteer Vetting Application
          </h2>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-[#1B7330]/10 text-[#1B7330] flex items-center justify-center mx-auto">
              <Mail className="w-6 h-6" />
            </div>

            <div className="space-y-1.5">
              <h3 className="text-base font-extrabold text-[#0A2240]">
                Apply Directly via Email
              </h3>
              <p className="text-xs font-semibold text-slate-500 leading-relaxed max-w-md mx-auto">
                Interested in volunteering with DAD Foundation? Email us your full name, phone number, preferred role, and relevant skills or availability.
              </p>
            </div>

            {/* Email Box with Copy */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white border border-slate-200 px-4 py-3 rounded-2xl">
              <a
                href={`mailto:${volunteerEmail}?subject=Volunteer%20Application%20-%20DAD%20Foundation`}
                className="font-mono font-bold text-xs sm:text-sm text-[#0A2240] hover:text-[#1B7330] transition-colors break-all"
              >
                {volunteerEmail}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-[#0A2240] px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer shrink-0"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#1B7330]" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
              <a
                href={`mailto:${volunteerEmail}?subject=Volunteer%20Application%20-%20DAD%20Foundation&body=Full%20Name%3A%0APhone%20Number%3A%0APreferred%20Area%20of%20Volunteering%3A%0ASkills%20%2F%20Availability%3A`}
                className="w-full sm:w-auto bg-[#1B7330] hover:bg-[#145A24] text-white px-6 py-3 rounded-full font-bold text-xs inline-flex items-center justify-center gap-2 transition-colors shadow-xs"
              >
                <Mail className="w-4 h-4" />
                <span>Send Email to Apply</span>
              </a>
              <a
                href="tel:+919833321315"
                className="w-full sm:w-auto bg-white hover:bg-slate-100 text-[#0A2240] border border-slate-200 px-5 py-3 rounded-full font-bold text-xs inline-flex items-center justify-center gap-2 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#1B7330]" />
                <span>{volunteerPhone}</span>
              </a>
            </div>
          </div>
        </div>

      </section>

      {/* Volunteer Governance Transparent declaration */}
      <section className="bg-slate-50 rounded-3xl p-8 border border-slate-100 flex items-start gap-4">
        <Heart className="w-6 h-6 text-[#1B7330] shrink-0 mt-0.5 fill-[#1B7330]/10" />
        <div className="space-y-2">
          <h3 className="text-sm font-extrabold text-[#0A2240]">Operational Vetting Standard</h3>
          <p className="text-xs font-semibold text-slate-500 leading-relaxed">
            All volunteer operations undergo complete validation from our head of operations to satisfy standard non-profit safety parameters. Approved volunteers will receive physical badges and can register hours internally within the Admin board.
          </p>
        </div>
      </section>

    </div>
  );
}
