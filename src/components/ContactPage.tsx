/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Send, Check, ShieldAlert, Cpu, Terminal, Compass } from 'lucide-react';

declare module 'react/jsx-runtime' {
  export function jsx(type: any, props: any, key?: any): any;
  export function jsxs(type: any, props: any, key?: any): any;
  export function jsxDEV(type: any, props: any, key?: any, isStaticChildren?: boolean, source?: any, self?: any): any;
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: any;
    }
    interface IntrinsicAttributes {
      [name: string]: any;
    }
  }
}

export default function ContactPage() {
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('distribution');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Map visualization state
  const [hoveredLocation, setHoveredLocation] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formEmail || !message) return;

    setSubmitting(true);
    
    // Simulate lightning-fast secure rest api dispatch
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      
      // Clear inputs
      setFormName('');
      setFormEmail('');
      setInquiryType('distribution');
      setMessage('');

      setTimeout(() => {
        setSuccess(false);
      }, 5000);
    }, 1800);
  };

  const offices = [
    { id: "off-1", name: "head quaters ", address: "hyderabad, telangana, india", email: "abhijeetlg1@gmai.com", phone: "+91 9325347104", coords: { x: 23, y: 38 } },
  ];

  return (
    <div className="min-h-screen bg-brand-navy-dark text-white select-none pt-8 pb-20 relative overflow-x-hidden" id="contact-view">
      
      {/* Background radial soft overlays */}
      <div className="absolute top-[20%] left-[-10%] w-[45vw] h-[45vw] rounded-full bg-brand-navy-light/10 blur-[120px] pointer-events-none animate-glow-navy" />
      <div className="absolute bottom-[20%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-brand-gold/5 blur-[140px] pointer-events-none animate-glow-gold" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(250,190,21,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(250,190,21,0.015)_1px,transparent_1px)] bg-[size:5rem_5rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full" id="contact-container">
        
        {/* VIEW HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs text-brand-gold tracking-widest uppercase bg-brand-gold/10 border border-brand-gold/15 px-3 py-1 rounded-full">
            Inquiry & Support Center
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white tracking-tight mt-4">
            Connect Securely With Us
          </h1>
          <p className="font-sans text-slate-400 text-base sm:text-lg mt-3 font-light">
            Inquire about certified restock accounts, request private batch lab test catalogs, or book large-scale repair operations.
          </p>
        </div>

        {/* TOP SPLIT: CONTACT INFO VS FORM */}
        <div className="grid lg:grid-cols-12 gap-12 items-stretch mb-16">
          
          {/* LEFT: CORPORATE COORDINATE INFO CARDS */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-brand-gold" />
                <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest font-bold">Fixly Global Coordinates</span>
              </div>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight leading-tight">
                Corporate Inquiries & Lab Hubs
              </h2>
              <p className="font-sans font-light text-slate-400 text-sm leading-relaxed max-w-sm">
                Our operations divisions work 24/7 logging quality matrices. Choose the coordinates below to contact specialized hubs directly.
              </p>
            </div>

            {/* Hub list cards */}
            <div className="space-y-4">
              {offices.map((office) => (
                <div
                  key={office.id}
                  onMouseEnter={() => setHoveredLocation(office.id)}
                  onMouseLeave={() => setHoveredLocation(null)}
                  className="p-5 rounded-xl bg-slate-900/30 border border-slate-850 hover:border-brand-gold/25 transition-all text-left"
                  id={`office-detail-card-${office.id}`}
                >
                  <h3 className="font-display font-bold text-sm sm:text-base text-white">{office.name}</h3>
                  <div className="mt-3 space-y-2 text-xs font-sans text-slate-300">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                      <span>{office.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#FABE15] shrink-0" />
                      <a href={`mailto:${office.email}`} className="hover:text-brand-gold transition-colors font-mono text-[11px]">{office.email}</a>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#FABE15] shrink-0" />
                      <span className="font-mono text-[11px]">{office.phone}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* RIGHT: PREMIUM CONTACT FORM */}
          <div className="lg:col-span-7">
            <div className="h-full rounded-2xl glass-panel border-brand-gold/15 p-6 sm:p-8" id="contact-form-widget">
              
              <div className="flex items-center justify-between border-b border-slate-850 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-brand-gold" />
                  <span className="font-mono text-[10px] text-slate-400 tracking-wider">SECURE MESSAGING CHANNEL // ENCRYPTED</span>
                </div>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>

              <AnimatePresence mode="wait">
                {success ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="py-16 text-center flex flex-col items-center"
                    id="contact-form-success-banner"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-6">
                      <Check className="w-8 h-8 stroke-[2.5]" />
                    </div>
                    <h3 className="font-display font-medium text-xl text-white mb-2">Message Dispatched</h3>
                    <p className="font-sans text-xs text-slate-400 max-w-xs leading-relaxed">
                      Your operational inquiry has been verified and stored in our distribution queue. A specialized agent is pulling your coordinates.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-mono text-slate-400 uppercase mb-2 select-none">Your Name</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Gordon Freeman"
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          className="w-full px-4 py-3 bg-slate-950 border border-slate-850 rounded-xl text-sm font-sans focus:outline-none focus:border-brand-gold/50 text-white transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-mono text-slate-400 uppercase mb-2 select-none">Work Email</label>
                        <input
                          type="email"
                          required
                          placeholder="gordon@blackmesa.org"
                          value={formEmail}
                          onChange={(e) => setFormEmail(e.target.value)}
                          className="w-full px-4 py-3 bg-slate-950 border border-slate-850 rounded-xl text-sm font-sans focus:outline-none focus:border-brand-gold/50 text-white transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-400 uppercase mb-2 select-none">Inquiry Allocation Channel</label>
                      <select
                        value={inquiryType}
                        onChange={(e) => setInquiryType(e.target.value)}
                        className="w-full px-4 py-3.5 bg-slate-950 border border-slate-850 rounded-xl text-xs font-mono tracking-wide text-gray-300 focus:outline-none focus:border-brand-gold/50"
                      >
                        <option value="distribution">REST API Restocking Partners</option>
                        <option value="qa-consult">Private Lab QC Auditing Service</option>
                        <option value="enterprise">Corporate Key-Support Client</option>
                        <option value="repair-bulk">Flagship Repair Center Alliance</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-400 uppercase mb-2 select-none">Operational Payload Message</label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Draft your operational details here..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-950 border border-slate-850 rounded-xl text-sm font-sans focus:outline-none focus:border-brand-gold/50 text-white transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-4 bg-gradient-to-r from-brand-gold to-brand-gold-dark hover:from-brand-gold-bright hover:to-brand-gold text-brand-navy-dark rounded-xl font-display font-bold text-xs tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(250,190,21,0.15)] disabled:opacity-40"
                    >
                      {submitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-brand-navy-dark border-t-transparent rounded-full animate-spin" />
                          DISPATCHING SECURE RECORD...
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5 fill-current" />
                          DISPATCH INTERFACE MESSAGE
                        </>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>

            </div>
          </div>


        </div>

      </div>



    </div>

  );
}


