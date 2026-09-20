import React, { useState } from 'react';
import { MessageSquare, Phone, Mail, Send, Paperclip, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';
import SectionHeader from '../components/SectionHeader';
import { companyInfo } from '../data/companyData';

export default function QuoteSection() {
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

    // Construct the exact specified message structure
    const message = `Hello R.J.I ENGG WORKS,

I would like to make an enquiry.

Name: ${formData.name || 'Not provided'}
Company: ${formData.company || 'Not provided'}
Phone: ${formData.phone || 'Not provided'}
Email: ${formData.email || 'Not provided'}
Requirement: ${formData.requirementType}
Project/Product: ${formData.project || 'Not specified'}
Quantity: ${formData.quantity || 'Not specified'}

Message:
${formData.message || 'Please review our requirement and contact us.'}

Please get in touch with me regarding this requirement.

Thank you.`;

    const encodedUrl = `https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    // Open WhatsApp
    window.open(encodedUrl, '_blank');
    setSubmitted(true);
  };

  return (
    <section id="quote" className="py-20 border-b border-border-subtle bg-void grid-draft-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          badge="REQUEST A QUOTE // IMMEDIATE DISPATCH"
          title="Request a Tooling or Production Quote"
          subtitle="Submit your project details to generate a formatted teletype enquiry sent directly to Founder Anil Kumar via WhatsApp."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Form Information & Quick Contacts */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-surface border border-border-active p-6 crosshair-corner">
              <div className="font-mono text-xs text-brand-red uppercase tracking-widest mb-2">
                // DIRECT COMMUNICATIONS
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-text-primary tracking-tight mb-4">
                Fast Turnaround Quotations
              </h3>
              <p className="font-sans text-xs sm:text-sm text-text-muted leading-relaxed mb-6">
                Whether you have an initial conceptual idea, 2D component drawings, or full 3D CAD models, our engineering team can review your tooling parameters promptly.
              </p>

              {/* Direct Quick Action Buttons */}
              <div className="space-y-3 font-mono text-xs">
                {/* Direct WhatsApp to Anurag */}
                <a
                  href={`https://wa.me/${companyInfo.whatsappNumber}?text=${encodeURIComponent('Hello Anurag, I would like to request an engineering quote from RJI ENGG. WORKS.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-surface-subtle border border-border-subtle hover:border-[#22C55E] flex items-center justify-between text-text-primary transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <MessageSquare className="w-4 h-4 text-[#22C55E]" />
                    <span>WhatsApp (Anurag): {companyInfo.formattedPhone}</span>
                  </div>
                  <span className="text-[#22C55E] group-hover:translate-x-1 transition-transform">&rarr;</span>
                </a>

                {/* Direct Call to Anil Kumar (Prop.) */}
                <a
                  href="tel:9818970039"
                  className="p-3 bg-surface-subtle border border-border-subtle hover:border-brand-red flex items-center justify-between text-text-primary transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-brand-red" />
                    <span>Call Anil Kumar (Prop.): +91 98189 70039</span>
                  </div>
                  <span className="text-brand-red group-hover:translate-x-1 transition-transform">&rarr;</span>
                </a>

                {/* Direct Call to Prashant (CEO) */}
                <a
                  href="tel:8512022050"
                  className="p-3 bg-surface-subtle border border-border-subtle hover:border-brand-red flex items-center justify-between text-text-primary transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-brand-red" />
                    <span>Call Prashant (CEO): +91 85120 22050</span>
                  </div>
                  <span className="text-brand-red group-hover:translate-x-1 transition-transform">&rarr;</span>
                </a>

                {/* Direct Email */}
                <a
                  href={`mailto:${companyInfo.email}?subject=Tooling%20Enquiry%20-%20RJI%20ENGG%20WORKS`}
                  className="p-3 bg-surface-subtle border border-border-subtle hover:border-brand-red flex items-center justify-between text-text-primary transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-text-muted" />
                    <span>Email: {companyInfo.email}</span>
                  </div>
                  <span className="text-text-muted group-hover:translate-x-1 transition-transform">&rarr;</span>
                </a>
              </div>

              {/* Verified Badge */}
              <div className="mt-6 pt-4 border-t border-border-subtle flex items-center gap-2 text-text-dim font-mono text-[10px]">
                <ShieldCheck className="w-3.5 h-3.5 text-brand-red" />
                <span>CONFIDENTIALITY ASSURED &bull; MSME UDYAM REG. &bull; GSTIN: {companyInfo.gstin}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Functional WhatsApp Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-surface border border-border-active p-6 sm:p-8 crosshair-corner shadow-2xl">
              
              <div className="flex justify-between items-center border-b border-border-subtle pb-3 mb-6 font-mono text-xs">
                <span className="text-brand-red font-semibold uppercase">RFQ FORM // DISPATCH TO WHATSAPP</span>
                <span className="text-text-dim text-[10px]">TEL: +91 9821191970</span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block font-mono text-xs uppercase text-text-muted mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full bg-surface-subtle border border-border-subtle p-3 text-sm text-text-primary placeholder-text-dim focus:border-brand-red focus:outline-none font-mono"
                    />
                  </div>

                  {/* Company */}
                  <div>
                    <label className="block font-mono text-xs uppercase text-text-muted mb-1.5">
                      Company / Organization *
                    </label>
                    <input
                      type="text"
                      name="company"
                      required
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="e.g. Precision Components Ltd."
                      className="w-full bg-surface-subtle border border-border-subtle p-3 text-sm text-text-primary placeholder-text-dim focus:border-brand-red focus:outline-none font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone */}
                  <div>
                    <label className="block font-mono text-xs uppercase text-text-muted mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full bg-surface-subtle border border-border-subtle p-3 text-sm text-text-primary placeholder-text-dim focus:border-brand-red focus:outline-none font-mono"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block font-mono text-xs uppercase text-text-muted mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. contact@company.com"
                      className="w-full bg-surface-subtle border border-border-subtle p-3 text-sm text-text-primary placeholder-text-dim focus:border-brand-red focus:outline-none font-mono"
                    />
                  </div>
                </div>

                {/* Requirement Type Dropdown */}
                <div>
                  <label className="block font-mono text-xs uppercase text-text-muted mb-1.5">
                    Requirement Type *
                  </label>
                  <select
                    name="requirementType"
                    value={formData.requirementType}
                    onChange={handleChange}
                    className="w-full bg-surface-subtle border border-border-subtle p-3 text-sm text-text-primary focus:border-brand-red focus:outline-none font-mono"
                  >
                    {requirementOptions.map((opt, idx) => (
                      <option key={idx} value={opt} className="bg-surface text-text-primary">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Project / Product Name */}
                  <div>
                    <label className="block font-mono text-xs uppercase text-text-muted mb-1.5">
                      Project / Product Name
                    </label>
                    <input
                      type="text"
                      name="project"
                      value={formData.project}
                      onChange={handleChange}
                      placeholder="e.g. Terminal Enclosure Mould"
                      className="w-full bg-surface-subtle border border-border-subtle p-3 text-sm text-text-primary placeholder-text-dim focus:border-brand-red focus:outline-none font-mono"
                    />
                  </div>

                  {/* Quantity / Volume */}
                  <div>
                    <label className="block font-mono text-xs uppercase text-text-muted mb-1.5">
                      Target Quantity / Batch Size
                    </label>
                    <input
                      type="text"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                      placeholder="e.g. 1 Tool / 10,000 parts"
                      className="w-full bg-surface-subtle border border-border-subtle p-3 text-sm text-text-primary placeholder-text-dim focus:border-brand-red focus:outline-none font-mono"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block font-mono text-xs uppercase text-text-muted mb-1.5">
                    Requirement Details / Technical Specifications
                  </label>
                  <textarea
                    rows={4}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Provide details on materials, dimensions, tool steel preferences, tolerances, or specific timelines..."
                    className="w-full bg-surface-subtle border border-border-subtle p-3 text-sm text-text-primary placeholder-text-dim focus:border-brand-red focus:outline-none font-mono resize-none"
                  />
                </div>

                {/* File Attachment Placeholder Note */}
                <div className="p-3 bg-surface-subtle border border-border-subtle flex items-center justify-between text-xs font-mono text-text-dim">
                  <div className="flex items-center gap-2">
                    <Paperclip className="w-3.5 h-3.5 text-brand-red" />
                    <span>Have 2D / 3D CAD files?</span>
                  </div>
                  <span className="text-text-muted">
                    Attach directly in WhatsApp after clicking submit
                  </span>
                </div>

                {/* Submit Action */}
                <button
                  type="submit"
                  className="w-full py-4 bg-brand-red hover:bg-brand-red-bright text-white font-mono text-xs sm:text-sm font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-all chamfer-cut shadow-xl shadow-brand-red/20"
                >
                  <MessageSquare className="w-4 h-4 text-white" />
                  <span>Send Enquiry on WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {submitted && (
                  <div className="p-3 bg-surface-subtle border border-green-700/50 text-green-400 font-mono text-xs flex items-center gap-2 animate-fadeIn">
                    <CheckCircle2 className="w-4 h-4 text-green-400" />
                    <span>WhatsApp dispatch window triggered. Check your WhatsApp app or browser tab!</span>
                  </div>
                )}
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
