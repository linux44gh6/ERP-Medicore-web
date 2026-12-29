"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Building2,
  CheckCircle2,
  Eye,
  Flag,
  Globe,
  MapPin,
  PackageCheck,
  Phone,
  QrCode,
  ScanLine,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { AnalyticsHub } from "@/components/AnalyticsHub";
import { MedicalMoleculeCanvas } from "@/components/MedicalMoleculeCanvas";
import { MedicineScanner } from "@/components/MedicineScanner";
import { ReportFakeModal } from "@/components/ReportFakeModal";
import { SupplyChainSection } from "@/components/SupplyChainSection";
import { COPY } from "@/data/i18n";
import { MEDCORE_BRANCHES } from "@/data/medicines";
import { cn, formatNumber } from "@/lib/utils";
import type { CounterfeitReport, Lang } from "@/types/verify";

const SAFETY_TIPS = [
  {
    icon: ShieldCheck,
    title: "Check Hologram & Seal",
    titleBn: "হলোগ্রাম ও সিল পরীক্ষা করুন",
    desc: "Genuine packs feature intact tamper-evident seals and sharp reflective holograms without peeling edges.",
    descBn: "আসল প্যাকেটে অক্ষত সিল এবং উজ্জ্বল হলোগ্রাম থাকে; কোনো কাটা বা আলগা ভাব থাকলে সতর্ক হোন।",
  },
  {
    icon: Eye,
    title: "Inspect Print & Spelling",
    titleBn: "প্রিন্ট ও বানান মিলিয়ে দেখুন",
    desc: "Watch for blurry logos, faded batch numbers, misaligned expiry dates, or spelling mistakes in generic names.",
    descBn: "ঝাপসা লোগো, অস্পষ্ট ব্যাচ নম্বর, মেয়াদের তারিকে ওভাররাইটিং বা ওষুধের বানানে ভুল থাকলে যাচাই করুন।",
  },
  {
    icon: PackageCheck,
    title: "Compare Pill Appearance",
    titleBn: "ওষুধের রঙ ও গন্ধ দেখুন",
    desc: "If tablets look discolored, crumbly, unusually sized, or smell strange compared to prior packs, pause usage.",
    descBn: "আগের প্যাকের তুলনায় ট্যাবলেটের রঙ, আকার বা গন্ধে অস্বাভাবিকতা দেখলে সেবন বন্ধ রাখুন।",
  },
  {
    icon: ShieldAlert,
    title: "Scan Every New Batch",
    titleBn: "প্রতিটি নতুন ব্যাচ স্ক্যান করুন",
    desc: "Always run a quick QR or barcode check here before consuming antibiotics, cardiac drugs, or injectables.",
    descBn: "অ্যান্টিবায়োটিক, হার্টের ওষুধ বা ইনজেকশন ব্যবহারের আগে অবশ্যই এখানে QR বা বারকোড স্ক্যান করুন।",
  },
];

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("en");
  const [reportOpen, setReportOpen] = useState(false);
  const [reportCode, setReportCode] = useState("");
  const [reportMedicine, setReportMedicine] = useState("");
  const [reports, setReports] = useState<CounterfeitReport[]>([]);

  const t = COPY[lang];

  const handleOpenReport = (code = "", medicineName = "") => {
    setReportCode(code);
    setReportMedicine(medicineName);
    setReportOpen(true);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#F6F8FB] text-slate-900">
      {/* Sticky Navbar */}
      <header className="no-print sticky top-0 z-40 border-b border-slate-200/75 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0F9D8A] to-[#0B7D6E] text-white shadow-sm">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-extrabold tracking-tight text-[#142D4E]">
                MedCore <span className="text-[#0F9D8A]">Verify</span>
              </p>
              <p className="text-[10px] font-medium text-slate-500">{t.brandSub}</p>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-xs font-semibold text-slate-600 lg:flex">
            <button onClick={() => scrollTo("scanner")} className="nav-link-micro hover:text-[#0F9D8A]">
              {t.nav.verify}
            </button>
            <button onClick={() => scrollTo("analytics")} className="nav-link-micro hover:text-[#0F9D8A]">
              {t.nav.analytics}
            </button>
            <button onClick={() => scrollTo("supply-chain")} className="nav-link-micro hover:text-[#0F9D8A]">
              {t.nav.supplyChain}
            </button>
            <button onClick={() => scrollTo("branches")} className="nav-link-micro hover:text-[#0F9D8A]">
              {t.nav.branches}
            </button>
            <button onClick={() => scrollTo("guide")} className="nav-link-micro hover:text-[#0F9D8A]">
              {t.nav.guide}
            </button>
          </nav>

          <div className="flex items-center gap-2">
            {/* Language Toggle */}
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === "en" ? "bn" : "en"))}
              className="btn-micro group inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-bold text-[#142D4E] hover:border-[#0F9D8A]/50 hover:bg-[#E6F7F4]"
              title="Switch language"
            >
              <Globe className="h-3.5 w-3.5 text-[#0F9D8A] transition-transform duration-300 group-hover:rotate-12" />
              {lang === "en" ? "বাংলা" : "EN"}
            </button>

            <button
              type="button"
              onClick={() => handleOpenReport()}
              className="btn-micro group hidden items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100 sm:inline-flex"
            >
              <Flag className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-rotate-12" />
              {t.nav.reportFake}
            </button>

            <button
              type="button"
              onClick={() => scrollTo("scanner")}
              className="btn-micro btn-shimmer group inline-flex items-center gap-1.5 rounded-xl bg-[#0F9D8A] px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#0B7D6E] hover:shadow-md hover:shadow-[#0F9D8A]/25"
            >
              <QrCode className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110" />
              <span className="hidden sm:inline">{t.nav.launchScanner}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section with 3D WebGL Molecule */}
      <section id="top" className="medical-hero-gradient medical-grid-bg relative overflow-hidden border-b border-slate-200/60">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-4 pt-5 pb-10 sm:px-6 sm:pt-7 sm:pb-12 lg:grid-cols-12 lg:pt-6 lg:pb-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0F9D8A]/25 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#0B7D6E] shadow-2xs">
              <span className="live-pulse-dot" />
              {t.hero.badge}
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-[#142D4E] sm:text-5xl">
              {t.hero.titleTop}
              <span className="block bg-gradient-to-r from-[#0F9D8A] via-[#0B7D6E] to-[#142D4E] bg-clip-text text-transparent">
                {t.hero.titleAccent}
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {t.hero.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollTo("scanner")}
                className="btn-micro btn-shimmer group inline-flex items-center gap-2 rounded-2xl bg-[#0F9D8A] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#0F9D8A]/25 hover:bg-[#0B7D6E] hover:shadow-xl hover:shadow-[#0F9D8A]/30"
              >
                <ScanLine className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
                {t.hero.ctaScan}
              </button>
              <button
                type="button"
                onClick={() => scrollTo("analytics")}
                className="btn-micro group inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-bold text-[#142D4E] shadow-2xs hover:border-[#142D4E]/30 hover:bg-slate-50"
              >
                {t.hero.ctaExplore}
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>

            {/* Trust Stats */}
            <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { value: "154.9K", label: t.hero.statScans },
                { value: formatNumber(845 + reports.length), label: t.hero.statBlocked },
                { value: "4", label: t.hero.statBranches },
                { value: "0.42s", label: t.hero.statSpeed },
              ].map((st) => (
                <div
                  key={st.label}
                  className="card-micro rounded-2xl border border-slate-200/80 bg-white/85 px-3.5 py-3 backdrop-blur-xs hover:border-[#0F9D8A]/35"
                >
                  <p className="text-lg font-extrabold text-[#142D4E]">{st.value}</p>
                  <p className="text-[11px] font-medium text-slate-500">{st.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 3D WebGL Verification Core */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55 }}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto max-w-lg">
              <MedicalMoleculeCanvas />

              {/* Floating Live Verification Status Badges */}
              <div className="animate-gentle-float pointer-events-none absolute left-2 top-6 rounded-2xl border border-[#0F9D8A]/25 bg-white/92 px-3.5 py-2.5 shadow-lg shadow-slate-900/5 backdrop-blur-sm sm:left-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E6F7F4] text-[#0F9D8A]">
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Authenticity Rate
                    </p>
                    <p className="text-xs font-extrabold text-[#142D4E]">94.8% Verified</p>
                  </div>
                </div>
              </div>

              <div className="animate-gentle-float-delayed pointer-events-none absolute bottom-6 right-2 rounded-2xl border border-slate-200 bg-white/92 px-3.5 py-2.5 shadow-lg shadow-slate-900/5 backdrop-blur-sm sm:right-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EAF0F7] text-[#142D4E]">
                    <Sparkles className="h-4 w-4 text-[#0F9D8A]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      3D Traceability Engine
                    </p>
                    <p className="text-xs font-extrabold text-[#142D4E]">ERP Live Sync</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Public Medicine Scanner */}
      <MedicineScanner lang={lang} onReportSuspicious={handleOpenReport} />

      {/* Interactive Healthcare & Anti-Counterfeit Visualizations */}
      <AnalyticsHub lang={lang} />

      {/* End-to-End Supply Chain */}
      <SupplyChainSection lang={lang} />

      {/* Connected MedCore Branches */}
      <section id="branches" className="border-t border-slate-200/70 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF0F7] px-3.5 py-1 text-xs font-semibold text-[#142D4E]">
              <Building2 className="h-3.5 w-3.5 text-[#0F9D8A]" />
              {t.branches.kicker}
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#142D4E] sm:text-3xl">
              {t.branches.title}
            </h2>
            <p className="mt-2.5 text-sm text-slate-600">{t.branches.subtitle}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MEDCORE_BRANCHES.map((branch, idx) => (
              <motion.div
                key={branch.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.06 }}
                className="card-micro flex flex-col rounded-3xl border border-slate-200/80 bg-[#F6F8FB]/70 p-5 hover:border-[#0F9D8A]/45 hover:bg-white"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-lg bg-[#142D4E] px-2.5 py-1 font-mono text-[10px] font-bold text-white">
                    {branch.code}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F7F4] px-2.5 py-0.5 text-[10px] font-bold text-[#0B7D6E]">
                    <span className="live-pulse-dot scale-75" />
                    {branch.status}
                  </span>
                </div>

                <h3 className="mt-4 text-sm font-bold text-[#142D4E]">{branch.name}</h3>
                <p className="mt-1 flex items-start gap-1.5 text-xs text-slate-500">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F9D8A]" />
                  <span>
                    {branch.address}, {branch.city}
                  </span>
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-200/70 pt-3 text-xs">
                  <div>
                    <p className="text-[10px] text-slate-400">Verified / Mo</p>
                    <p className="font-extrabold text-[#0F9D8A]">
                      {formatNumber(branch.monthlyVerifiedPacks)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400">Doctors / Patients</p>
                    <p className="flex items-center gap-1 font-bold text-[#142D4E]">
                      <Users className="h-3 w-3 text-slate-400" />
                      {branch.activeDoctors} / {branch.dailyPatients}
                    </p>
                  </div>
                </div>

                <p className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-slate-600">
                  <Phone className="h-3 w-3 text-[#0F9D8A]" />
                  {branch.phone}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Public Safety Guide */}
      <section id="guide" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F7F4] px-3.5 py-1 text-xs font-semibold text-[#0B7D6E]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {t.guide.kicker}
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#142D4E] sm:text-3xl">
              {t.guide.title}
            </h2>
            <p className="mt-2.5 text-sm text-slate-600">{t.guide.subtitle}</p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SAFETY_TIPS.map((tip, idx) => {
              const Icon = tip.icon;
              return (
                <motion.div
                  key={tip.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.3, delay: idx * 0.06 }}
                  className="card-micro group rounded-3xl border border-slate-200/80 bg-white p-5 shadow-2xs hover:border-[#0F9D8A]/35"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E6F7F4] text-[#0F9D8A] transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-sm font-bold text-[#142D4E]">
                    {lang === "bn" ? tip.titleBn : tip.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {lang === "bn" ? tip.descBn : tip.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reports Submitted Banner (if user submitted any in session) */}
      {reports.length > 0 && (
        <div className="no-print mx-auto mb-12 max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#0F9D8A]/30 bg-[#E6F7F4] px-5 py-3.5 text-xs text-[#0B7D6E]">
            <p className="font-semibold">
              {lang === "bn"
                ? `আপনার এই সেশনে ${reports.length}টি সন্দেহজনক ওষুধের রিপোর্ট জমা হয়েছে (সর্বশেষ: ${reports[0].id})।`
                : `You submitted ${reports.length} counterfeit alert report(s) in this session (Latest: ${reports[0].id}).`}
            </p>
            <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-bold text-[#0F9D8A]">
              Logged
            </span>
          </div>
        </div>
      )}

      {/* Deep Navy Footer */}
      <footer className="no-print border-t border-white/10 bg-[#142D4E] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-md">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F9D8A] text-white">
                  <Activity className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-base font-extrabold text-white">
                    MedCore <span className="text-teal-300">Verify</span>
                  </p>
                  <p className="text-[11px] font-semibold text-teal-300/90">by Bsellium</p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-300/90">
                {t.footer.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollTo("scanner")}
                className="btn-micro btn-shimmer rounded-xl bg-[#0F9D8A] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#0B7D6E]"
              >
                {t.nav.launchScanner}
              </button>
              <button
                type="button"
                onClick={() => handleOpenReport()}
                className="btn-micro rounded-xl border border-white/20 bg-white/8 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/15"
              >
                {t.nav.reportFake}
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 text-[11px] text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>{t.footer.disclaimer}</p>
            <p className="shrink-0">© 2026 MedCore Verify · by Bsellium</p>
          </div>
        </div>
      </footer>

      {/* Report Suspicious Medicine Modal */}
      <ReportFakeModal
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        lang={lang}
        initialCode={reportCode}
        initialMedicineName={reportMedicine}
        onSubmitted={(rpt) => setReports((prev) => [rpt, ...prev])}
      />
    </div>
  );
}
