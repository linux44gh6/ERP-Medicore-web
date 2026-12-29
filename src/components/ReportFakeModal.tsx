"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertOctagon, CheckCircle2, X } from "lucide-react";
import type { CounterfeitReport, Lang } from "@/types/verify";

interface ReportFakeModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  initialCode?: string;
  initialMedicineName?: string;
  onSubmitted: (report: CounterfeitReport) => void;
}

export function ReportFakeModal({
  open,
  onClose,
  lang,
  initialCode = "",
  initialMedicineName = "",
  onSubmitted,
}: ReportFakeModalProps) {
  const [code, setCode] = useState(initialCode);
  const [medicineName, setMedicineName] = useState(initialMedicineName);
  const [pharmacyName, setPharmacyName] = useState("");
  const [location, setLocation] = useState("");
  const [reporterPhone, setReporterPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setCode(initialCode);
      setMedicineName(initialMedicineName);
      setSubmittedRef(null);
    }
  }, [open, initialCode, initialMedicineName]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refId = `RPT-${Math.floor(100000 + Math.random() * 900000)}`;
    const report: CounterfeitReport = {
      id: refId,
      code: code.trim() || "UNKNOWN",
      medicineName: medicineName.trim() || "Unidentified Medicine",
      pharmacyName: pharmacyName.trim(),
      location: location.trim(),
      reporterPhone: reporterPhone.trim(),
      notes: notes.trim(),
      submittedAt: new Date().toISOString(),
    };
    onSubmitted(report);
    setSubmittedRef(refId);
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0E2038]/60 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 bg-rose-50/70 px-6 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-600 text-white">
                  <AlertOctagon className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#142D4E]">
                    {lang === "bn"
                      ? "সন্দেহজনক / নকল ওষুধ রিপোর্ট করুন"
                      : "Report Suspicious / Counterfeit Medicine"}
                  </h3>
                  <p className="text-[11px] text-rose-700">
                    {lang === "bn"
                      ? "মেডকোর কোয়ালিটি ও নিরাপত্তা টিমে তাৎক্ষণিক অ্যালার্ট যাবে"
                      : "Alerts MedCore Quality & Pharmacovigilance Desk"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-white hover:text-slate-800"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submittedRef ? (
              <div className="p-8 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E6F7F4] text-[#0F9D8A]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h4 className="text-base font-bold text-[#142D4E]">
                  {lang === "bn" ? "রিপোর্ট সফলভাবে জমা হয়েছে" : "Report Submitted Successfully"}
                </h4>
                <p className="mt-1.5 text-xs text-slate-600">
                  {lang === "bn"
                    ? "আপনার রেফারেন্স নম্বর সংরক্ষণ করুন। আমাদের টিম ব্যাচটি তদন্ত করবে।"
                    : "Save your tracking reference. Our pharmacovigilance desk will review this batch."}
                </p>
                <div className="mx-auto mt-4 inline-block rounded-xl bg-[#EAF0F7] px-4 py-2 font-mono text-sm font-extrabold text-[#142D4E]">
                  {submittedRef}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-6 w-full rounded-xl bg-[#0F9D8A] py-2.5 text-xs font-bold text-white hover:bg-[#0B7D6E]"
                >
                  {lang === "bn" ? "ঠিক আছে" : "Done"}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 p-6">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      {lang === "bn" ? "বারকোড / ব্যাচ কোড *" : "Barcode / Batch Code *"}
                    </label>
                    <input
                      required
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 font-mono text-xs focus:border-[#0F9D8A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      {lang === "bn" ? "ওষুধের নাম" : "Medicine Name"}
                    </label>
                    <input
                      value={medicineName}
                      onChange={(e) => setMedicineName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-[#0F9D8A] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      {lang === "bn" ? "ফার্মেসির নাম *" : "Pharmacy / Store Name *"}
                    </label>
                    <input
                      required
                      value={pharmacyName}
                      onChange={(e) => setPharmacyName(e.target.value)}
                      placeholder={lang === "bn" ? "যেমন: সিটি ফার্মেসি" : "e.g. City Care Pharmacy"}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-[#0F9D8A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-slate-700">
                      {lang === "bn" ? "এলাকা / শহর *" : "Area / City *"}
                    </label>
                    <input
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder={lang === "bn" ? "যেমন: ধানমন্ডি, ঢাকা" : "e.g. Boston, MA"}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-[#0F9D8A] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {lang === "bn" ? "যোগাযোগের ফোন (ঐচ্ছিক)" : "Contact Phone (Optional)"}
                  </label>
                  <input
                    value={reporterPhone}
                    onChange={(e) => setReporterPhone(e.target.value)}
                    placeholder="+880 1XXX-XXXXXX / +1 (555)..."
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-[#0F9D8A] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {lang === "bn" ? "কী সমস্যা লক্ষ্য করেছেন?" : "What issue did you notice?"}
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      lang === "bn"
                        ? "যেমন: সিল খোলা ছিল, প্রিন্টিং ঝাপসা, বা QR স্ক্যানে নকল দেখিয়েছে..."
                        : "e.g. Broken seal, blurry batch print, or failed QR scan..."
                    }
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-[#0F9D8A] focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-2 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    {lang === "bn" ? "বাতিল" : "Cancel"}
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-rose-600 px-5 py-2 text-xs font-bold text-white hover:bg-rose-700"
                  >
                    {lang === "bn" ? "রিপোর্ট জমা দিন" : "Submit Alert"}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
