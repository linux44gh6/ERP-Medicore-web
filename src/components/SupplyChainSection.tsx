"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  Factory,
  FlaskConical,
  QrCode,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { COPY } from "@/data/i18n";
import { cn } from "@/lib/utils";
import type { Lang } from "@/types/verify";

const STAGES = [
  {
    id: 1,
    icon: Factory,
    title: "Factory Serialization",
    titleBn: "কারখানায় সিরিয়ালাইজেশন",
    metric: "GS1 2D + Crypto Seal",
    desc: "Every medicine box receives a unique batch ID, expiry stamp, and cryptographic serial code right off the GMP line.",
    descBn: "প্রতিটি ওষুধের বক্সে উৎপাদনের সময়ই ইউনিক ব্যাচ আইডি, মেয়াদ এবং ক্রিপ্টোগ্রাফিক সিরিয়াল কোড যুক্ত করা হয়।",
  },
  {
    id: 2,
    icon: Truck,
    title: "Cold-Chain Telemetry",
    titleBn: "কোল্ড-চেইন মনিটরিং",
    metric: "2°C – 25°C IoT Logs",
    desc: "Transit sensors continuously verify temperature compliance and immediately flag breaches like the Ceftriaxone recall alert.",
    descBn: "পরিবহনের সময় তাপমাত্রা সেন্সর ক্রমাগত পরীক্ষা করে এবং কোনো ত্রুটি হলে সাথে সাথে অ্যালার্ট দেয়।",
  },
  {
    id: 3,
    icon: FlaskConical,
    title: "MedCore QC & ERP Sync",
    titleBn: "মেডকোর কিউসি ও ইআরপি সিঙ্ক",
    metric: "Zero Unverified Stock",
    desc: "Central Diagnostic Hub and pharmacy managers verify manifests inside MedCore ERP before adding packs to shelf inventory.",
    descBn: "মেডকোর ইআরপি-তে শেল্ফে তোলার আগে সেন্ট্রাল ল্যাব ও ফার্মাসিস্টরা প্রতিটি ব্যাচের মান যাচাই করেন।",
  },
  {
    id: 4,
    icon: QrCode,
    title: "Public Instant Scan",
    titleBn: "পাবলিক ইনস্ট্যান্ট স্ক্যান",
    metric: "< 0.5s Verification",
    desc: "Patients scan the pack directly on this web portal to confirm authenticity, check expiry warnings, or report suspected fakes.",
    descBn: "রোগী বা ক্রেতা সরাসরি এই ওয়েব পোর্টালে স্ক্যান করে আসল-নকল, মেয়াদ ও সমস্যা যাচাই করতে পারেন।",
  },
];

export function SupplyChainSection({ lang }: { lang: Lang }) {
  const t = COPY[lang].supply;
  const [activeId, setActiveId] = useState(1);

  return (
    <section id="supply-chain" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F7F4] px-3.5 py-1 text-xs font-semibold text-[#0B7D6E]">
            <ShieldCheck className="h-3.5 w-3.5" />
            {t.kicker}
          </span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#142D4E] sm:text-3xl">
            {t.title}
          </h2>
          <p className="mt-2.5 text-sm text-slate-600">{t.subtitle}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const active = activeId === stage.id;
            return (
              <motion.button
                key={stage.id}
                type="button"
                onClick={() => setActiveId(stage.id)}
                whileHover={{ y: -3 }}
                className={cn(
                  "group relative flex flex-col items-start rounded-3xl border p-5 text-left transition-all",
                  active
                    ? "border-[#0F9D8A] bg-white shadow-lg shadow-[#0F9D8A]/10"
                    : "border-slate-200/80 bg-white/80 hover:border-[#0F9D8A]/40"
                )}
              >
                <div className="flex w-full items-center justify-between">
                  <div
                    className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-2xl transition-colors",
                      active
                        ? "bg-[#0F9D8A] text-white"
                        : "bg-[#E6F7F4] text-[#0B7D6E] group-hover:bg-[#0F9D8A] group-hover:text-white"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs font-bold text-slate-300">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-4 text-sm font-bold text-[#142D4E]">
                  {lang === "bn" ? stage.titleBn : stage.title}
                </h3>
                <span className="mt-1 rounded-full bg-[#EAF0F7] px-2.5 py-0.5 text-[10px] font-bold text-[#142D4E]">
                  {stage.metric}
                </span>
                <p className="mt-3 text-xs leading-relaxed text-slate-600">
                  {lang === "bn" ? stage.descBn : stage.desc}
                </p>
                {active && (
                  <div className="mt-4 flex items-center gap-1.5 text-[11px] font-bold text-[#0F9D8A]">
                    <Building2 className="h-3.5 w-3.5" />
                    {lang === "bn" ? "সক্রিয় মডিউল" : "Active ERP Checkpoint"}
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
