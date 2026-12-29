"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  Activity,
  BarChart3,
  CheckCircle2,
  ShieldAlert,
  TrendingUp,
} from "lucide-react";
import { COPY } from "@/data/i18n";
import {
  CATEGORY_VERIFICATION_DATA,
  ERP_DEPARTMENT_DATA,
  ERP_REVENUE_DATA,
  STATUS_PIE_DATA,
  VERIFICATION_TREND_DATA,
} from "@/data/medicines";
import { cn, formatCurrency } from "@/lib/utils";
import type { Lang } from "@/types/verify";

export function AnalyticsHub({ lang }: { lang: Lang }) {
  const t = COPY[lang].analytics;
  const [viewMode, setViewMode] = useState<"safety" | "erp">("safety");

  return (
    <section id="analytics" className="border-y border-slate-200/70 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF0F7] px-3.5 py-1 text-xs font-semibold text-[#142D4E]">
              <BarChart3 className="h-3.5 w-3.5 text-[#0F9D8A]" />
              {t.kicker}
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#142D4E] sm:text-3xl">
              {t.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600">{t.subtitle}</p>
          </div>

          <div className="inline-flex rounded-2xl border border-slate-200 bg-slate-50 p-1">
            <button
              type="button"
              onClick={() => setViewMode("safety")}
              className={cn(
                "relative rounded-xl px-4 py-2 text-xs font-bold transition-colors",
                viewMode === "safety" ? "text-white" : "text-slate-600 hover:text-[#142D4E]"
              )}
            >
              {viewMode === "safety" && (
                <motion.span
                  layoutId="analyticsModePill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-[#0F9D8A] shadow-sm"
                />
              )}
              <span className="relative z-10">{t.modeSafety}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("erp")}
              className={cn(
                "relative rounded-xl px-4 py-2 text-xs font-bold transition-colors",
                viewMode === "erp" ? "text-white" : "text-slate-600 hover:text-[#142D4E]"
              )}
            >
              {viewMode === "erp" && (
                <motion.span
                  layoutId="analyticsModePill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-[#142D4E] shadow-sm"
                />
              )}
              <span className="relative z-10">{t.modeErp}</span>
            </button>
          </div>
        </div>

        {/* Summary Metric Strip */}
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {(viewMode === "safety"
            ? [
                {
                  label: lang === "bn" ? "মোট যাচাইকৃত প্যাক (৬ মাস)" : "Verified Packs (H2)",
                  value: "154,900",
                  trend: "+22.4%",
                  icon: CheckCircle2,
                  color: "text-[#0F9D8A] bg-[#E6F7F4]",
                },
                {
                  label: lang === "bn" ? "নকল ওষুধ ব্লক" : "Counterfeits Blocked",
                  value: "845",
                  trend: "-18.9% YoY",
                  icon: ShieldAlert,
                  color: "text-rose-600 bg-rose-50",
                },
                {
                  label: lang === "bn" ? "আসল ওষুধের হার" : "Authenticity Rate",
                  value: "94.8%",
                  trend: "+1.4%",
                  icon: TrendingUp,
                  color: "text-[#142D4E] bg-[#EAF0F7]",
                },
                {
                  label: lang === "bn" ? "গড় যাচাই গতি" : "Avg. Scan Latency",
                  value: "0.42s",
                  trend: "99.98% uptime",
                  icon: Activity,
                  color: "text-emerald-700 bg-emerald-50",
                },
              ]
            : [
                {
                  label: "Total ERP Revenue (H2)",
                  value: "$4.67M",
                  trend: "+14.6%",
                  icon: TrendingUp,
                  color: "text-[#0F9D8A] bg-[#E6F7F4]",
                },
                {
                  label: "Active Patients (Dept.)",
                  value: "1,959",
                  trend: "6 Departments",
                  icon: Activity,
                  color: "text-[#142D4E] bg-[#EAF0F7]",
                },
                {
                  label: "Diagnostic Orders",
                  value: "1,018k",
                  trend: "+19.2%",
                  icon: CheckCircle2,
                  color: "text-sky-700 bg-sky-50",
                },
                {
                  label: "Pharmacy Dispensing",
                  value: "$693k",
                  trend: "Live POS Sync",
                  icon: BarChart3,
                  color: "text-amber-700 bg-amber-50",
                },
              ]
          ).map((kpi) => (
            <div
              key={kpi.label}
              className="card-micro rounded-2xl border border-slate-200/80 bg-[#F6F8FB] p-4 hover:border-[#0F9D8A]/35 sm:p-5"
            >
              <div className="flex items-center justify-between">
                <div className={cn("flex h-9 w-9 items-center justify-center rounded-xl", kpi.color)}>
                  <kpi.icon className="h-4 w-4" />
                </div>
                <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-slate-600 shadow-2xs">
                  {kpi.trend}
                </span>
              </div>
              <p className="mt-3 text-xl font-extrabold text-[#142D4E] sm:text-2xl">{kpi.value}</p>
              <p className="mt-0.5 text-xs text-slate-500">{kpi.label}</p>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <motion.div
          key={viewMode}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3"
        >
          {viewMode === "safety" ? (
            <>
              <div className="rounded-3xl border border-slate-200/80 bg-[#F6F8FB]/70 p-5 xl:col-span-2">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-[#142D4E]">
                      {lang === "bn"
                        ? "মাসিক ওষুধ যাচাই ও নকল শনাক্তকরণ প্রবণতা"
                        : "Monthly Authentic Scans vs Flagged Counterfeits"}
                    </h3>
                    <p className="text-xs text-slate-500">Jul – Dec 2026 live network telemetry</p>
                  </div>
                </div>
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={VERIFICATION_TREND_DATA}>
                      <defs>
                        <linearGradient id="authGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#0F9D8A" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#0F9D8A" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.25} />
                          <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                      <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: 12, borderColor: "#E2E8F0", fontSize: 12 }} />
                      <Area
                        type="monotone"
                        dataKey="authentic"
                        name="Authentic Scans"
                        stroke="#0F9D8A"
                        strokeWidth={2.5}
                        fill="url(#authGrad)"
                      />
                      <Area
                        type="monotone"
                        dataKey="nearExpiry"
                        name="Near Expiry"
                        stroke="#F59E0B"
                        strokeWidth={2}
                        fill="url(#expGrad)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200/80 bg-[#F6F8FB]/70 p-5">
                <h3 className="text-sm font-bold text-[#142D4E]">
                  {lang === "bn" ? "যাচাইয়ের ফলাফল অনুপাত" : "Verification Outcome Share"}
                </h3>
                <p className="text-xs text-slate-500">Public scan classification breakdown</p>
                <div className="mt-2 h-52 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={STATUS_PIE_DATA}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={52}
                        outerRadius={78}
                        paddingAngle={3}
                      >
                        {STATUS_PIE_DATA.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(val: number) => `${val}%`} contentStyle={{ borderRadius: 10, fontSize: 12 }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-2 space-y-2">
                  {STATUS_PIE_DATA.map((s) => (
                    <div key={s.name} className="flex items-center justify-between text-xs">
                      <span className="flex items-center gap-2 text-slate-600">
                        <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: s.color }} />
                        {s.name}
                      </span>
                      <span className="font-bold text-[#142D4E]">{s.value}%</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200/80 bg-[#F6F8FB]/70 p-5 xl:col-span-3">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-[#142D4E]">
                      {lang === "bn"
                        ? "ক্যাটাগরি অনুযায়ী স্ক্যান ও ঝুঁকিপূর্ণ ব্যাচ"
                        : "Scans by Medicine Category & Flagged Packs"}
                    </h3>
                    <p className="text-xs text-slate-500">
                      Antibiotics and Injectables show the highest public verification demand
                    </p>
                  </div>
                </div>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={CATEGORY_VERIFICATION_DATA}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                      <XAxis dataKey="category" tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: 12, borderColor: "#E2E8F0", fontSize: 12 }} />
                      <Bar dataKey="scans" name="Total Scans" fill="#142D4E" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="flagged" name="Flagged Issues" fill="#0F9D8A" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="rounded-3xl border border-slate-200/80 bg-[#F6F8FB]/70 p-5 xl:col-span-2">
                <h3 className="text-sm font-bold text-[#142D4E]">
                  MedCore ERP Revenue by Service Line
                </h3>
                <p className="text-xs text-slate-500">
                  Synced from ERP-Medical-frontend (OPD, IPD, Diagnostics, Pharmacy)
                </p>
                <div className="mt-4 h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={ERP_REVENUE_DATA}>
                      <defs>
                        <linearGradient id="erpIpd" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#142D4E" stopOpacity={0.22} />
                          <stop offset="95%" stopColor="#142D4E" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="erpDiag" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#0F9D8A" stopOpacity={0.28} />
                          <stop offset="95%" stopColor="#0F9D8A" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                      <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#64748B" }} axisLine={false} tickLine={false} />
                      <YAxis
                        tick={{ fontSize: 11, fill: "#64748B" }}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(v) => `$${v / 1000}k`}
                      />
                      <Tooltip
                        formatter={(val: number) => formatCurrency(val)}
                        contentStyle={{ borderRadius: 12, borderColor: "#E2E8F0", fontSize: 12 }}
                      />
                      <Area type="monotone" dataKey="ipd" name="IPD Care" stroke="#142D4E" strokeWidth={2.2} fill="url(#erpIpd)" />
                      <Area type="monotone" dataKey="diagnostics" name="Diagnostics" stroke="#0F9D8A" strokeWidth={2.2} fill="url(#erpDiag)" />
                      <Area type="monotone" dataKey="opd" name="OPD" stroke="#3B82F6" strokeWidth={1.8} fill="none" />
                      <Area type="monotone" dataKey="pharmacy" name="Pharmacy" stroke="#F59E0B" strokeWidth={1.8} fill="none" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-3xl border border-slate-200/80 bg-[#F6F8FB]/70 p-5">
                <h3 className="text-sm font-bold text-[#142D4E]">Department Patient Share</h3>
                <p className="text-xs text-slate-500">Live hospital load across 6 wings</p>
                <div className="mt-2 h-52 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={ERP_DEPARTMENT_DATA}
                        dataKey="patients"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={78}
                        paddingAngle={3}
                      >
                        {ERP_DEPARTMENT_DATA.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ borderRadius: 10, fontSize: 12 }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {ERP_DEPARTMENT_DATA.map((d) => (
                    <div key={d.name} className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5 text-xs">
                      <span className="flex items-center gap-1.5 truncate text-slate-600">
                        <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: d.color }} />
                        {d.name}
                      </span>
                      <span className="font-bold text-[#142D4E]">{d.patients}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}
