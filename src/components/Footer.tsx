/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { LogoIcon } from './Logo';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Globe, 
  Linkedin,
  Send, 
  CheckCircle2, 
  AlertCircle
} from 'lucide-react';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
}

export function Footer({ setCurrentTab }: FooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'err'>('idle');
  const [errMsg, setErrMsg] = useState('');

  const handleNav = (tab: string) => {
    setCurrentTab(tab);
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setStatus('err');
      setErrMsg('Please enter a valid email address.');
      return;
    }

    setStatus('loading');
    const path = `newsletter`;
    try {
      await addDoc(collection(db, path), {
        email: email.trim(),
        subscribedAt: serverTimestamp()
      });
      setStatus('success');
      setEmail('');
    } catch (err) {
      setStatus('err');
      setErrMsg('Subscription error.');
      try {
        handleFirestoreError(err, OperationType.CREATE, path);
      } catch (logErr) {
        // handled
      }
    }
  };

  return (
    <footer className="bg-[#0A2E5C] text-slate-300 font-sans border-t border-slate-800">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 px-6 py-16 max-w-7xl mx-auto">
        
        {/* Column 1: Brand details & Newsletter (Lg: col-span-4) */}
        <div className="lg:col-span-4 space-y-6">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center gap-2.5 text-left cursor-pointer group"
          >
            <div className="p-0.5 bg-white/5 border border-white/10 rounded-full group-hover:scale-105 transition-transform">
              <LogoIcon size={38} className="w-9.5 h-9.5" />
            </div>
            <div>
              <span className="text-lg font-black tracking-wider text-white font-sans">
                DAD <span className="text-[#129E36]">FOUNDATION</span>
              </span>
              <span className="text-[9px] block uppercase font-bold tracking-widest text-[#129E36] mt-0.5">
                Care. Support. Empower.
              </span>
            </div>
          </button>
          <p className="text-xs font-semibold text-slate-400 leading-relaxed">
            Empowering differently abled individuals of all ages to live healthy, independent and meaningful lives.
          </p>

          {/* Inline Newsletter */}
          <div className="space-y-2.5 pt-2">
            <h5 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Newsletter Updates</h5>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative flex max-w-sm">
                <input
                  type="email"
                  required
                  maxLength={128}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email Address"
                  className="w-full bg-slate-900 border border-slate-800 rounded-l-xl pl-3 pr-10 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-[#129E36]/50"
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="bg-[#129E36] hover:bg-[#0E7F2B] px-3.5 rounded-r-xl transition-colors cursor-pointer text-white flex items-center justify-center"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>

              {status === 'success' && (
                <p className="text-[#9DDF8C] text-[11px] font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Enrolled successfully!
                </p>
              )}
              {status === 'err' && (
                <p className="text-rose-400 text-[11px] font-bold flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errMsg}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Column 2: Quick Links (Lg: col-span-2) */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-widest text-white border-b border-slate-800 pb-2">
            Quick Links
          </h4>
          <ul className="space-y-2 text-xs font-bold">
            <li>
              <button onClick={() => handleNav('home')} className="hover:text-[#129E36] transition-colors cursor-pointer text-slate-400">
                Home
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('about')} className="hover:text-[#129E36] transition-colors cursor-pointer text-slate-400">
                About Us
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('programs')} className="hover:text-[#129E36] transition-colors cursor-pointer text-slate-400">
                Our Services
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('volunteer')} className="hover:text-[#129E36] transition-colors cursor-pointer text-slate-400">
                Get Involved
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('contact')} className="hover:text-[#129E36] transition-colors cursor-pointer text-slate-400">
                Contact Us
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Get Involved (Lg: col-span-2) */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-widest text-white border-b border-slate-800 pb-2">
            Get Involved
          </h4>
          <ul className="space-y-2 text-xs font-bold">
            <li>
              <button onClick={() => handleNav('volunteer')} className="hover:text-[#129E36] transition-colors cursor-pointer text-slate-400">
                Volunteer
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('donation')} className="hover:text-[#129E36] transition-colors cursor-pointer text-slate-400">
                Donate Now
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('contact')} className="hover:text-[#129E36] transition-colors cursor-pointer text-slate-400">
                Partner With Us
              </button>
            </li>
            <li>
              <button onClick={() => handleNav('privacy')} className="hover:text-[#129E36] transition-colors cursor-pointer text-slate-400">
                Privacy &amp; Terms
              </button>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact Us (Lg: col-span-4) */}
        <div className="lg:col-span-4 space-y-5">
          <h4 className="text-xs font-bold uppercase tracking-widest text-white border-b border-slate-800 pb-2">
            Contact Us
          </h4>
          <ul className="space-y-3 text-xs font-semibold text-slate-400">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#129E36] shrink-0 mt-0.5" />
              <span className="leading-relaxed">City Cottage, KH No 208, Kasumpti, Shimla Urban(T), Shimla - 171009, Himachal Pradesh</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#129E36] shrink-0" />
              <a href="tel:+919833321315" className="hover:text-white transition-colors">+91 98333 21315</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#129E36] shrink-0" />
              <a href="mailto:dadfoundation.ngo@gmail.com" className="hover:text-white transition-colors">dadfoundation.ngo@gmail.com</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Globe className="w-4 h-4 text-[#129E36] shrink-0" />
              <a href="https://www.dadfoundation.org.in" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">www.dadfoundation.org.in</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Linkedin className="w-4 h-4 text-[#129E36] shrink-0" />
              <a href="https://www.linkedin.com/company/dad-foundation-ngo" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">linkedin.com/company/dad-foundation-ngo</a>
            </li>
          </ul>

          <div className="pt-1 flex items-center gap-3">
            <a
              href="https://www.linkedin.com/company/dad-foundation-ngo"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow DAD Foundation on LinkedIn"
              className="p-2.5 bg-slate-900 hover:bg-[#129E36] text-slate-400 hover:text-white rounded-xl border border-slate-800 transition-colors inline-flex items-center justify-center"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>

      <div className="border-t border-slate-900/60 py-6 px-6 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-xs font-semibold">
        <p>&copy; {new Date().getFullYear()} Differently Abled Development Foundation. All rights reserved.</p>
        <button
          type="button"
          onClick={() => handleNav('privacy')}
          className="hover:text-slate-300 transition-colors cursor-pointer"
        >
          Privacy Policy &amp; Terms
        </button>
      </div>
    </footer>
  );
}
