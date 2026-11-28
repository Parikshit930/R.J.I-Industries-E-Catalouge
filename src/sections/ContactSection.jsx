import React, { useState } from 'react';
import { MapPin, Phone, Mail, MessageSquare, Send, CheckCircle2, ShieldCheck, ExternalLink, ArrowRight } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { companyInfo } from '../data/companyData';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    requirementType: 'Die & Mould Manufacturing',
    project: '',
    quantity: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const requirementOptions = [
    'Die & Mould Manufacturing',
    'Plastic Injection Moulding',
    'Sheet Metal Tooling / Dies',
    'Engineering Job Work',
    '3D Mould Development (NX / Cimatron)',
    'Prototype Development',
    'Custom Engineering & Production',
    'Other Tool Room Work'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `Hello R.J.I ENGG WORKS,

I would like to make an enquiry from your website.

Name: ${formData.name || 'Not provided'}
Company: ${formData.company || 'Not provided'}
Phone: ${formData.phone || 'Not provided'}
Email: ${formData.email || 'Not provided'}
Requirement: ${formData.requirementType}
Project/Part: ${formData.project || 'Not specified'}
Quantity: ${formData.quantity || 'Not specified'}

Message:
${formData.message || 'Please review our tooling requirement and get in touch with us.'}

Thank you.`;

    const encodedUrl = `https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(encodedUrl, '_blank');
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-12 sm:py-16 border-b border-border-subtle bg-surface-subtle transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          badge="GET IN TOUCH // MAYAPURI INDUSTRIAL AREA"
          title="Contact & Request a Quote"
          subtitle="Direct executive access to Anil Kumar (Prop.) and Anurag (CEO) for rapid quotes, drawing reviews, and factory visits."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive WhatsApp RFQ Form */}
          <div className="lg:col-span-7 bg-surface border border-border-active p-5 sm:p-7 crosshair-corner shadow-xl">
            <div className="flex justify-between items-center font-mono text-xs border-b border-border-subtle pb-3 mb-5">
              <span className="text-brand-red font-semibold uppercase">// FAST-TRACK WHATSAPP QUOTATION</span>
              <span className="text-text-dim text-[10px]">RESPONSE WITHIN 2 HOURS</span>
            </div>

            {submitted ? (
              <div className="p-6 bg-surface-subtle border border-[#22C55E]/40 text-center space-y-3 font-mono">
                <CheckCircle2 className="w-8 h-8 text-[#22C55E] mx-auto" />
                <h4 className="font-display text-lg font-bold uppercase text-text-primary">Enquiry Dispatched</h4>
                <p className="text-xs text-text-secondary">
                  Your project specifications have been formatted and directed to our WhatsApp channel.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 bg-surface border border-border-subtle hover:border-brand-red text-xs text-brand-red font-semibold uppercase"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-mono text-[11px] text-text-secondary uppercase mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-3 py-2 bg-surface-subtle border border-border-subtle focus:border-brand-red text-text-primary font-mono text-xs outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] text-text-secondary uppercase mb-1">
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="e.g. Precision Auto Pvt Ltd"
                      className="w-full px-3 py-2 bg-surface-subtle border border-border-subtle focus:border-brand-red text-text-primary font-mono text-xs outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-mono text-[11px] text-text-secondary uppercase mb-1">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 98XXXXXXXX"
                      className="w-full px-3 py-2 bg-surface-subtle border border-border-subtle focus:border-brand-red text-text-primary font-mono text-xs outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[11px] text-text-secondary uppercase mb-1">
                      Requirement Type
                    </label>
                    <select
                      name="requirementType"
                      value={formData.requirementType}
                      onChange={handleChange}
                      className="w-full px-3 py-2 bg-surface-subtle border border-border-subtle focus:border-brand-red text-text-primary font-mono text-xs outline-none"
                    >
                      {requirementOptions.map((opt, idx) => (
                        <option key={idx} value={opt} className="bg-surface text-text-primary">{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[11px] text-text-secondary uppercase mb-1">
                    Project Details / Part Specifications
                  </label>
                  <textarea
                    name="message"
                    rows="3"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Provide brief details: material, cavity requirements, target tonnage, or drawings..."
                    className="w-full px-3 py-2 bg-surface-subtle border border-border-subtle focus:border-brand-red text-text-primary font-mono text-xs outline-none"
                  ></textarea>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                  <div className="flex items-center gap-2 font-mono text-[10px] text-text-dim">
                    <ShieldCheck className="w-3.5 h-3.5 text-brand-red" />
                    <span>CONFIDENTIAL &bull; DIRECT TO ANIL KUMAR & ANURAG</span>
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-2.5 bg-brand-red hover:bg-brand-red-bright text-white font-mono text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-md"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Send via WhatsApp</span>
                  </button>
                </div>
              </form>
            )}

            {/* Direct Quick Calls Bar */}
            <div className="mt-5 pt-4 border-t border-border-subtle grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs">
              <a
                href="tel:9818970039"
                className="p-2.5 bg-surface-subtle border border-border-subtle hover:border-brand-red flex items-center justify-between text-text-primary transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-brand-red" />
                  <span>Anil Kumar (Prop.): +91 98189 70039</span>
                </div>
                <ArrowRight className="w-3 h-3 text-brand-red" />
              </a>

              <a
                href={`https://wa.me/${companyInfo.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-surface-subtle border border-border-subtle hover:border-[#22C55E] flex items-center justify-between text-text-primary transition-colors"
              >
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-3.5 h-3.5 text-[#22C55E]" />
                  <span>Anurag (CEO): {companyInfo.formattedPhone}</span>
                </div>
                <ArrowRight className="w-3 h-3 text-[#22C55E]" />
              </a>
            </div>

          </div>

          {/* Right Column: Plant Location & Google Maps Embed */}
          <div className="lg:col-span-5 bg-surface border border-border-active p-5 sm:p-6 crosshair-corner space-y-4 shadow-xl">
            <div className="flex justify-between items-center font-mono text-xs border-b border-border-subtle pb-3">
              <div className="flex items-center gap-2 text-text-primary font-semibold">
                <MapPin className="w-4 h-4 text-brand-red" />
                <span>FACTORY LOCATION // MAYAPURI PHASE-2</span>
              </div>
              <span className="text-[#22C55E] text-[10px] font-mono">PLANT OPEN</span>
            </div>

            {/* Exact Embedded Google Map */}
            <div className="relative w-full h-64 sm:h-72 bg-surface-subtle border border-border-subtle overflow-hidden">
              <iframe
                title="R.J.I ENGG. WORKS Google Maps Location"
                src={companyInfo.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                className="w-full h-full filter contrast-105"
              />
            </div>

            <div className="space-y-2 font-mono text-xs pt-1">
              <div className="text-text-primary font-semibold">
                {companyInfo.name}
              </div>
              <p className="text-text-secondary text-[11px] leading-relaxed">
                {companyInfo.address}
              </p>
              <div className="flex items-center justify-between pt-2 border-t border-border-subtle text-[11px]">
                <span className="text-text-dim">GSTIN: {companyInfo.gstin}</span>
                <a
                  href={companyInfo.googleMapsDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-red hover:underline flex items-center gap-1 font-semibold"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
