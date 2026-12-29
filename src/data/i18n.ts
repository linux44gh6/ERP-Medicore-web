import type { Lang } from "@/types/verify";

export const COPY: Record<
  Lang,
  {
    brandSub: string;
    nav: {
      verify: string;
      analytics: string;
      supplyChain: string;
      branches: string;
      guide: string;
      reportFake: string;
      launchScanner: string;
    };
    hero: {
      badge: string;
      titleTop: string;
      titleAccent: string;
      subtitle: string;
      ctaScan: string;
      ctaExplore: string;
      statScans: string;
      statBlocked: string;
      statBranches: string;
      statSpeed: string;
    };
    scanner: {
      kicker: string;
      title: string;
      subtitle: string;
      tabCamera: string;
      tabUpload: string;
      tabManual: string;
      startCamera: string;
      stopCamera: string;
      cameraHint: string;
      cameraDenied: string;
      uploadTitle: string;
      uploadHint: string;
      manualPlaceholder: string;
      verifyBtn: string;
      demoLabel: string;
      scanning: string;
      reportBtn: string;
      printBtn: string;
      scanAnother: string;
      journeyTitle: string;
      recentChecks: string;
    };
    analytics: {
      kicker: string;
      title: string;
      subtitle: string;
      modeSafety: string;
      modeErp: string;
    };
    supply: {
      kicker: string;
      title: string;
      subtitle: string;
    };
    branches: {
      kicker: string;
      title: string;
      subtitle: string;
    };
    guide: {
      kicker: string;
      title: string;
      subtitle: string;
    };
    footer: {
      tagline: string;
      disclaimer: string;
    };
  }
