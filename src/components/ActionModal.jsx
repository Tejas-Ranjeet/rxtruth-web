import React, { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { MedSyncSwirl } from './MedSyncIcons';

export default function ActionModal({ title, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  if (!title) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[430px] rounded-[24px] bg-white p-7 shadow-2xl border border-[#E5ECF6] relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 w-8 h-8 rounded-full bg-[#F1F5FF] text-[#64748B] hover:text-[#121D4D] flex items-center justify-center cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 text-[#121D4D]">
          <MedSyncSwirl className="w-6 h-6 text-[#7CAEFF]" />
          <span className="text-[16px] font-semibold">RxTruth</span>
        </div>

        <h3 className="mt-4 text-[22px] font-medium text-[#121D4D]">{title}</h3>

        {submitted ? (
          <div className="mt-5 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] p-4 text-[#065F46] flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#10B981]" />
            <div className="text-[13px] leading-[1.5]">
              Thanks{name ? `, ${name}` : ''}! Your request for <strong>{title}</strong> has been received. We&apos;ll reach out at <strong>{email}</strong> shortly.
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
            <p className="text-[13px] text-[#64748B]">
              Enter your details below to explore RxTruth&apos;s open agentic prescription analysis.
            </p>
            <div>
              <label className="block text-[11.5px] font-medium text-[#475569] mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jessica Hicks"
                className="w-full rounded-xl border border-[#DCE5F5] px-3.5 py-2.5 text-[13px] text-[#121D4D] focus:outline-none focus:border-[#7CAEFF]"
              />
            </div>
            <div>
              <label className="block text-[11.5px] font-medium text-[#475569] mb-1">
                Work or Personal Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#DCE5F5] px-3.5 py-2.5 text-[13px] text-[#121D4D] focus:outline-none focus:border-[#7CAEFF]"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full medsync-btn-gradient text-white py-2.5 text-[13.5px] font-medium shadow-md cursor-pointer"
            >
              Continue
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
