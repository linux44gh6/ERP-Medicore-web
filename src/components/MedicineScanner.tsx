"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import jsQR from "jsqr";
import {
  AlertOctagon,
  AlertTriangle,
  Camera,
  CheckCircle2,
  Clock,
  Flag,
  ImageUp,
  Keyboard,
  MapPin,
  Printer,
  RotateCcw,
  ScanLine,
  ShieldAlert,
  ShieldCheck,
  Snowflake,
  Sparkles,
  ThermometerSnowflake,
  XCircle,
} from "lucide-react";
import { COPY } from "@/data/i18n";
import { DEMO_SCAN_CHIPS, lookupMedicineByCode } from "@/data/medicines";
import { cn, daysUntil } from "@/lib/utils";
import type { Lang, MedicineRecord } from "@/types/verify";

interface MedicineScannerProps {
  lang: Lang;
  onReportSuspicious: (code: string, medicineName?: string) => void;
}

type ScannerMode = "camera" | "upload" | "manual";

interface SessionScan {
  record: MedicineRecord;
  scannedAt: string;
}

export function MedicineScanner({ lang, onReportSuspicious }: MedicineScannerProps) {
  const t = COPY[lang].scanner;
  const [mode, setMode] = useState<ScannerMode>("manual");
  const [inputCode, setInputCode] = useState("8901234500112");
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<MedicineRecord | null>(() =>
    lookupMedicineByCode("8901234500112")
  );
  const [history, setHistory] = useState<SessionScan[]>([]);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const stopCamera = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  }, []);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  const runVerification = useCallback(
    (rawCode: string) => {
      const code = rawCode.trim();
      if (!code) return;
      stopCamera();
      setInputCode(code);
      setIsScanning(true);
      setUploadError(null);

      window.setTimeout(() => {
        const record = lookupMedicineByCode(code);
        setResult(record);
        setIsScanning(false);
        const nowStr = new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });
        setHistory((prev) => [{ record, scannedAt: nowStr }, ...prev].slice(0, 6));
      }, 650);
    },
    [stopCamera]
  );

  const scanVideoFrame = useCallback(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || video.readyState !== video.HAVE_ENOUGH_DATA) {
      rafRef.current = requestAnimationFrame(scanVideoFrame);
      return;
    }
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const decoded = jsQR(imageData.data, imageData.width, imageData.height, {
        inversionAttempts: "dontInvert",
      });
      if (decoded?.data) {
        runVerification(decoded.data);
        return;
      }
    }
    rafRef.current = requestAnimationFrame(scanVideoFrame);
  }, [runVerification]);

  const startCamera = async () => {
    setCameraError(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError(t.cameraDenied);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: "environment" } },
      });
      streamRef.current = stream;
      setCameraActive(true);
      window.setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
          rafRef.current = requestAnimationFrame(scanVideoFrame);
        }
      }, 80);
    } catch {
      setCameraError(t.cameraDenied);
    }
  };

  const handleModeChange = (next: ScannerMode) => {
    if (next !== "camera") stopCamera();
    setMode(next);
    setCameraError(null);
    setUploadError(null);
  };

  const handleImageUpload = (file: File | null) => {
    if (!file) return;
    setUploadError(null);
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const decoded = jsQR(imageData.data, imageData.width, imageData.height);
        if (decoded?.data) {
          runVerification(decoded.data);
        } else {
          setUploadError(
            lang === "bn"
              ? "ছবিতে কোনো স্পষ্ট QR কোড পাওয়া যায়নি। অনুগ্রহ করে পরিষ্কার ছবি দিন অথবা কোডটি হাতে লিখুন।"
              : "No clear QR code detected in this image. Try a sharper photo or enter the code manually."
          );
        }
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const statusMeta = result
    ? {
        authentic: {
          bg: "bg-[#E6F7F4]",
          border: "border-[#0F9D8A]/40",
          badgeBg: "bg-[#0F9D8A] text-white",
          text: "text-[#0B7D6E]",
          ringStroke: "#0F9D8A",
          icon: ShieldCheck,
          label: lang === "bn" ? "যাচাইকৃত আসল ওষুধ" : "Verified Authentic",
        },
        near_expiry: {
          bg: "bg-amber-50",
          border: "border-amber-300",
          badgeBg: "bg-amber-500 text-white",
          text: "text-amber-800",
          ringStroke: "#F59E0B",
          icon: AlertTriangle,
          label: lang === "bn" ? "আসল — মেয়াদ সতর্কতা" : "Authentic · Near Expiry",
        },
        recalled: {
          bg: "bg-orange-50",
          border: "border-orange-300",
          badgeBg: "bg-orange-600 text-white",
          text: "text-orange-900",
          ringStroke: "#EA580C",
          icon: ShieldAlert,
          label: lang === "bn" ? "সতর্কতা — রিকল / কোয়ালিটি হোল্ড" : "Recall / Quality Hold",
        },
        counterfeit: {
          bg: "bg-rose-50",
          border: "border-rose-300",
          badgeBg: "bg-rose-600 text-white",
          text: "text-rose-800",
          ringStroke: "#E11D48",
          icon: AlertOctagon,
          label: lang === "bn" ? "নকল / অযাচাইকৃত ওষুধ সতর্কতা" : "Counterfeit / Unregistered Alert",
        },
      }[result.verificationStatus]
    : null;

  const remainingDays =
    result && result.expiryDate !== "Unknown" ? daysUntil(result.expiryDate) : null;

  return (
    <section id="scanner" className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F7F4] px-3.5 py-1 text-xs font-semibold text-[#0B7D6E]">
            <ScanLine className="h-3.5 w-3.5" />
            {t.kicker}
          </span>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#142D4E] sm:text-3xl">
            {t.title}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{t.subtitle}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Interactive Scanner Panel */}
          <div className="lg:col-span-5">
            <div className="no-print overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm">
              {/* Mode Tabs */}
              <div className="grid grid-cols-3 border-b border-slate-100 bg-slate-50/70 p-1.5">
                {(
                  [
                    { id: "camera", label: t.tabCamera, icon: Camera },
                    { id: "upload", label: t.tabUpload, icon: ImageUp },
                    { id: "manual", label: t.tabManual, icon: Keyboard },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  const active = mode === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => handleModeChange(tab.id)}
                      className={cn(
                        "flex items-center justify-center gap-1.5 rounded-2xl px-2.5 py-2.5 text-xs font-semibold transition-all",
                        active
                          ? "bg-[#142D4E] text-white shadow-sm"
                          : "text-slate-600 hover:bg-white hover:text-[#142D4E]"
                      )}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      <span className="truncate">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="p-5 sm:p-6">
                <AnimatePresence mode="wait">
                  {mode === "camera" && (
                    <motion.div
                      key="camera"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="space-y-4"
                    >
                      <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-[#0F9D8A]/35 bg-[#0E2038]">
                        {cameraActive ? (
                          <>
                            <video
                              ref={videoRef}
                              playsInline
                              muted
                              className="h-full w-full object-cover"
                            />
                            <canvas ref={canvasRef} className="hidden" />
                            {/* Viewfinder corners */}
                            <div className="pointer-events-none absolute inset-8 rounded-xl border border-white/25">
                              <span className="absolute -left-0.5 -top-0.5 h-6 w-6 rounded-tl-lg border-l-4 border-t-4 border-[#0F9D8A]" />
                              <span className="absolute -right-0.5 -top-0.5 h-6 w-6 rounded-tr-lg border-r-4 border-t-4 border-[#0F9D8A]" />
                              <span className="absolute -bottom-0.5 -left-0.5 h-6 w-6 rounded-bl-lg border-b-4 border-l-4 border-[#0F9D8A]" />
                              <span className="absolute -bottom-0.5 -right-0.5 h-6 w-6 rounded-br-lg border-b-4 border-r-4 border-[#0F9D8A]" />
                              <div className="animate-scan-sweep absolute left-2 right-2 h-0.5 bg-gradient-to-r from-transparent via-[#14F0D3] to-transparent shadow-[0_0_12px_#0F9D8A]" />
                            </div>
                          </>
                        ) : (
                          <div className="px-6 text-center text-slate-200">
                            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F9D8A]/20 text-teal-300">
                              <Camera className="h-7 w-7" />
                            </div>
                            <p className="text-xs font-medium text-slate-300">{t.cameraHint}</p>
                            {cameraError && (
                              <p className="mt-2 rounded-lg bg-rose-500/20 px-3 py-1.5 text-[11px] text-rose-200">
                                {cameraError}
                              </p>
                            )}
                          </div>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={cameraActive ? stopCamera : startCamera}
                        className={cn(
                          "btn-micro w-full rounded-xl py-3 text-xs font-bold",
                          cameraActive
                            ? "bg-rose-600 text-white hover:bg-rose-700"
                            : "btn-shimmer bg-[#0F9D8A] text-white hover:bg-[#0B7D6E]"
                        )}
                      >
                        {cameraActive ? t.stopCamera : t.startCamera}
                      </button>
                    </motion.div>
                  )}

                  {mode === "upload" && (
                    <motion.div
                      key="upload"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="space-y-4"
                    >
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          const f = e.dataTransfer.files?.[0] ?? null;
                          handleImageUpload(f);
                        }}
                        className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#0F9D8A]/40 bg-[#F2F9F8] px-6 text-center transition-colors hover:border-[#0F9D8A] hover:bg-[#E6F7F4]/70"
                      >
                        <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#0F9D8A] shadow-sm">
                          <ImageUp className="h-7 w-7" />
                        </div>
                        <p className="text-xs font-bold text-[#142D4E]">{t.uploadTitle}</p>
                        <p className="mt-1 text-[11px] text-slate-500">{t.uploadHint}</p>
                      </button>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageUpload(e.target.files?.[0] ?? null)}
                      />
                      {uploadError && (
                        <p className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
                          {uploadError}
                        </p>
                      )}
                    </motion.div>
                  )}

                  {mode === "manual" && (
                    <motion.form
                      key="manual"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      onSubmit={(e) => {
                        e.preventDefault();
                        runVerification(inputCode);
                      }}
                      className="space-y-4"
                    >
                      <div className="relative overflow-hidden rounded-2xl border border-[#0F9D8A]/25 bg-gradient-to-br from-[#F2F9F8] to-white p-5">
                        <div className="mb-3 flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#0B7D6E]">
                            <ScanLine className="h-3.5 w-3.5" />
                            Barcode / QR / Batch / SKU
                          </span>
                          <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-slate-500 shadow-2xs">
                            GS1 Ready
                          </span>
                        </div>
                        <input
                          value={inputCode}
                          onChange={(e) => setInputCode(e.target.value)}
                          placeholder={t.manualPlaceholder}
                          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 font-mono text-sm font-semibold text-[#142D4E] shadow-2xs placeholder:font-sans placeholder:text-xs placeholder:font-normal placeholder:text-slate-400 focus:border-[#0F9D8A] focus:outline-none focus:ring-2 focus:ring-[#0F9D8A]/20"
                        />
                        <button
                          type="submit"
                          disabled={isScanning}
                          className="btn-micro btn-shimmer group mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F9D8A] py-3 text-xs font-bold text-white shadow-sm hover:bg-[#0B7D6E] hover:shadow-md hover:shadow-[#0F9D8A]/25 disabled:opacity-60"
                        >
                          <Sparkles className="h-4 w-4 transition-transform duration-200 group-hover:rotate-12 group-hover:scale-110" />
                          {t.verifyBtn}
                        </button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>

                {/* Instant Demo Chips */}
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {t.demoLabel}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {DEMO_SCAN_CHIPS.map((chip) => {
                      const active = inputCode.trim() === chip.code;
                      return (
                        <button
                          key={chip.code}
                          type="button"
                          onClick={() => runVerification(chip.code)}
                          className={cn(
                            "btn-micro rounded-xl border px-3 py-1.5 text-[11px] font-semibold",
                            chip.tone === "teal" &&
                              "border-[#0F9D8A]/30 bg-[#E6F7F4] text-[#0B7D6E] hover:bg-[#0F9D8A] hover:text-white",
                            chip.tone === "amber" &&
                              "border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-500 hover:text-white",
                            chip.tone === "rose" &&
                              "border-orange-300 bg-orange-50 text-orange-800 hover:bg-orange-600 hover:text-white",
                            chip.tone === "dark" &&
                              "border-rose-300 bg-rose-50 text-rose-700 hover:bg-rose-600 hover:text-white",
                            active && "ring-2 ring-[#142D4E]/20"
                          )}
                        >
                          {lang === "bn" ? chip.labelBn : chip.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Session History */}
                {history.length > 0 && (
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {t.recentChecks}
                    </p>
                    <div className="space-y-1.5">
                      {history.map((h, i) => (
                        <button
                          key={`${h.record.barcode}-${i}`}
                          type="button"
                          onClick={() => {
                            setInputCode(h.record.barcode);
                            setResult(h.record);
                          }}
                          className="flex w-full items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2 text-left text-xs transition-colors hover:border-[#0F9D8A]/40 hover:bg-white"
                        >
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-[#142D4E]">
                              {h.record.name}
                            </p>
                            <p className="font-mono text-[10px] text-slate-500">
                              {h.record.barcode} · {h.scannedAt}
                            </p>
                          </div>
                          <span
                            className={cn(
                              "ml-2 shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold",
                              h.record.verificationStatus === "authentic" &&
                                "bg-[#E6F7F4] text-[#0B7D6E]",
                              h.record.verificationStatus === "near_expiry" &&
                                "bg-amber-100 text-amber-800",
                              h.record.verificationStatus === "recalled" &&
                                "bg-orange-100 text-orange-800",
                              h.record.verificationStatus === "counterfeit" &&
                                "bg-rose-100 text-rose-700"
                            )}
                          >
                            {h.record.trustScore}%
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Verification Result Certificate */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {isScanning ? (
                <motion.div
                  key="scanning-state"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex h-full min-h-[460px] flex-col items-center justify-center rounded-3xl border border-[#0F9D8A]/30 bg-white p-10 text-center shadow-sm"
                >
                  <div className="relative mb-5 flex h-24 w-24 items-center justify-center rounded-3xl bg-[#E6F7F4]">
                    <ScanLine className="h-10 w-10 text-[#0F9D8A]" />
                    <div className="animate-scan-sweep absolute left-2 right-2 h-0.5 bg-[#0F9D8A] shadow-[0_0_12px_#0F9D8A]" />
                  </div>
                  <p className="text-sm font-bold text-[#142D4E]">{t.scanning}</p>
                  <p className="mt-1 font-mono text-xs text-slate-500">{inputCode}</p>
                </motion.div>
              ) : (
                result &&
                statusMeta && (
                  <motion.div
                    key={result.barcode + result.verificationStatus}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    className="print-certificate overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm"
                  >
                    {/* Top Status Banner */}
                    <div
                      className={cn(
                        "flex flex-col gap-4 border-b p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6",
                        statusMeta.bg,
                        statusMeta.border
                      )}
                    >
                      <div className="flex items-start gap-3.5">
                        <div
                          className={cn(
                            "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-sm",
                            statusMeta.badgeBg
                          )}
                        >
                          <statusMeta.icon className="h-6 w-6" />
                        </div>
                        <div>
                          <span
                            className={cn(
                              "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-bold",
                              statusMeta.badgeBg
                            )}
                          >
                            {statusMeta.label}
                          </span>
                          <h3 className="mt-1.5 text-lg font-bold text-[#142D4E] sm:text-xl">
                            {result.name}
                          </h3>
                          <p className="text-xs text-slate-600">
                            {result.genericName} · {result.manufacturer}
                          </p>
                        </div>
                      </div>

                      {/* Trust Score Ring */}
                      <div className="flex items-center gap-3 self-start sm:self-center">
                        <div className="relative h-16 w-16 shrink-0">
                          <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
                            <circle
                              cx="32"
                              cy="32"
                              r="26"
                              fill="none"
                              stroke="#E2E8F0"
                              strokeWidth="6"
                            />
                            <circle
                              cx="32"
                              cy="32"
                              r="26"
                              fill="none"
                              stroke={statusMeta.ringStroke}
                              strokeWidth="6"
                              strokeLinecap="round"
                              strokeDasharray={163.36}
                              strokeDashoffset={163.36 * (1 - result.trustScore / 100)}
                            />
                          </svg>
                          <span className="absolute inset-0 flex items-center justify-center text-sm font-extrabold text-[#142D4E]">
                            {result.trustScore}%
                          </span>
                        </div>
                        <div className="text-[11px] leading-tight text-slate-600">
                          <p className="font-bold text-[#142D4E]">Trust Score</p>
                          <p>
                            {result.scanCount} / {result.maxExpectedScans} scans
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-5 p-5 sm:p-6">
                      {/* Issue / Action Alert */}
                      {(result.issueSummary || result.recommendedAction) && (
                        <div
                          className={cn(
                            "rounded-2xl border p-4 text-xs leading-relaxed",
                            result.verificationStatus === "authentic"
                              ? "border-[#0F9D8A]/25 bg-[#F2F9F8] text-[#0E2038]"
                              : result.verificationStatus === "near_expiry"
                              ? "border-amber-200 bg-amber-50/70 text-amber-950"
                              : "border-rose-200 bg-rose-50/80 text-rose-950"
                          )}
                        >
                          {(result.issueSummary || result.issueSummaryBn) && (
                            <p className="mb-1.5 font-bold">
                              {lang === "bn" ? result.issueSummaryBn : result.issueSummary}
                            </p>
                          )}
                          <p>
                            {lang === "bn"
                              ? result.recommendedActionBn
                              : result.recommendedAction}
                          </p>
                        </div>
                      )}

                      {/* Key Specs Grid */}
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                        <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                            Barcode / Serial
                          </p>
                          <p className="mt-0.5 font-mono text-xs font-bold text-[#142D4E]">
                            {result.barcode}
                          </p>
                          <p className="font-mono text-[10px] text-slate-500">
                            {result.serialCode}
                          </p>
                        </div>
                        <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                            Batch &amp; SKU
                          </p>
                          <p className="mt-0.5 font-mono text-xs font-bold text-[#142D4E]">
                            {result.batchNumber}
                          </p>
                          <p className="text-[10px] text-slate-500">{result.sku}</p>
                        </div>
                        <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                            Expiry Date
                          </p>
                          <p
                            className={cn(
                              "mt-0.5 text-xs font-bold",
                              remainingDays !== null && remainingDays < 90
                                ? "text-rose-600"
                                : "text-[#0B7D6E]"
                            )}
                          >
                            {result.expiryDate}
                          </p>
                          <p className="text-[10px] text-slate-500">
                            {remainingDays !== null
                              ? `${remainingDays > 0 ? remainingDays : 0} days left`
                              : "Unverified"}
                          </p>
                        </div>
                        <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                            Cold-Chain Status
                          </p>
                          <p
                            className={cn(
                              "mt-0.5 inline-flex items-center gap-1 text-xs font-bold",
                              result.coldChainCompliant ? "text-[#0B7D6E]" : "text-rose-600"
                            )}
                          >
                            {result.coldChainCompliant ? (
                              <Snowflake className="h-3.5 w-3.5" />
                            ) : (
                              <ThermometerSnowflake className="h-3.5 w-3.5" />
                            )}
                            {result.coldChainCompliant ? "Compliant" : "Breach / Risk"}
                          </p>
                          <p className="truncate text-[10px] text-slate-500">
                            {result.storageCondition}
                          </p>
                        </div>
                        <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                            Approval Seal
                          </p>
                          <p className="mt-0.5 truncate text-xs font-bold text-[#142D4E]">
                            {result.regulatoryApproval}
                          </p>
                          <p className="truncate text-[10px] text-slate-500">
                            {result.category}
                          </p>
                        </div>
                        <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-3">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                            Last Known Node
                          </p>
                          <p className="mt-0.5 truncate text-xs font-bold text-[#142D4E]">
                            {result.erpLocation}
                          </p>
                          <p className="flex items-center gap-1 truncate text-[10px] text-slate-500">
                            <MapPin className="h-3 w-3 shrink-0" />
                            {result.lastScanLocation}
                          </p>
                        </div>
                      </div>

                      {/* Journey Timeline */}
                      <div>
                        <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                          {t.journeyTitle}
                        </h4>
                        <div className="space-y-2.5">
                          {result.journey.map((step, idx) => (
                            <div
                              key={`${step.stage}-${idx}`}
                              className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-3"
                            >
                              <div className="mt-0.5 shrink-0">
                                {step.status === "passed" && (
                                  <CheckCircle2 className="h-4 w-4 text-[#0F9D8A]" />
                                )}
                                {step.status === "warning" && (
                                  <AlertTriangle className="h-4 w-4 text-amber-500" />
                                )}
                                {step.status === "failed" && (
                                  <XCircle className="h-4 w-4 text-rose-600" />
                                )}
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <p className="text-xs font-bold text-[#142D4E]">
                                    {lang === "bn" ? step.stageBn : step.stage}
                                  </p>
                                  <span className="inline-flex items-center gap-1 text-[10px] text-slate-400">
                                    <Clock className="h-3 w-3" />
                                    {step.timestamp}
                                  </span>
                                </div>
                                <p className="mt-0.5 text-[11px] text-slate-600">
                                  {step.location} ·{" "}
                                  <span className="font-medium text-slate-700">
                                    {step.verifiedBy}
                                  </span>
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Action Footer */}
                      <div className="no-print flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4">
                        <button
                          type="button"
                          onClick={() => onReportSuspicious(result.barcode, result.name)}
                          className={cn(
                            "btn-micro group inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold",
                            result.verificationStatus === "authentic"
                              ? "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                              : "bg-rose-600 text-white hover:bg-rose-700"
                          )}
                        >
                          <Flag className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-rotate-12" />
                          {t.reportBtn}
                        </button>
                        <button
                          type="button"
                          onClick={() => window.print()}
                          className="btn-micro inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-[#142D4E] hover:bg-slate-50"
                        >
                          <Printer className="h-3.5 w-3.5" />
                          {t.printBtn}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setInputCode("");
                            setMode("manual");
                          }}
                          className="btn-micro group ml-auto inline-flex items-center gap-1.5 rounded-xl bg-[#EAF0F7] px-3.5 py-2.5 text-xs font-semibold text-[#142D4E] hover:bg-[#dce6f2]"
                        >
                          <RotateCcw className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-rotate-90" />
                          {t.scanAnother}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