> = {
  en: {
    brandSub: "Medicine Authentication Portal",
    nav: {
      verify: "Verify Medicine",
      analytics: "Visualizations",
      supplyChain: "Supply Chain",
      branches: "Branches",
      guide: "Safety Guide",
      reportFake: "Report Fake",
      launchScanner: "Scan Now",
    },
    hero: {
      badge: "Connected to MedCore ERP Live Registry",
      titleTop: "Verify Every Medicine.",
      titleAccent: "Detect Fakes in Seconds.",
      subtitle:
        "A public medicine verification & healthcare intelligence portal. Scan any QR code, barcode, or batch number to confirm authenticity, spot cold-chain recalls, or block counterfeit drugs instantly.",
      ctaScan: "Scan Medicine Now",
      ctaExplore: "Explore Live Data",
      statScans: "Verified Scans",
      statBlocked: "Counterfeits Blocked",
      statBranches: "MedCore Branches",
      statSpeed: "Avg. Check Time",
    },
    scanner: {
      kicker: "Public Verification Engine",
      title: "Instant Medicine & Batch Scanner",
      subtitle:
        "Use your live camera, upload a QR/barcode photo from your gallery, or type the barcode, SKU, or batch code printed on the pack.",
      tabCamera: "Live Camera",
      tabUpload: "Upload Photo",
      tabManual: "Enter Code / Batch",
      startCamera: "Enable Camera Scanner",
      stopCamera: "Stop Camera",
      cameraHint: "Point your camera at the QR code or barcode on the medicine box",
      cameraDenied: "Camera access was unavailable. Please upload a photo or enter the code manually.",
      uploadTitle: "Drop a QR code photo or click to browse",
      uploadHint: "Supports PNG, JPG, WebP — decoded locally in your browser",
      manualPlaceholder: "Enter barcode (8901234500112), SKU (AMX-500), or batch (BT-2026-A4)...",
      verifyBtn: "Verify Medicine",
      demoLabel: "Try live sample codes:",
      scanning: "Checking MedCore ERP Registry & Cryptographic Seal...",
      reportBtn: "Report Suspicious Pack",
      printBtn: "Print Certificate",
      scanAnother: "Verify Another",
      journeyTitle: "Supply-Chain Verification Journey",
      recentChecks: "Recent Scans in This Session",
    },
    analytics: {
      kicker: "Interactive Data Visualizations",
      title: "Healthcare & Anti-Counterfeit Intelligence",
      subtitle:
        "Switch between live public medicine safety telemetry and MedCore ERP operational analytics synced directly with your hospital panel.",
      modeSafety: "Drug Safety Telemetry",
      modeErp: "MedCore ERP Operations",
    },
    supply: {
      kicker: "End-to-End Traceability",
      title: "How MedCore Protects Every Pack",
      subtitle:
        "From pharmaceutical factory serialization to patient-side public QR verification, every transition is timestamped and audited.",
    },
    branches: {
      kicker: "Verified Dispensing Network",
      title: "Connected MedCore Hospitals & Clinics",
      subtitle:
        "Every pharmacy and diagnostic center in the MedCore network verifies batch integrity before dispensing medicines to patients.",
    },
    guide: {
      kicker: "Public Safety Checklist",
      title: "4 Quick Ways to Spot a Counterfeit Medicine",
      subtitle:
        "Always inspect physical packaging alongside digital QR verification before consuming any medication.",
    },
    footer: {
      tagline: "Public Medicine Verification & Hospital Intelligence Platform synced with MedCore ERP.",
      disclaimer:
        "Demo portal using simulated ERP registry telemetry for demonstration. Always consult a licensed doctor or pharmacist for medical advice.",
    },
  },
  bn: {
    brandSub: "ওষুধ যাচাইকরণ ও নিরাপত্তা পোর্টাল",
    nav: {
      verify: "ওষুধ যাচাই",
      analytics: "ভিজ্যুয়ালাইজেশন",
      supplyChain: "সাপ্লাই চেইন",
      branches: "শাখাসমূহ",
      guide: "নিরাপত্তা গাইড",
      reportFake: "নকল রিপোর্ট",
      launchScanner: "স্ক্যান করুন",
    },
    hero: {
      badge: "MedCore ERP লাইভ রেজিস্ট্রির সাথে সংযুক্ত",
      titleTop: "প্রতিটি ওষুধ যাচাই করুন।",
      titleAccent: "নকল ওষুধ শনাক্ত করুন মুহূর্তেই।",
      subtitle:
        "যেকোনো সাধারণ মানুষ এখানে ঢুকে ওষুধের QR কোড, বারকোড বা ব্যাচ নম্বর স্ক্যান করে বুঝতে পারবেন ওষুধটি আসল, মেয়াদোত্তীর্ণ, রিকল করা নাকি ভেজাল।",
      ctaScan: "এখনই ওষুধ স্ক্যান করুন",
      ctaExplore: "লাইভ ডেটা দেখুন",
      statScans: "মোট যাচাইকৃত স্ক্যান",
      statBlocked: "শনাক্তকৃত নকল ওষুধ",
      statBranches: "সংযুক্ত শাখা",
      statSpeed: "গড় যাচাই সময়",
    },
    scanner: {
      kicker: "পাবলিক ভেরিফিকেশন ইঞ্জিন",
      title: "তাৎক্ষণিক ওষুধ ও ব্যাচ স্ক্যানার",
      subtitle:
        "ক্যামেরা দিয়ে লাইভ স্ক্যান করুন, গ্যালারি থেকে QR/বারকোডের ছবি আপলোড করুন, অথবা প্যাকেটের বারকোড, SKU বা ব্যাচ নম্বর লিখুন।",
      tabCamera: "লাইভ ক্যামেরা",
      tabUpload: "ছবি আপলোড",
      tabManual: "কোড / ব্যাচ লিখুন",
      startCamera: "ক্যামেরা স্ক্যানার চালু করুন",
      stopCamera: "ক্যামেরা বন্ধ করুন",
      cameraHint: "ওষুধের প্যাকেটের QR কোড বা বারকোডের দিকে ক্যামেরা ধরুন",
      cameraDenied: "ক্যামেরা অ্যাক্সেস পাওয়া যায়নি। ছবি আপলোড করুন অথবা কোডটি হাতে লিখুন।",
      uploadTitle: "QR কোডের ছবি ড্র্যাগ করুন বা ক্লিক করে বেছে নিন",
      uploadHint: "PNG, JPG, WebP সাপোর্ট করে — সম্পূর্ণ ব্রাউজারেই যাচাই হয়",
      manualPlaceholder: "বারকোড (8901234500112), SKU (AMX-500) বা ব্যাচ (BT-2026-A4) লিখুন...",
      verifyBtn: "ওষুধ যাচাই করুন",
      demoLabel: "এক ক্লিকে ডেমো টেস্ট করুন:",
      scanning: "MedCore ERP রেজিস্ট্রি ও সিকিউরিটি সিল যাচাই হচ্ছে...",
      reportBtn: "সন্দেহজনক ওষুধ রিপোর্ট করুন",
      printBtn: "সার্টিফিকেট প্রিন্ট",
      scanAnother: "আরেকটি যাচাই করুন",
      journeyTitle: "সাপ্লাই চেইন যাচাইকরণ ধাপ",
      recentChecks: "এই সেশনে সাম্প্রতিক স্ক্যান",
    },
    analytics: {
      kicker: "ইন্টারঅ্যাক্টিভ ডেটা ভিজ্যুয়ালাইজেশন",
      title: "হেলথকেয়ার ও অ্যান্টি-কাউন্টারফিট অ্যানালিটিক্স",
      subtitle:
        "পাবলিক ওষুধ নিরাপত্তা ডেটা এবং আপনার হাসপাতাল ইআরপি প্যানেলের অপারেশনাল ভিজ্যুয়ালাইজেশনের মধ্যে সহজেই সুইচ করুন।",
      modeSafety: "ওষুধ নিরাপত্তা ডেটা",
      modeErp: "MedCore ERP অপারেশনস",
    },
    supply: {
      kicker: "এন্ড-টু-এন্ড ট্রেসেবিলিটি",
      title: "MedCore যেভাবে প্রতিটি ওষুধ সুরক্ষিত রাখে",
      subtitle:
        "কারখানায় ব্যাচ সিরিয়ালাইজেশন থেকে শুরু করে রোগীর হাতে পৌঁছানো পর্যন্ত প্রতিটি ধাপ টাইমস্ট্যাম্পসহ অডিট করা হয়।",
    },
    branches: {
      kicker: "যাচাইকৃত বিতরণ নেটওয়ার্ক",
      title: "সংযুক্ত MedCore হাসপাতাল ও ক্লিনিকসমূহ",
      subtitle:
        "নেটওয়ার্কের প্রতিটি ফার্মেসি ও ডায়াগনস্টিক সেন্টার ওষুধ দেওয়ার আগে ব্যাচের মান ও নিরাপত্তা নিশ্চিত করে।",
    },
    guide: {
      kicker: "জনসচেতনতা চেকলিস্ট",
      title: "নকল ওষুধ চেনার ৪টি সহজ উপায়",
      subtitle:
        "যেকোনো ওষুধ সেবনের আগে ডিজিটাল QR স্ক্যানের পাশাপাশি প্যাকেটের বাহ্যিক দিকগুলোও ভালোভাবে দেখুন।",
    },
    footer: {
      tagline: "MedCore ERP-এর সাথে সংযুক্ত পাবলিক ওষুধ যাচাইকরণ ও হাসপাতাল ইন্টেলিজেন্স প্ল্যাটফর্ম।",
      disclaimer:
        "এটি একটি ডেমো পোর্টাল যেখানে ইআরপি রেজিস্ট্রির সিমুলেটেড ডেটা ব্যবহৃত হয়েছে। চিকিৎসা পরামর্শের জন্য সর্বদা রেজিস্টার্ড চিকিৎসক বা ফার্মাসিস্টের সাথে যোগাযোগ করুন।",
    },
  },
};
