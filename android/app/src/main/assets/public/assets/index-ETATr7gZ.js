const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/AboutPage-DcrzOFfW.js","assets/rolldown-runtime-C78Zp_UF.js","assets/icons-vendor-cMAB620P.js","assets/AppQrCard-wdFVFCn1.js","assets/saveImage-O0ojvRjk.js","assets/react-vendor-BaJ8LumJ.js","assets/ActivitiesAndGalleryPage-Br2jgCIA.js","assets/AdminPortal-DkeTjMM9.js","assets/firebase-vendor-dm6sVqQ0.js","assets/CommitteePage-BL8jkjPc.js","assets/DonorProfilePage-Bup2DlgJ.js","assets/EmergencyPage-PtZuj6CH.js","assets/FaqPage-BRg2fAM4.js","assets/FindBloodPage-Dxe-d_nv.js","assets/QrVerifyModal-xr7v_z7D.js"])))=>i.map(i=>d[i]);
import { n as __toESM } from "./rolldown-runtime-C78Zp_UF.js";
import { n as require_client, t as require_jsx_runtime } from "./react-vendor-BaJ8LumJ.js";
import { $ as Bell, A as Info, B as Download, D as LogOut, F as HeartHandshake, G as CircleCheck, I as Eye, K as CircleArrowUp, L as EyeOff, M as House, O as LogIn, Q as BookOpen, W as CircleQuestionMark, Z as CalendarDays, a as UserPlus, c as TriangleAlert, d as ShieldCheck, f as ShieldAlert, g as RefreshCw, i as User, j as Image$1, k as KeyRound, n as WifiOff, nt as require_react, q as CircleAlert, r as Users, t as X, u as Smartphone, w as Menu, x as PhoneCall, z as Droplets } from "./icons-vendor-cMAB620P.js";
import { C as where, D as increment, E as getFirestore, G as initializeApp, I as sendEmailVerification, M as getAuth, N as isSignInWithEmailLink, O as initializeFirestore, P as onAuthStateChanged, R as signInWithEmailAndPassword, S as updateDoc, T as collection, U as getApp, V as signOut, W as getApps, _ as orderBy, a as httpsCallable, b as query, c as getStorage, d as addDoc, f as deleteDoc, g as onSnapshot, h as limit, i as getFunctions, j as createUserWithEmailAndPassword, l as ref, m as getDocs, n as isWindowSupported, o as deleteObject, p as getDoc, r as onMessage, s as getDownloadURL, t as getMessagingInWindow, u as uploadBytes, v as persistentLocalCache, w as Ye, x as setDoc, y as persistentMultipleTabManager, z as signInWithEmailLink } from "./firebase-vendor-dm6sVqQ0.js";
// \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts);
	}
})();
// src/components/ErrorBoundary.tsx
var import_client = require_client();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var ErrorBoundary = class extends import_react.Component {
	constructor(props) {
		super(props);
		this.state = {
			hasError: false,
			message: ""
		};
	}
	static getDerivedStateFromError(error) {
		return {
			hasError: true,
			message: error.message || "একটি অপ্রত্যাশিত ত্রুটি ঘটেছে।"
		};
	}
	render() {
		if (this.state.hasError) return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "min-h-screen flex items-center justify-center bg-slate-50 p-6",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "w-full max-w-md rounded-2xl border border-red-200 bg-white p-6 text-center shadow-sm",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-700",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(TriangleAlert, { className: "h-6 w-6" })
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "mt-4 text-lg font-bold text-slate-900",
						children: "অ্যাপ্লিকেশন লোড করতে সমস্যা হয়েছে"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-2 text-sm text-slate-600 break-words",
						children: this.state.message
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => window.location.reload(),
						className: "mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-red-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-800 cursor-pointer",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(RefreshCw, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "পুনরায় লোড করুন" })]
					})
				]
			})
		});
		return this.props.children;
	}
};
// src/utils/nbdcHelpers.ts
var AUTHORIZED_OWNER_EMAIL = "nesarabadblooddonorclub2017@gmail.com";
var NBDC_LOGO_PATH = "/assets/aistudio/FB_IMG_1792554958316_f5c1a41e.jpg";
var DEVELOPER_PHOTO_PATH = "/assets/aistudio/1797780404783_83a4240b.jpg";
var MANDATORY_CONSENT_TEXT = "আমি নিশ্চিত করছি যে, উপরের দেওয়া তথ্য আমার জানামতে সঠিক। আমি স্বেচ্ছায় এই ফর্মটি পূরণ করেছি এবং জরুরি রক্তের প্রয়োজনে নেছারাবাদ ব্লাড ডোনার ক্লাবের পক্ষ থেকে আমার দেওয়া মোবাইল নম্বরে যোগাযোগ করতে পারে।";
var FB_GROUP_URL = "https://www.facebook.com/share/g/1FGAdmvQPX/";
var FB_PAGE_URL = "https://www.facebook.com/share/1FnEY8yJ7Y/";
var DEV_WHATSAPP_URL = "https://wa.me/8801718287691";
var DEV_FACEBOOK_URL = "https://www.facebook.com/share/1GqwHX7yzT/";
var APP_UPDATE_DOC_ID = "app_update_config";
var DEFAULT_APK_DOWNLOAD_URL = "https://github.com/zihadbro33-maker/nbdc---blood---donor---club/releases/download/nbdc-latest/NBDC-Blood-Donor-Club.apk";
var PUBLIC_APP_URL = "https://nesarabad-blood-donor-club.web.app";
function getPublicAppBaseUrl() {
	if (typeof window !== "undefined") {
		const origin = window.location.origin;
		const isLocalOrPreview = origin.includes("localhost") || origin.includes("127.0.0.1") || origin.includes("capacitor://") || origin.includes("ionic://") || origin.includes("ais-dev-") || origin.includes("ais-pre-");
		if (/^https?:\/\//i.test(origin) && !isLocalOrPreview) return origin;
	}
	return PUBLIC_APP_URL;
}
function safeExternalHttpUrl(raw) {
	if (!raw) return DEFAULT_APK_DOWNLOAD_URL;
	const trimmed = raw.trim();
	if (/^https?:\/\//i.test(trimmed)) return trimmed;
	return DEFAULT_APK_DOWNLOAD_URL;
}
var BN_DIGITS = [
	"০",
	"১",
	"২",
	"৩",
	"৪",
	"৫",
	"৬",
	"৭",
	"৮",
	"৯"
];
function toEnglishDigits(raw) {
	return raw.replace(/[০-৯]/g, (ch) => {
		const idx = BN_DIGITS.indexOf(ch);
		return idx >= 0 ? String(idx) : ch;
	});
}
function getLocalTodayDateKey(date = /* @__PURE__ */ new Date()) {
	return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
function normalizeBdMobile(raw) {
	const digits = toEnglishDigits(raw).replace(/\D/g, "");
	if (digits.startsWith("880") && digits.length === 13) return "0" + digits.slice(3);
	if (digits.startsWith("88") && digits.length === 13) return digits.slice(2);
	return digits;
}
function isValidBdMobile(raw) {
	const normalized = normalizeBdMobile(raw);
	return /^01[3-9][0-9]{8}$/.test(normalized);
}
/**
* Deterministic Firebase Auth email alias for mobile-number + password accounts.
* Passwords are NEVER stored in Firestore — Firebase Auth hashes & manages them securely.
*/
function mobileToAuthEmail(mobile) {
	return `donor_${normalizeBdMobile(mobile)}@donor.nesarabad-blood-donor-club.local`;
}
function generateDonorCode(seed) {
	return `NBDC-${(/* @__PURE__ */ new Date()).getFullYear()}-${seed ? seed.replace(/[^a-zA-Z0-9]/g, "").slice(-5).toUpperCase() : Math.random().toString(36).substring(2, 7).toUpperCase()}`;
}
function generateRequestCode() {
	return `REQ-${Math.floor(1e5 + Math.random() * 9e5)}`;
}
function getThreeMonthEligibility(lastDonationDate) {
	if (!lastDonationDate) return {
		threeMonthsPassed: true,
		daysSinceLast: null,
		remainingDays: 0,
		labelBn: "পূর্ববর্তী তারিখ নির্ধারিত নেই (চিকিৎসকের যাচাই সাপেক্ষে)"
	};
	const dateParts = lastDonationDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
	const parsed = dateParts ? new Date(Number(dateParts[1]), Number(dateParts[2]) - 1, Number(dateParts[3])) : new Date(lastDonationDate);
	if (Number.isNaN(parsed.getTime())) return {
		threeMonthsPassed: false,
		daysSinceLast: null,
		remainingDays: 90,
		labelBn: "অবৈধ তারিখ"
	};
	const now = /* @__PURE__ */ new Date();
	const diffMs = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() - parsed.getTime();
	const days = Math.floor(diffMs / 864e5);
	const passed = days >= 90;
	return {
		threeMonthsPassed: passed,
		daysSinceLast: Math.max(0, days),
		remainingDays: passed ? 0 : Math.max(1, 90 - days),
		labelBn: passed ? `৩ মাস (৯০+ দিন) অতিক্রান্ত (${Math.max(0, days)} দিন আগে) — রক্তদানে প্রস্তুত` : `৩ মাস পূর্ণ হতে ${Math.max(1, 90 - days)} দিন বাকি (${Math.max(0, days)} দিন অতিক্রান্ত)`
	};
}
var BLOOD_REQUEST_APPROVED_MESSAGE = "আপনার রক্ত চাহিদার পোস্ট টি আমাদের এডমিন দ্বারা এপ্রুভ করা হয়েছে।\nবিঃদ্রঃ রক্ত ম্যানেজের ক্ষেত্রে আমরা শতভাগ নিশ্চয়তা দিতে পারি না। আমরা চেস্টা করছি আপনারও চেস্টা করুন। ধন্যবাদ।";
function formatTelHref(phone) {
	return `tel:${toEnglishDigits(phone).replace(/[^\d+]/g, "")}`;
}
function getOrCreateAdminDeviceId() {
	if (typeof window === "undefined") return "server";
	const key = "nbdc_admin_device_id";
	try {
		let existing = localStorage.getItem(key);
		if (existing && /^[a-zA-Z0-9_-]{8,80}$/.test(existing)) return existing;
		existing = typeof crypto !== "undefined" && crypto.randomUUID ? `dev_${crypto.randomUUID().replace(/-/g, "").slice(0, 16)}` : `dev_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
		localStorage.setItem(key, existing);
		return existing;
	} catch {
		return `dev_${Date.now().toString(36)}`;
	}
}
function prettifyPhoneModel(rawModel, os) {
	const clean = rawModel.replace(/\bBuild\b.*$/i, "").replace(/[;_]+/g, " ").trim();
	if (!clean || clean.toUpperCase() === "K") {
		if (os === "Android") return "Android ফোন";
		if (os === "iOS") return "Apple iPhone";
		if (os === "Windows") return "Windows কম্পিউটার";
		if (os === "macOS") return "Mac কম্পিউটার";
		return os || "Unknown Device";
	}
	const upper = clean.toUpperCase();
	if (upper.startsWith("SM-") && !upper.includes("SAMSUNG")) return `Samsung ${clean}`;
	if (upper.startsWith("RMX") && !upper.includes("REALME")) return `Realme ${clean}`;
	if (upper.startsWith("CPH") && !upper.includes("OPPO")) return `OPPO ${clean}`;
	if (upper.startsWith("V2") && !upper.includes("VIVO")) return `vivo ${clean}`;
	if (/^(M20|M21|210|220|230|240)/.test(upper) && !upper.includes("REDMI") && !upper.includes("XIAOMI")) return `Xiaomi/Redmi ${clean}`;
	return clean;
}
function detectModelFromUserAgent(ua, os) {
	if (/iPhone/i.test(ua)) return "Apple iPhone";
	if (/iPad/i.test(ua)) return "Apple iPad";
	const buildMatch = ua.match(/;\s*([^;)]+?)\s+Build\//i);
	if (buildMatch?.[1]) return prettifyPhoneModel(buildMatch[1], os);
	const androidMatch = ua.match(/Android\s+[\d.]+;\s*([^;)]+)/i);
	if (androidMatch?.[1] && !/wv|Mobile|en-US|en-GB/i.test(androidMatch[1])) return prettifyPhoneModel(androidMatch[1], os);
	return prettifyPhoneModel("", os);
}
function collectClientDeviceInfo() {
	const ua = typeof navigator !== "undefined" ? navigator.userAgent : "Unknown";
	const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
	const deviceType = /iPad|Tablet/i.test(ua) ? "Tablet" : isMobile ? "Mobile" : "Desktop";
	let browser = "Unknown Browser";
	if (ua.includes("Edg/")) browser = "Microsoft Edge";
	else if (ua.includes("Chrome/")) browser = "Google Chrome";
	else if (ua.includes("Firefox/")) browser = "Mozilla Firefox";
	else if (ua.includes("Safari/") && !ua.includes("Chrome")) browser = "Apple Safari";
	let os = "Unknown OS";
	if (ua.includes("Android")) os = "Android";
	else if (ua.includes("iPhone") || ua.includes("iPad")) os = "iOS";
	else if (ua.includes("Windows")) os = "Windows";
	else if (ua.includes("Mac OS")) os = "macOS";
	else if (ua.includes("Linux")) os = "Linux";
	const model = detectModelFromUserAgent(ua, os);
	const screenSize = typeof window !== "undefined" && window.screen ? `${window.screen.width}×${window.screen.height}` : "";
	const timezone = typeof Intl !== "undefined" ? Intl.DateTimeFormat().resolvedOptions().timeZone : "Asia/Dhaka";
	const now = (/* @__PURE__ */ new Date()).toISOString();
	return {
		deviceId: getOrCreateAdminDeviceId(),
		deviceType,
		model,
		browser,
		os,
		screenSize,
		loginTime: now,
		lastSeenTime: now,
		approximateSummary: `${model} · ${os} · ${browser} (${timezone})`
	};
}
async function collectClientDeviceInfoAsync() {
	const base = collectClientDeviceInfo();
	try {
		const nav = navigator;
		if (nav.userAgentData?.getHighEntropyValues) {
			const entropy = await nav.userAgentData.getHighEntropyValues([
				"model",
				"platform",
				"platformVersion"
			]);
			const osLabel = entropy.platform ? `${entropy.platform}${entropy.platformVersion ? ` ${entropy.platformVersion.split(".")[0]}` : ""}` : base.os;
			const detectedModel = entropy.model ? prettifyPhoneModel(entropy.model, entropy.platform || base.os) : base.model || osLabel;
			const timezone = typeof Intl !== "undefined" ? Intl.DateTimeFormat().resolvedOptions().timeZone : "Asia/Dhaka";
			return {
				...base,
				os: osLabel,
				model: detectedModel,
				approximateSummary: `${detectedModel} · ${osLabel} · ${base.browser} (${timezone})`
			};
		}
	} catch {}
	return base;
}
var COMMITTEE_CATEGORY_LABELS = {
	CURRENT: "বর্তমান কমিটি",
	PERMANENT: "স্থায়ী কমিটি",
	ADVISORY: "উপদেষ্টা মন্ডলী",
	FOUNDER: "প্রতিষ্ঠাতা"
};
function normalizeCommitteeCategory(raw) {
	if (raw === "FOUNDER") return "FOUNDER";
	if (raw === "ADVISORY") return "ADVISORY";
	if (raw === "PERMANENT") return "PERMANENT";
	return "CURRENT";
}
var ACTIVITY_CATEGORY_LABELS = {
	FREE_BLOOD_GROUP_TESTING: "বিনামূল্যে রক্তের গ্রুপ নির্ণয় ক্যাম্পেইন",
	BLOOD_DONATION_CAMPAIGN: "স্বেচ্ছায় রক্তদান ক্যাম্পেইন",
	AWARENESS_RALLY: "সচেতনতামূলক র‍্যালি",
	ANNUAL_TOUR: "বার্ষিক আনন্দ ভ্রমণ",
	FLOOD_RELIEF: "বন্যার্তদের মাঝে ত্রাণ বিতরণ",
	WINTER_CLOTHES: "শীতবস্ত্র বিতরণ কর্মসূচি",
	HUMANITARIAN: "মানবিক ও সামাজিক কার্যক্রম"
};
var EMERGENCY_CATEGORY_LABELS = {
	HOSPITALS: "হাসপাতাল ও স্বাস্থ্যকেন্দ্র",
	AMBULANCE: "অ্যাম্বুলেন্স সার্ভিস",
	FERRY: "ফেরি ও নৌযান সেবা",
	COURIER: "কুরিয়ার সার্ভিস",
	FIRE_SERVICE: "ফায়ার সার্ভিস ও সিভিল ডিফেন্স"
};
var FAQ_TOPIC_LABELS = {
	ELIGIBILITY: "কারা রক্তদান করতে পারবেন?",
	BENEFITS: "রক্তদানের উপকারিতা",
	MYTHS: "রক্তদান সম্পর্কে প্রচলিত ভুল ধারণা",
	SAFETY: "নিরাপত্তা নির্দেশিকা",
	FAQ: "সচরাচর জিজ্ঞাসিত প্রশ্নোত্তর"
};
function formatBloodRequestShareText(req) {
	return [
		`🩸 জরুরি রক্তের প্রয়োজন (${req.requestCode})`,
		`রক্তের গ্রুপঃ ${req.bloodGroup}`,
		`রোগীর সমস্যাঃ ${req.patientProblem}`,
		`হিমোগ্লোবিনঃ ${req.hemoglobin || "উল্লেখ নেই"}`,
		`রক্তের পরিমাণঃ ${req.bloodAmount}`,
		`রক্তদানের তারিখঃ ${req.donationDate}`,
		`রক্তদানের সময়ঃ ${req.donationTime || "জরুরি/আলোচনা সাপেক্ষে"}`,
		`রক্তদানের স্থানঃ ${req.donationLocation}`,
		`যোগাযোগ নম্বরঃ ${req.contactNumber}`,
		"",
		"⚠️ রক্তদানের পূর্বে সকল ধরনের আর্থিক লেনদেন থেকে বিরত থাকুন।",
		"— নেছারাবাদ ব্লাড ডোনার ক্লাব (NBDC)"
	].join("\n");
}
// src/components/ForceUpdateModal.tsx
var ForceUpdateModal = ({ config, onDismissOptional, onOpenAdmin }) => {
	const [blockedHint, setBlockedHint] = import_react.useState(false);
	const downloadUrl = safeExternalHttpUrl(config.apkUrl);
	const handleBackdropTap = () => {
		if (config.forceUpdate) {
			setBlockedHint(true);
			window.setTimeout(() => setBlockedHint(false), 1800);
		} else if (onDismissOptional) onDismissOptional();
	};
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4",
		onClick: handleBackdropTap,
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "nbdc-update-title",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: `relative w-full max-w-md rounded-3xl border bg-white p-6 sm:p-7 shadow-2xl text-center space-y-5 transition-transform ${blockedHint ? "border-red-500 scale-[1.02]" : "border-slate-200"}`,
			onClick: (e) => e.stopPropagation(),
			children: [
				!config.forceUpdate && onDismissOptional && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: onDismissOptional,
					"aria-label": "বন্ধ করুন",
					className: "absolute right-4 top-4 rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-5 w-5" })
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mx-auto flex flex-col items-center gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "relative",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("img", {
							src: NBDC_LOGO_PATH,
							alt: "NBDC",
							className: "h-20 w-20 rounded-full border-2 border-red-100 object-cover shadow-md"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-red-700 text-white shadow",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(CircleArrowUp, { className: "h-5 w-5" })
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						id: "nbdc-update-title",
						className: "text-xl sm:text-2xl font-extrabold text-slate-900",
						children: config.title || "অ্যাপ আপডেট করুন"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "mt-1.5 inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-800 border border-red-200",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["বর্তমান: v", "1.5"] }),
							/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "→" }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["নতুন: v", config.latestVersionName] })
						]
					})] })]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-sm text-slate-700 leading-relaxed whitespace-pre-line",
					children: config.message || "নতুন ফিচার ও উন্নয়ন পেতে এখনই অ্যাপটি আপডেট করুন। আপডেট না করা পর্যন্ত অ্যাপের অন্য কোনো অংশ ব্যবহার করা যাবে না।"
				}),
				blockedHint && config.forceUpdate && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-center gap-2 rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-sm font-bold text-red-800",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleAlert, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "অ্যাপ আপডেট করুন" })]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-2.5 pt-1",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("a", {
							href: downloadUrl,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "flex w-full min-h-[50px] items-center justify-center gap-2 rounded-2xl bg-red-700 px-5 py-3 text-base font-bold text-white shadow-lg shadow-red-700/25 hover:bg-red-800 active:scale-[0.99] transition",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "h-5 w-5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "এখনই আপডেট করুন" })]
						}),
						!config.forceUpdate && onDismissOptional && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: onDismissOptional,
							className: "w-full min-h-[42px] rounded-2xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer",
							children: "পরে আপডেট করব"
						}),
						onOpenAdmin && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: onOpenAdmin,
							className: "w-full py-1.5 text-[11px] font-semibold text-slate-500 hover:text-red-700 cursor-pointer",
							children: "অ্যাডমিন প্যানেল খুলুন"
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-[11px] text-slate-500 leading-relaxed",
					children: config.forceUpdate ? "ডাউনলোড শেষ হলে APK ফাইলটিতে ট্যাপ করে ইনস্টল করুন। আপডেট সম্পন্ন হলে এই মেসেজটি নিজে থেকেই চলে যাবে।" : "সর্বোত্তম সেবার জন্য সর্বশেষ ভার্সন ব্যবহার করুন।"
				})
			]
		})
	});
};
// src/hooks/usePWAInstall.ts
var globalDeferredPrompt = null;
var globalInstalled = false;
var globalListenerAttached = false;
var subscribers = /* @__PURE__ */ new Set();
function notifySubscribers() {
	subscribers.forEach((cb) => cb());
}
function detectIsInstalled() {
	if (typeof window === "undefined") return false;
	if (Boolean(window.Capacitor?.isNativePlatform?.())) return true;
	return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true || globalInstalled;
}
function ensureGlobalListeners() {
	if (typeof window === "undefined" || globalListenerAttached) return;
	globalListenerAttached = true;
	window.addEventListener("beforeinstallprompt", (e) => {
		e.preventDefault();
		globalDeferredPrompt = e;
		notifySubscribers();
	});
	window.addEventListener("appinstalled", () => {
		globalInstalled = true;
		globalDeferredPrompt = null;
		notifySubscribers();
	});
}
ensureGlobalListeners();
function usePWAInstall() {
	const [deferredPrompt, setDeferredPrompt] = import_react.useState(globalDeferredPrompt);
	const [isInstalled, setIsInstalled] = import_react.useState(detectIsInstalled);
	const [isIOS, setIsIOS] = import_react.useState(false);
	import_react.useEffect(() => {
		ensureGlobalListeners();
		const sync = () => {
			setDeferredPrompt(globalDeferredPrompt);
			setIsInstalled(detectIsInstalled());
		};
		subscribers.add(sync);
		sync();
		const ua = window.navigator.userAgent.toLowerCase();
		setIsIOS(/iphone|ipad|ipod/.test(ua));
		return () => {
			subscribers.delete(sync);
		};
	}, []);
	const install = async () => {
		if (!globalDeferredPrompt) return false;
		const promptEvent = globalDeferredPrompt;
		try {
			await promptEvent.prompt();
			const { outcome } = await promptEvent.userChoice;
			globalDeferredPrompt = null;
			if (outcome === "accepted") {
				globalInstalled = true;
				notifySubscribers();
				return true;
			}
			notifySubscribers();
			return false;
		} catch {
			globalDeferredPrompt = null;
			notifySubscribers();
			return false;
		}
	};
	return {
		isInstallable: !!deferredPrompt,
		isInstalled,
		isIOS,
		install
	};
}
function useOnlineStatus() {
	const [isOnline, setIsOnline] = import_react.useState(typeof navigator !== "undefined" ? navigator.onLine : true);
	import_react.useEffect(() => {
		const onOnline = () => setIsOnline(true);
		const onOffline = () => setIsOnline(false);
		window.addEventListener("online", onOnline);
		window.addEventListener("offline", onOffline);
		return () => {
			window.removeEventListener("online", onOnline);
			window.removeEventListener("offline", onOffline);
		};
	}, []);
	return isOnline;
}
// src/components/PWAInstallButton.tsx
var PWAInstallButton = ({ compact }) => {
	const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
	const [showGuide, setShowGuide] = import_react.useState(false);
	if (isInstalled) return null;
	const handleClick = async () => {
		if (isInstallable) {
			await install();
			return;
		}
		setShowGuide(true);
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
		type: "button",
		onClick: handleClick,
		className: "inline-flex items-center justify-center gap-2 rounded-xl bg-red-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-800 whitespace-nowrap shrink-0 cursor-pointer",
		children: [isIOS ? /* @__PURE__ */ import_jsx_runtime.jsx(Smartphone, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: compact ? "ইনস্টল" : "অ্যাপ ইনস্টল করুন" })]
	}), showGuide && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl border border-slate-200 space-y-4",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
						className: "text-base font-bold text-slate-900",
						children: isIOS ? "আইফোন / আইপ্যাডে ইনস্টল করুন" : "NBDC অ্যাপ ইনস্টল করুন"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => setShowGuide(false),
						className: "rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer",
						"aria-label": "বন্ধ করুন",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-4 w-4" })
					})]
				}),
				isIOS ? /* @__PURE__ */ import_jsx_runtime.jsxs("ol", {
					className: "space-y-2 text-sm text-slate-600 list-decimal list-inside",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: "Safari ব্রাউজারের নিচের Share বাটনে ট্যাপ করুন।" }),
						/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: "নিচে স্ক্রল করে Add to Home Screen নির্বাচন করুন।" }),
						/* @__PURE__ */ import_jsx_runtime.jsx("li", { children: "Add বাটনে ট্যাপ করে অ্যাপটি হোম স্ক্রিনে যুক্ত করুন।" })
					]
				}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("a", {
						href: "https://github.com/zihadbro33-maker/nbdc---blood---donor---club/releases/download/nbdc-latest/NBDC-Blood-Donor-Club.apk",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "w-full inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-red-800",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Android APK ডাউনলোড করুন" })]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-1.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs font-bold text-slate-800",
							children: "অথবা ব্রাউজার থেকে সরাসরি ইনস্টল করুন:"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("ol", {
							className: "space-y-1 text-xs text-slate-600 list-decimal list-inside",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [
									"Chrome ব্রাউজারের উপরের ",
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "⋮" }),
									" মেনুতে ট্যাপ করুন।"
								] }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Install app" }),
									" অথবা ",
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Add to Home screen" }),
									" সিলেক্ট করুন।"
								] }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("li", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Install / Add" }), " ট্যাপ করলেই অ্যাপ চলে আসবে।"] })
							]
						})]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: () => setShowGuide(false),
					className: "w-full rounded-xl border border-slate-300 bg-white py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer",
					children: "বন্ধ করুন"
				})
			]
		})
	})] });
};
// src/firebase/config.ts
var firebaseConfig = {
	apiKey: "AIzaSyDWintXuH26g5rHgOI76gYXBVMh4G8Rcpo",
	authDomain: "nesarabad-blood-donor-club.firebaseapp.com",
	projectId: "nesarabad-blood-donor-club",
	storageBucket: "nesarabad-blood-donor-club.firebasestorage.app",
	messagingSenderId: "982545750125",
	appId: "1:982545750125:web:75fe2bd19a772f4b55c764",
	measurementId: "G-PLJNFW5Z38"
};
var app = getApps().length ? getApp() : initializeApp(firebaseConfig);
var firestoreDatabaseId = "ai-studio-be3dff71-4452-44bf-a79e-2b5a814a10ee";
var auth = getAuth(app);
function createDbInstance() {
	if (typeof window === "undefined") return getFirestore(app, firestoreDatabaseId);
	try {
		return initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) }, firestoreDatabaseId);
	} catch {
		return getFirestore(app, firestoreDatabaseId);
	}
}
var db = createDbInstance();
var storage = getStorage(app);
var functions = getFunctions(app, "asia-south1");
async function getMessagingInstance() {
	if (typeof window === "undefined") return null;
	try {
		if (!await isWindowSupported()) return null;
		return getMessagingInWindow(app);
	} catch {
		return null;
	}
}
var OperationType = /* @__PURE__ */ function(OperationType) {
	OperationType["CREATE"] = "create";
	OperationType["UPDATE"] = "update";
	OperationType["DELETE"] = "delete";
	OperationType["LIST"] = "list";
	OperationType["GET"] = "get";
	OperationType["WRITE"] = "write";
	return OperationType;
}({});
function handleFirestoreError(error, operationType, path) {
	const errInfo = {
		error: error instanceof Error ? error.message : String(error),
		authInfo: {
			userId: auth.currentUser?.uid,
			email: auth.currentUser?.email,
			emailVerified: auth.currentUser?.emailVerified,
			isAnonymous: auth.currentUser?.isAnonymous,
			tenantId: auth.currentUser?.tenantId,
			providerInfo: auth.currentUser?.providerData?.map((provider) => ({
				providerId: provider.providerId,
				email: provider.email
			})) || []
		},
		operationType,
		path
	};
	console.error("Firestore Error: ", JSON.stringify(errInfo));
	throw new Error(JSON.stringify(errInfo));
}
// src/services/firebaseService.ts
var CACHE_PREFIX = "nbdc_cache_v1_";
var CACHE_META_PREFIX = "nbdc_cache_ts_v1_";
function isQuotaError(err) {
	const code = typeof err === "object" && err !== null && "code" in err ? String(err.code) : "";
	const msg = err instanceof Error ? err.message : String(err || "");
	return code === "resource-exhausted" || /quota\s+limit\s+exceeded|resource[-_\s]?exhausted|429/i.test(msg);
}
function readCachedList(key) {
	if (typeof window === "undefined") return [];
	try {
		const raw = localStorage.getItem(`${CACHE_PREFIX}${key}`);
		if (!raw) return [];
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed : [];
	} catch {
		return [];
	}
}
function writeCachedList(key, items) {
	if (typeof window === "undefined") return;
	try {
		localStorage.setItem(`${CACHE_PREFIX}${key}`, JSON.stringify(items));
		localStorage.setItem(`${CACHE_META_PREFIX}${key}`, String(Date.now()));
	} catch {}
}
function readCachedObject(key) {
	if (typeof window === "undefined") return null;
	try {
		const raw = localStorage.getItem(`${CACHE_PREFIX}${key}`);
		return raw ? JSON.parse(raw) : null;
	} catch {
		return null;
	}
}
function writeCachedObject(key, value) {
	if (typeof window === "undefined") return;
	try {
		if (value === null) localStorage.removeItem(`${CACHE_PREFIX}${key}`);
		else localStorage.setItem(`${CACHE_PREFIX}${key}`, JSON.stringify(value));
		localStorage.setItem(`${CACHE_META_PREFIX}${key}`, String(Date.now()));
	} catch {}
}
function isCacheFresh(key, ttlMs) {
	if (typeof window === "undefined") return false;
	try {
		const ts = Number(localStorage.getItem(`${CACHE_META_PREFIX}${key}`) || 0);
		return ts > 0 && Date.now() - ts < ttlMs;
	} catch {
		return false;
	}
}
function invalidateCollectionCache(key) {
	if (typeof window === "undefined") return;
	try {
		localStorage.removeItem(`${CACHE_META_PREFIX}${key}`);
		window.dispatchEvent(new CustomEvent("nbdc:collection-changed", { detail: key }));
	} catch {}
}
async function fetchCollectionSmart(collectionName, orderField, orderDir, maxItems, ttlMs, forceRefresh = false) {
	const cached = readCachedList(collectionName);
	if (!forceRefresh && cached.length > 0 && isCacheFresh(collectionName, ttlMs)) return {
		items: cached,
		fromCache: true,
		quotaExceeded: false,
		permissionDenied: false
	};
	try {
		const q = query(collection(db, collectionName), orderBy(orderField, orderDir), limit(maxItems));
		const items = (await getDocs(q)).docs.map((d) => ({
			id: d.id,
			...d.data()
		}));
		writeCachedList(collectionName, items);
		return {
			items,
			fromCache: false,
			quotaExceeded: false,
			permissionDenied: false
		};
	} catch (error) {
		const quotaExceeded = isQuotaError(error);
		const msg = error instanceof Error ? error.message : String(error || "");
		const permissionDenied = /permission[-_\s]?denied|Missing or insufficient permissions/i.test(msg);
		console.warn(`Firestore fetch (${collectionName}):`, msg);
		return {
			items: cached,
			fromCache: true,
			quotaExceeded,
			permissionDenied
		};
	}
}
async function trackUniqueDailyVisitor() {
	if (typeof window === "undefined") return;
	const now = /* @__PURE__ */ new Date();
	const dateKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
	const sessionKey = `nbdc_visit_recorded_${dateKey}`;
	if (sessionStorage.getItem(sessionKey)) return;
	let visitorId = localStorage.getItem("nbdc_visitor_id");
	if (!visitorId || !/^[a-zA-Z0-9_-]{8,64}$/.test(visitorId)) {
		visitorId = typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID().replace(/-/g, "") : `v_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
		localStorage.setItem("nbdc_visitor_id", visitorId);
	}
	const visitKey = `${dateKey}_${visitorId}`;
	try {
		const visitRef = Ye(db, "visitor_logs", visitKey);
		if (!(await getDoc(visitRef)).exists()) {
			await setDoc(visitRef, {
				date: dateKey,
				visitedAt: (/* @__PURE__ */ new Date()).toISOString()
			});
			await setDoc(Ye(db, "visitor_stats", dateKey), {
				date: dateKey,
				count: increment(1)
			}, { merge: true });
		}
		sessionStorage.setItem(sessionKey, "1");
	} catch {}
}
async function isMobileRegistered(mobile) {
	const normalized = normalizeBdMobile(mobile);
	try {
		return (await getDoc(Ye(db, "donor_phone_index", normalized))).exists();
	} catch (error) {
		handleFirestoreError(error, OperationType.GET, `donor_phone_index/${normalized}`);
	}
}
async function createDonorProfile(params) {
	const normalized = normalizeBdMobile(params.mobile);
	const now = (/* @__PURE__ */ new Date()).toISOString();
	const donorCode = generateDonorCode(params.uid);
	const donorPayload = {
		uid: params.uid,
		donorCode,
		fullName: params.fullName.trim(),
		mobile: normalized,
		bloodGroup: params.bloodGroup,
		address: params.address.trim(),
		previousDonationsCount: params.previousDonationsCount,
		lastDonationDate: params.lastDonationDate || "",
		status: "APPROVED",
		approvedAt: now,
		consentAccepted: params.consentAccepted,
		consentText: params.consentText,
		registeredBy: "SELF",
		createdAt: now,
		updatedAt: now
	};
	try {
		await setDoc(Ye(db, "donors", params.uid), donorPayload);
		await setDoc(Ye(db, "donor_phone_index", normalized), {
			donorId: params.uid,
			uid: params.uid,
			createdAt: now
		});
		await setDoc(Ye(db, "donor_id_cards", donorCode), {
			donorCode,
			donorId: params.uid,
			fullName: donorPayload.fullName,
			bloodGroup: donorPayload.bloodGroup,
			status: "APPROVED",
			totalDonations: donorPayload.previousDonationsCount,
			updatedAt: now
		});
		return {
			id: params.uid,
			...donorPayload
		};
	} catch (error) {
		handleFirestoreError(error, OperationType.CREATE, `donors/${params.uid}`);
	}
}
async function getDonorByUid(uid) {
	try {
		const snap = await getDoc(Ye(db, "donors", uid));
		if (!snap.exists()) return null;
		return {
			id: snap.id,
			...snap.data()
		};
	} catch (error) {
		handleFirestoreError(error, OperationType.GET, `donors/${uid}`);
	}
}
async function updateOwnDonorBasicProfile(uid, fullName, address) {
	try {
		await updateDoc(Ye(db, "donors", uid), {
			fullName: fullName.trim(),
			address: address.trim(),
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, `donors/${uid}`);
	}
}
async function verifyDonorIdCard(donorCode) {
	const clean = donorCode.trim().toUpperCase();
	if (!clean) return null;
	try {
		const snap = await getDoc(Ye(db, "donor_id_cards", clean));
		if (!snap.exists()) return null;
		return snap.data();
	} catch (error) {
		handleFirestoreError(error, OperationType.GET, `donor_id_cards/${clean}`);
	}
}
async function submitDonationUpdateRequest(params) {
	try {
		await addDoc(collection(db, "donation_update_requests"), {
			...params,
			status: "PENDING",
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.CREATE, "donation_update_requests");
	}
}
async function getMyDonationUpdateRequests(uid) {
	try {
		const q = query(collection(db, "donation_update_requests"), where("uid", "==", uid), orderBy("createdAt", "desc"), limit(25));
		return (await getDocs(q)).docs.map((d) => ({
			id: d.id,
			...d.data()
		}));
	} catch (error) {
		handleFirestoreError(error, OperationType.LIST, "donation_update_requests");
	}
}
async function submitBloodRequest(payload) {
	const now = (/* @__PURE__ */ new Date()).toISOString();
	const data = {
		...payload,
		status: "PENDING",
		fbPublished: false,
		createdAt: now,
		updatedAt: now
	};
	try {
		return {
			id: (await addDoc(collection(db, "blood_requests"), data)).id,
			...data
		};
	} catch (error) {
		handleFirestoreError(error, OperationType.CREATE, "blood_requests");
	}
}
var cachedStorageAvailable = null;
async function isStorageBucketReady() {
	if (cachedStorageAvailable !== null) return cachedStorageAvailable;
	if (!firebaseConfig.storageBucket) {
		cachedStorageAvailable = false;
		return false;
	}
	try {
		const controller = new AbortController();
		const timer = setTimeout(() => controller.abort(), 1500);
		const resp = await fetch(`https://firebasestorage.googleapis.com/v0/b/${firebaseConfig.storageBucket}/o`, {
			method: "GET",
			signal: controller.signal
		});
		clearTimeout(timer);
		cachedStorageAvailable = resp.status !== 404;
	} catch {
		cachedStorageAvailable = false;
	}
	return cachedStorageAvailable;
}
function isImageFile(file) {
	if (file.type && file.type.startsWith("image/")) return true;
	return /\.(png|jpe?g|webp|gif|bmp|avif)$/i.test(file.name || "");
}
function readFileAsDataUrl(file) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => {
			if (typeof reader.result === "string") resolve(reader.result);
			else reject(/* @__PURE__ */ new Error("ছবিটি পড়া যায়নি।"));
		};
		reader.onerror = () => reject(/* @__PURE__ */ new Error("ফাইল পড়তে সমস্যা হয়েছে।"));
		reader.readAsDataURL(file);
	});
}
async function loadImageFromFile(file) {
	try {
		const objectUrl = URL.createObjectURL(file);
		try {
			return {
				img: await new Promise((resolve, reject) => {
					const el = new Image();
					el.onload = () => resolve(el);
					el.onerror = () => reject(/* @__PURE__ */ new Error("objectUrl failed"));
					el.src = objectUrl;
				}),
				cleanup: () => URL.revokeObjectURL(objectUrl)
			};
		} catch {
			URL.revokeObjectURL(objectUrl);
		}
	} catch {}
	const rawDataUrl = await readFileAsDataUrl(file);
	return {
		img: await new Promise((resolve, reject) => {
			const el = new Image();
			el.onload = () => resolve(el);
			el.onerror = () => reject(/* @__PURE__ */ new Error("ছবিটি পড়া যায়নি। অনুগ্রহ করে JPG বা PNG ছবি নির্বাচন করুন।"));
			el.src = rawDataUrl;
		}),
		cleanup: () => void 0
	};
}
async function compressImageToDataUrl(file, maxDimension, maxBytes) {
	if (!isImageFile(file)) throw new Error("শুধুমাত্র ছবির ফাইল (JPG/PNG/WebP) আপলোড করা যাবে।");
	const { img, cleanup } = await loadImageFromFile(file);
	try {
		let width = img.naturalWidth || img.width;
		let height = img.naturalHeight || img.height;
		const scale = Math.min(1, maxDimension / Math.max(1, width, height));
		width = Math.max(1, Math.round(width * scale));
		height = Math.max(1, Math.round(height * scale));
		const canvas = document.createElement("canvas");
		const ctx = canvas.getContext("2d");
		if (!ctx) throw new Error("ছবি প্রসেস করা সম্ভব হয়নি।");
		for (let pass = 0; pass < 6; pass++) {
			canvas.width = width;
			canvas.height = height;
			ctx.fillStyle = "#FFFFFF";
			ctx.fillRect(0, 0, width, height);
			ctx.drawImage(img, 0, 0, width, height);
			for (const quality of [
				.82,
				.7,
				.58,
				.45,
				.34,
				.25
			]) {
				const dataUrl = canvas.toDataURL("image/jpeg", quality);
				if (dataUrl.length <= maxBytes) return dataUrl;
			}
			width = Math.max(140, Math.round(width * .72));
			height = Math.max(140, Math.round(height * .72));
		}
		const finalUrl = canvas.toDataURL("image/jpeg", .24);
		if (finalUrl.length > 65e4) throw new Error("ছবিটি অনেক বড়। অনুগ্রহ করে ছোট আকারের ছবি নির্বাচন করুন।");
		return finalUrl;
	} finally {
		cleanup();
	}
}
async function uploadImageToStorage(folder, file, expectedCount = 1) {
	if (await isStorageBucketReady()) try {
		storage.maxUploadRetryTime = 3500;
		const safeName = (file.name || "image.jpg").replace(/[^a-zA-Z0-9._-]/g, "_");
		const storagePath = `${folder}/${Date.now()}_${safeName}`;
		const storageRef = ref(storage, storagePath);
		const uploadTask = uploadBytes(storageRef, file, { contentType: file.type || "image/jpeg" });
		const timeoutTask = new Promise((_, reject) => setTimeout(() => reject(/* @__PURE__ */ new Error("Storage upload timeout")), 6e3));
		await Promise.race([uploadTask, timeoutTask]);
		return {
			url: await getDownloadURL(storageRef),
			path: storagePath
		};
	} catch {
		cachedStorageAvailable = false;
	}
	const countSafe = Math.max(1, expectedCount);
	return {
		url: await compressImageToDataUrl(file, folder === "sliders" ? 1080 : folder === "activities" ? countSafe > 3 ? 640 : 820 : 640, folder === "activities" ? Math.min(18e4, Math.floor(62e4 / countSafe)) : folder === "sliders" ? 38e4 : 22e4),
		path: ""
	};
}
async function deleteStorageFile(storagePath) {
	if (!storagePath) return;
	try {
		await deleteObject(ref(storage, storagePath));
	} catch {}
}
async function registerFcmToken(uid) {
	if (!await getMessagingInstance() || typeof Notification === "undefined") return null;
	if (await Notification.requestPermission() !== "granted") return null;
	return null;
}
async function listenForegroundMessages(onReceive) {
	const messaging = await getMessagingInstance();
	if (!messaging) return () => {};
	return onMessage(messaging, (payload) => {
		onReceive(payload.notification?.title || "NBDC বার্তা", payload.notification?.body || "");
	});
}
async function triggerBroadcastPushNotification(payload) {
	try {
		return (await httpsCallable(functions, "sendAdminBroadcastNotification")(payload)).data;
	} catch {
		return { ok: false };
	}
}
async function fetchAdminProfile(uid) {
	try {
		const snap = await getDoc(Ye(db, "admins", uid));
		if (!snap.exists()) return null;
		return snap.data();
	} catch (error) {
		handleFirestoreError(error, OperationType.GET, `admins/${uid}`);
	}
}
function mergeDeviceIntoList(existingDevices, incoming) {
	const rawList = Array.isArray(existingDevices) ? [...existingDevices] : [];
	const seen = /* @__PURE__ */ new Set();
	const list = [];
	for (const d of rawList) {
		const id = d.deviceId || "default";
		if (!seen.has(id)) {
			seen.add(id);
			list.push(d);
		}
	}
	const targetId = incoming.deviceId || "default";
	const idx = list.findIndex((d) => (d.deviceId || "default") === targetId);
	const now = incoming.loginTime || (/* @__PURE__ */ new Date()).toISOString();
	if (idx >= 0) {
		const prev = list[idx];
		list[idx] = {
			...prev,
			...incoming,
			deviceId: targetId,
			customName: prev.customName || incoming.customName || "",
			firstLoginTime: prev.firstLoginTime || prev.loginTime || now,
			lastSeenTime: now,
			approved: true
		};
	} else list.unshift({
		...incoming,
		deviceId: targetId,
		customName: incoming.customName || "",
		firstLoginTime: now,
		lastSeenTime: now,
		approved: true
	});
	return list.sort((a, b) => {
		const aPending = a.approved === false ? 1 : 0;
		const bPending = b.approved === false ? 1 : 0;
		if (aPending !== bPending) return bPending - aPending;
		return (b.lastSeenTime || b.loginTime || "").localeCompare(a.lastSeenTime || a.loginTime || "");
	}).slice(0, 30);
}
function subscribeAdminProfile(uid, onData) {
	return onSnapshot(Ye(db, "admins", uid), (snap) => {
		if (!snap.exists()) {
			onData(null);
			return;
		}
		onData(snap.data());
	}, (error) => {
		console.warn("Admin profile listener:", error.message);
	});
}
async function approveAdminDevice(uid, deviceId) {
	const refDoc = Ye(db, "admins", uid);
	const snap = await getDoc(refDoc);
	if (!snap.exists()) return [];
	const data = snap.data();
	const updated = (Array.isArray(data.devices) ? [...data.devices] : []).map((d) => d.deviceId === deviceId ? {
		...d,
		approved: true
	} : d);
	await updateDoc(refDoc, {
		devices: updated,
		updatedAt: (/* @__PURE__ */ new Date()).toISOString()
	});
	return updated;
}
async function upsertOwnerAdminOnLogin(params) {
	const now = (/* @__PURE__ */ new Date()).toISOString();
	const refDoc = Ye(db, "admins", params.uid);
	const existing = await getDoc(refDoc);
	const allPerms = [
		"donors",
		"requests",
		"committee",
		"activities",
		"gallery",
		"emergency",
		"notifications",
		"analytics",
		"logs"
	];
	if (existing.exists()) {
		const current = existing.data();
		const mergedDevices = mergeDeviceIntoList(current.devices, params.deviceInfo);
		await updateDoc(refDoc, {
			role: "OWNER",
			permissions: allPerms,
			active: true,
			lastDeviceInfo: params.deviceInfo,
			devices: mergedDevices,
			updatedAt: now
		});
		return {
			...current,
			role: "OWNER",
			permissions: allPerms,
			active: true,
			lastDeviceInfo: params.deviceInfo,
			devices: mergedDevices,
			updatedAt: now
		};
	}
	const initialDevices = mergeDeviceIntoList([], params.deviceInfo);
	const newAdmin = {
		uid: params.uid,
		email: params.email,
		displayName: "মূল অ্যাডমিন (Owner)",
		role: "OWNER",
		permissions: allPerms,
		active: true,
		lastDeviceInfo: params.deviceInfo,
		devices: initialDevices,
		createdAt: now,
		updatedAt: now
	};
	await setDoc(refDoc, newAdmin);
	return newAdmin;
}
async function renameAdminDevice(uid, deviceId, customName) {
	const refDoc = Ye(db, "admins", uid);
	const snap = await getDoc(refDoc);
	if (!snap.exists()) return [];
	const data = snap.data();
	const updated = (Array.isArray(data.devices) ? [...data.devices] : []).map((d) => d.deviceId === deviceId ? {
		...d,
		customName: customName.trim()
	} : d);
	await updateDoc(refDoc, {
		devices: updated,
		updatedAt: (/* @__PURE__ */ new Date()).toISOString()
	});
	return updated;
}
async function removeAdminDevice(uid, deviceId) {
	const refDoc = Ye(db, "admins", uid);
	const snap = await getDoc(refDoc);
	if (!snap.exists()) return [];
	const data = snap.data();
	const updated = (Array.isArray(data.devices) ? [...data.devices] : []).filter((d) => d.deviceId !== deviceId);
	await updateDoc(refDoc, {
		devices: updated,
		updatedAt: (/* @__PURE__ */ new Date()).toISOString()
	});
	return updated;
}
async function updateAdminDisplayName(uid, displayName) {
	try {
		await updateDoc(Ye(db, "admins", uid), {
			displayName: displayName.trim(),
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, `admins/${uid}`);
	}
}
async function recordAdminDeviceLogin(uid, deviceInfo) {
	try {
		const refDoc = Ye(db, "admins", uid);
		const snap = await getDoc(refDoc);
		const mergedDevices = mergeDeviceIntoList(snap.exists() ? snap.data().devices ?? [] : [], deviceInfo);
		await updateDoc(refDoc, {
			lastDeviceInfo: deviceInfo,
			devices: mergedDevices,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		});
	} catch {}
}
async function writeAdminLog(params) {
	try {
		await addDoc(collection(db, "admin_logs"), {
			...params,
			timestamp: (/* @__PURE__ */ new Date()).toISOString()
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.CREATE, "admin_logs");
	}
}
async function fetchAllDonorsAdmin() {
	try {
		const q = query(collection(db, "donors"), orderBy("createdAt", "desc"), limit(500));
		return (await getDocs(q)).docs.map((d) => ({
			id: d.id,
			...d.data()
		}));
	} catch (error) {
		handleFirestoreError(error, OperationType.LIST, "donors");
	}
}
async function adminCreateDonor(params) {
	const normalized = normalizeBdMobile(params.mobile);
	if (await isMobileRegistered(normalized)) throw new Error("এই মোবাইল নম্বর দিয়ে ইতোমধ্যে একজন রক্তদাতা নিবন্ধিত আছেন।");
	const now = (/* @__PURE__ */ new Date()).toISOString();
	const id = `manual_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
	const donorCode = generateDonorCode(id);
	const payload = {
		uid: id,
		donorCode,
		fullName: params.fullName.trim(),
		mobile: normalized,
		bloodGroup: params.bloodGroup,
		address: params.address.trim(),
		dateOfBirth: params.dateOfBirth,
		previousDonationsCount: params.previousDonationsCount,
		lastDonationDate: params.lastDonationDate || "",
		status: "APPROVED",
		consentAccepted: true,
		consentText: "অ্যাডমিন কর্তৃক সরাসরি নিবন্ধিত ও যাচাইকৃত।",
		registeredBy: "ADMIN",
		createdAt: now,
		updatedAt: now,
		approvedBy: params.adminUid,
		approvedAt: now
	};
	try {
		await setDoc(Ye(db, "donors", id), payload);
		await setDoc(Ye(db, "donor_phone_index", normalized), {
			donorId: id,
			uid: id,
			createdAt: now
		});
		await setDoc(Ye(db, "donor_id_cards", donorCode), {
			donorCode,
			donorId: id,
			fullName: payload.fullName,
			bloodGroup: payload.bloodGroup,
			status: "APPROVED",
			totalDonations: payload.previousDonationsCount,
			updatedAt: now
		});
		await writeAdminLog({
			adminId: params.adminUid,
			adminDisplayName: params.adminName,
			action: "MANUAL_DONOR_REGISTER",
			targetId: id,
			details: `${payload.fullName} (${payload.bloodGroup}) - ম্যানুয়াল নিবন্ধন`
		});
		return {
			id,
			...payload
		};
	} catch (error) {
		handleFirestoreError(error, OperationType.CREATE, `donors/${id}`);
	}
}
async function adminUpdateDonorStatus(params) {
	const now = (/* @__PURE__ */ new Date()).toISOString();
	try {
		await updateDoc(Ye(db, "donors", params.donor.id), {
			status: params.status,
			updatedAt: now,
			...params.status === "APPROVED" ? {
				approvedBy: params.adminUid,
				approvedAt: now
			} : {}
		});
		await setDoc(Ye(db, "donor_id_cards", params.donor.donorCode), {
			donorCode: params.donor.donorCode,
			donorId: params.donor.id,
			fullName: params.donor.fullName,
			bloodGroup: params.donor.bloodGroup,
			status: params.status,
			totalDonations: params.donor.previousDonationsCount,
			updatedAt: now
		}, { merge: true });
		await writeAdminLog({
			adminId: params.adminUid,
			adminDisplayName: params.adminName,
			action: `DONOR_STATUS_${params.status}`,
			targetId: params.donor.id,
			details: `${params.donor.fullName} (${params.donor.donorCode}) -> ${params.status}`
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, `donors/${params.donor.id}`);
	}
}
async function adminUpdateDonorDetails(params) {
	const now = (/* @__PURE__ */ new Date()).toISOString();
	try {
		await updateDoc(Ye(db, "donors", params.donor.id), {
			...params.updates,
			updatedAt: now
		});
		if (params.donor.status === "APPROVED") await setDoc(Ye(db, "donor_id_cards", params.donor.donorCode), {
			donorCode: params.donor.donorCode,
			donorId: params.donor.id,
			fullName: params.updates.fullName ?? params.donor.fullName,
			bloodGroup: params.updates.bloodGroup ?? params.donor.bloodGroup,
			status: params.donor.status,
			totalDonations: params.updates.previousDonationsCount ?? params.donor.previousDonationsCount,
			updatedAt: now
		}, { merge: true });
		await writeAdminLog({
			adminId: params.adminUid,
			adminDisplayName: params.adminName,
			action: params.actionLabel,
			targetId: params.donor.id,
			details: `${params.donor.fullName} — আপডেট: ${Object.keys(params.updates).join(", ")}`
		});
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, `donors/${params.donor.id}`);
	}
}
async function fetchPendingDonationUpdates() {
	try {
		const q = query(collection(db, "donation_update_requests"), orderBy("createdAt", "desc"), limit(100));
		return (await getDocs(q)).docs.map((d) => ({
			id: d.id,
			...d.data()
		}));
	} catch (error) {
		handleFirestoreError(error, OperationType.LIST, "donation_update_requests");
	}
}
async function adminModerateDonationUpdate(params) {
	const now = (/* @__PURE__ */ new Date()).toISOString();
	await updateDoc(Ye(db, "donation_update_requests", params.request.id), {
		status: params.decision,
		reviewedBy: params.adminUid,
		updatedAt: now
	});
	if (params.decision === "APPROVED") {
		const donorSnap = await getDoc(Ye(db, "donors", params.request.donorId));
		if (donorSnap.exists()) {
			const donor = {
				id: donorSnap.id,
				...donorSnap.data()
			};
			const newCount = (donor.previousDonationsCount || 0) + 1;
			await updateDoc(Ye(db, "donors", donor.id), {
				previousDonationsCount: newCount,
				lastDonationDate: params.request.donationDate,
				updatedAt: now
			});
			await setDoc(Ye(db, "donor_id_cards", donor.donorCode), {
				totalDonations: newCount,
				updatedAt: now
			}, { merge: true });
		}
	}
	await writeAdminLog({
		adminId: params.adminUid,
		adminDisplayName: params.adminName,
		action: `DONATION_HISTORY_${params.decision}`,
		targetId: params.request.id,
		details: `${params.request.donorName} (${params.request.donationDate}) -> ${params.decision}`
	});
}
async function fetchAllBloodRequestsAdmin() {
	try {
		const q = query(collection(db, "blood_requests"), orderBy("createdAt", "desc"), limit(200));
		return (await getDocs(q)).docs.map((d) => ({
			id: d.id,
			...d.data()
		}));
	} catch (error) {
		handleFirestoreError(error, OperationType.LIST, "blood_requests");
	}
}
async function adminUpdateBloodRequest(params) {
	try {
		await updateDoc(Ye(db, "blood_requests", params.requestId), {
			...params.updates,
			updatedAt: (/* @__PURE__ */ new Date()).toISOString()
		});
		await writeAdminLog({
			adminId: params.adminUid,
			adminDisplayName: params.adminName,
			action: params.action,
			targetId: params.requestId,
			details: `${params.requestCode} — ${JSON.stringify(params.updates)}`
		}).catch(() => void 0);
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, `blood_requests/${params.requestId}`);
	}
}
async function notifyBloodRequestApproved(params) {
	const notifDocId = `req_appr_${params.request.id}`.replace(/[^a-zA-Z0-9_-]/g, "_");
	try {
		await setDoc(Ye(db, "notifications", notifDocId), {
			title: `রক্তের আবেদন অনুমোদিত হয়েছে (${params.request.bloodGroup} · ${params.request.requestCode})`,
			message: BLOOD_REQUEST_APPROVED_MESSAGE,
			audience: params.request.requesterUid && params.request.requesterUid !== "public" ? "USER" : "ALL",
			targetUid: params.request.requesterUid || "",
			requestId: params.request.id,
			requestCode: params.request.requestCode,
			category: "BLOOD_REQUEST",
			sentBy: params.adminUid,
			sentByName: params.adminName,
			createdAt: (/* @__PURE__ */ new Date()).toISOString()
		});
	} catch (err) {
		console.warn("Could not write approval notification:", err);
	}
}
async function fetchAdminLogs() {
	try {
		const q = query(collection(db, "admin_logs"), orderBy("timestamp", "desc"), limit(150));
		return (await getDocs(q)).docs.map((d) => ({
			id: d.id,
			...d.data()
		}));
	} catch (error) {
		handleFirestoreError(error, OperationType.LIST, "admin_logs");
	}
}
async function fetchVisitorStats() {
	try {
		const q = query(collection(db, "visitor_stats"), orderBy("date", "desc"), limit(90));
		return (await getDocs(q)).docs.map((d) => d.data());
	} catch (error) {
		handleFirestoreError(error, OperationType.LIST, "visitor_stats");
	}
}
async function adminAddDoc(colName, data, logMeta) {
	const refDoc = await addDoc(collection(db, colName), data);
	invalidateCollectionCache(colName);
	await writeAdminLog({
		adminId: logMeta.adminId,
		adminDisplayName: logMeta.adminDisplayName,
		action: logMeta.action,
		targetId: refDoc.id,
		details: logMeta.details
	}).catch(() => void 0);
	return refDoc.id;
}
async function adminUpdateDoc(colName, docId, data, logMeta) {
	await updateDoc(Ye(db, colName, docId), data);
	invalidateCollectionCache(colName);
	await writeAdminLog({
		adminId: logMeta.adminId,
		adminDisplayName: logMeta.adminDisplayName,
		action: logMeta.action,
		targetId: docId,
		details: logMeta.details
	}).catch(() => void 0);
}
async function adminDeleteDoc(colName, docId, logMeta) {
	await deleteDoc(Ye(db, colName, docId));
	invalidateCollectionCache(colName);
	await writeAdminLog({
		adminId: logMeta.adminId,
		adminDisplayName: logMeta.adminDisplayName,
		action: logMeta.action,
		targetId: docId,
		details: logMeta.details
	}).catch(() => void 0);
}
async function fetchAdminNotifications() {
	try {
		const q = query(collection(db, "admin_notifications"), orderBy("createdAt", "desc"), limit(100));
		return (await getDocs(q)).docs.map((d) => ({
			id: d.id,
			...d.data()
		}));
	} catch (error) {
		handleFirestoreError(error, OperationType.LIST, "admin_notifications");
	}
}
async function markAdminNotificationRead(alertId) {
	try {
		await updateDoc(Ye(db, "admin_notifications", alertId), { read: true });
	} catch (error) {
		handleFirestoreError(error, OperationType.UPDATE, `admin_notifications/${alertId}`);
	}
}
async function checkAndNotifyThreeMonthEligibleDonors(params) {
	const newlyEligible = [];
	for (const d of params.donors) {
		if (d.status !== "APPROVED") continue;
		if (!d.lastDonationDate) continue;
		if (d.eligibilityNotifiedForDate === d.lastDonationDate) continue;
		if (getThreeMonthEligibility(d.lastDonationDate).threeMonthsPassed) newlyEligible.push(d);
	}
	if (newlyEligible.length === 0) return [];
	const nowIso = (/* @__PURE__ */ new Date()).toISOString();
	for (const donor of newlyEligible.slice(0, 20)) {
		const alertId = `${donor.id}_${donor.lastDonationDate}`.replace(/[^a-zA-Z0-9_-]/g, "_");
		await setDoc(Ye(db, "admin_notifications", alertId), {
			type: "THREE_MONTH_ELIGIBLE",
			donorId: donor.id,
			donorCode: donor.donorCode,
			donorName: donor.fullName,
			bloodGroup: donor.bloodGroup,
			mobile: donor.mobile,
			lastDonationDate: donor.lastDonationDate,
			title: `৩ মাস পূর্ণ: ${donor.fullName} (${donor.bloodGroup})`,
			message: `${donor.fullName} (${donor.bloodGroup}, মোবাইল: ${donor.mobile})-এর সর্বশেষ রক্তদানের (${donor.lastDonationDate}) ৩ মাস পূর্ণ হয়েছে এবং তিনি পুনরায় রক্তদানের জন্য প্রস্তুত।`,
			read: false,
			createdAt: nowIso
		}, { merge: true });
		await updateDoc(Ye(db, "donors", donor.id), { eligibilityNotifiedForDate: donor.lastDonationDate });
	}
	const preview = newlyEligible.slice(0, 3).map((x) => `${x.fullName} (${x.bloodGroup})`).join(", ");
	await triggerBroadcastPushNotification({
		title: `${newlyEligible.length} জন রক্তদাতার ৩ মাস পূর্ণ হয়েছে`,
		message: `${preview} — পুনরায় রক্তদানের জন্য প্রস্তুত।`,
		audience: "ADMINS",
		category: "ELIGIBILITY_READY"
	});
	await writeAdminLog({
		adminId: params.adminUid,
		adminDisplayName: params.adminName,
		action: "THREE_MONTH_ELIGIBILITY_ALERT",
		targetId: newlyEligible[0].id,
		details: `${newlyEligible.length} জন রক্তদাতার ৩ মাস পূর্ণ হওয়ার এলার্ট তৈরি (${preview})`
	});
	return newlyEligible;
}
async function bootstrapOfficialNbdcContent(params) {
	const now = (/* @__PURE__ */ new Date()).toISOString();
	let addedCommittee = false;
	let addedFaqs = false;
	if ((await getDocs(query(collection(db, "committee_members"), limit(1)))).empty) {
		await setDoc(Ye(db, "committee_members", "founder_fazle_rabbi_navel"), {
			name: "ফজলে রাব্বি নাভেল (Fazle Rabbi Navel)",
			position: "প্রতিষ্ঠাতা (Founder)",
			category: "FOUNDER",
			photoUrl: "",
			bloodGroup: "",
			contact: "",
			order: 1,
			active: true,
			updatedAt: now
		});
		addedCommittee = true;
	}
	if ((await getDocs(query(collection(db, "faqs"), limit(1)))).empty) {
		const defaults = [
			{
				topic: "ELIGIBILITY",
				question: "কে কে রক্তদান করতে পারবেন?",
				answer: "১৮ থেকে ৬০ বছর বয়সী যেকোনো সুস্থ মানুষ, যাঁর ওজন কমপক্ষে ৫০ কেজি এবং হিমোগ্লোবিন স্বাভাবিক মাত্রায় রয়েছে, তিনি প্রতি ৩ মাস (৯০ দিন) পরপর নিরাপদে রক্তদান করতে পারবেন।",
				reviewedNote: "চিকিৎসক ও স্বাস্থ্যকর্মী দ্বারা পর্যালোচিত",
				order: 1
			},
			{
				topic: "BENEFITS",
				question: "নিয়মিত রক্তদানের স্বাস্থ্য উপকারিতা কী?",
				answer: "রক্তদান করলে শরীরের অস্থিমজ্জা নতুন রক্তকণিকা তৈরিতে উদ্দীপ্ত হয়, অতিরিক্ত আয়রন জমা হওয়ার ঝুঁকি কমে এবং রক্তদানের পূর্বে বিনামূল্যে রক্তচাপ ও প্রাথমিক স্বাস্থ্য পরীক্ষা সম্পন্ন হয়।",
				reviewedNote: "চিকিৎসক ও স্বাস্থ্যকর্মী দ্বারা পর্যালোচিত",
				order: 2
			},
			{
				topic: "MYTHS",
				question: "রক্তদান করলে কি শরীর দুর্বল হয়ে যায়?",
				answer: "না। একজন সুস্থ মানুষের শরীরে প্রায় ৫–৬ লিটার রক্ত থাকে এবং প্রতিবার মাত্র ৩৫০–৪৫০ মি.লি. রক্ত সংগ্রহ করা হয়। ২৪–৪৮ ঘণ্টার মধ্যেই শরীরের তরল অংশ এবং কয়েক সপ্তাহের মধ্যে রক্তকণিকা সম্পূর্ণ স্বাভাবিক হয়ে যায়।",
				reviewedNote: "চিকিৎসক ও স্বাস্থ্যকর্মী দ্বারা পর্যালোচিত",
				order: 3
			},
			{
				topic: "SAFETY",
				question: "রক্তদানের আগে ও পরে কী কী সতর্কতা অবলম্বন করবেন?",
				answer: "রক্তদানের আগে পর্যাপ্ত পানি পান ও হালকা পুষ্টিকর খাবার গ্রহণ করুন। সম্পূর্ণ জীবাণুমুক্ত ও নতুন ডিসপোজেবল সিরিঞ্জ ব্যবহার নিশ্চিত করুন এবং রক্তদানের পর অন্তত ১৫–২০ মিনিট বিশ্রাম নিন।",
				reviewedNote: "চিকিৎসক ও স্বাস্থ্যকর্মী দ্বারা পর্যালোচিত",
				order: 4
			},
			{
				topic: "FAQ",
				question: "নেছারাবাদ ব্লাড ডোনার ক্লাব কি রক্তের বিনিময়ে কোনো টাকা নেয়?",
				answer: "কখনোই না। নেছারাবাদ ব্লাড ডোনার ক্লাব একটি সম্পূর্ণ অরাজনৈতিক, অলাভজনক ও স্বেচ্ছাসেবী সংগঠন। রক্ত ম্যানেজ করে দেওয়ার জন্য এক পয়সাও নেওয়া হয় না। কেউ অগ্রিম টাকা চাইলে বুঝবেন সে প্রতারক।",
				reviewedNote: "NBDC অফিশিয়াল নীতিমালা",
				order: 5
			}
		];
		for (let i = 0; i < defaults.length; i += 1) await setDoc(Ye(db, "faqs", `nbdc_faq_${i + 1}`), defaults[i]);
		addedFaqs = true;
	}
	if (addedCommittee || addedFaqs) await writeAdminLog({
		adminId: params.adminUid,
		adminDisplayName: params.adminName,
		action: "BOOTSTRAP_OFFICIAL_CONTENT",
		targetId: "system",
		details: `অফিশিয়াল প্রাথমিক তথ্য সংযুক্ত (কমিটি: ${addedCommittee}, প্রশ্নোত্তর: ${addedFaqs})`
	});
	return {
		addedCommittee,
		addedFaqs
	};
}
async function fetchAppUpdateConfigSmart(ttlMs = 18e5, forceRefresh = false) {
	const cached = readCachedObject(APP_UPDATE_DOC_ID);
	if (!forceRefresh && isCacheFresh("app_update_config", ttlMs)) return {
		config: cached,
		quotaExceeded: false
	};
	try {
		const snap = await getDoc(Ye(db, "announcements", APP_UPDATE_DOC_ID));
		if (!snap.exists()) {
			writeCachedObject(APP_UPDATE_DOC_ID, null);
			return {
				config: null,
				quotaExceeded: false
			};
		}
		const data = snap.data();
		const latestVersionCode = Number(data.latestVersionCode ?? 6);
		const parsed = {
			latestVersionCode: Number.isFinite(latestVersionCode) ? latestVersionCode : 6,
			latestVersionName: String(data.latestVersionName || "1.5"),
			apkUrl: safeExternalHttpUrl(data.apkUrl || "https://github.com/zihadbro33-maker/nbdc---blood---donor---club/releases/download/nbdc-latest/NBDC-Blood-Donor-Club.apk"),
			forceUpdate: Boolean(data.forceUpdate),
			title: String(data.title || "অ্যাপ আপডেট করুন"),
			message: String(data.message || "নতুন ফিচার ও উন্নয়ন পেতে এখনই অ্যাপটি আপডেট করুন। আপডেট না করা পর্যন্ত অ্যাপ ব্যবহার করা যাবে না।"),
			updatedAt: String(data.updatedAt || "")
		};
		writeCachedObject(APP_UPDATE_DOC_ID, parsed);
		return {
			config: parsed,
			quotaExceeded: false
		};
	} catch (error) {
		console.warn("App update config fetch:", error instanceof Error ? error.message : String(error));
		return {
			config: cached,
			quotaExceeded: isQuotaError(error)
		};
	}
}
async function saveAppUpdateConfig(config, logMeta) {
	const now = (/* @__PURE__ */ new Date()).toISOString();
	const payload = {
		latestVersionCode: Math.max(1, Math.round(Number(config.latestVersionCode) || 6)),
		latestVersionName: (config.latestVersionName || "1.5").trim(),
		apkUrl: safeExternalHttpUrl(config.apkUrl),
		forceUpdate: Boolean(config.forceUpdate),
		title: (config.title || "অ্যাপ আপডেট করুন").trim(),
		message: (config.message || "").trim(),
		updatedAt: now
	};
	try {
		await setDoc(Ye(db, "announcements", APP_UPDATE_DOC_ID), {
			...payload,
			priority: "URGENT",
			active: false,
			kind: "APP_UPDATE_CONFIG",
			createdAt: now
		});
		writeCachedObject(APP_UPDATE_DOC_ID, payload);
		invalidateCollectionCache("announcements");
		if (logMeta) await writeAdminLog({
			adminId: logMeta.adminId,
			adminDisplayName: logMeta.adminName,
			action: "APP_UPDATE_CONFIG_SAVE",
			targetId: APP_UPDATE_DOC_ID,
			details: `ভার্সন v${payload.latestVersionName} (Code: ${payload.latestVersionCode}), ফোর্স আপডেট: ${payload.forceUpdate ? "চালু" : "বন্ধ"}`
		}).catch(() => void 0);
		return payload;
	} catch (error) {
		handleFirestoreError(error, OperationType.WRITE, `announcements/${APP_UPDATE_DOC_ID}`);
	}
}
// src/context/NBDCContext.tsx
var NBDCContext = import_react.createContext(null);
var NBDCProvider = ({ children }) => {
	const [authReady, setAuthReady] = import_react.useState(false);
	const [user, setUser] = import_react.useState(null);
	const [donorProfile, setDonorProfile] = import_react.useState(null);
	const [donorLoading, setDonorLoading] = import_react.useState(false);
	const [adminUser, setAdminUser] = import_react.useState(null);
	const [adminOtpToken, setAdminOtpToken] = import_react.useState(null);
	const [activeSection, setActiveSection] = import_react.useState("home");
	const [adminMode, setAdminMode] = import_react.useState(false);
	const [connectionStatus] = import_react.useState(null);
	const [sliders, setSliders] = import_react.useState(() => readCachedList("sliders"));
	const [committee, setCommittee] = import_react.useState(() => readCachedList("committee_members"));
	const [activities, setActivities] = import_react.useState(() => readCachedList("activities"));
	const [emergencyContacts, setEmergencyContacts] = import_react.useState(() => readCachedList("emergency_contacts"));
	const [faqs, setFaqs] = import_react.useState(() => readCachedList("faqs"));
	const [announcements, setAnnouncements] = import_react.useState(() => readCachedList("announcements").filter((a) => a.id !== APP_UPDATE_DOC_ID));
	const [appUpdateConfig, setAppUpdateConfig] = import_react.useState(() => readCachedObject(APP_UPDATE_DOC_ID));
	const [notifications, setNotifications] = import_react.useState(() => readCachedList("notifications"));
	const [dataQuotaExceeded, setDataQuotaExceeded] = import_react.useState(false);
	const [toastMessage, setToastMessage] = import_react.useState(null);
	const showToast = (title, body) => {
		setToastMessage({
			title,
			body
		});
	};
	const dismissToast = () => setToastMessage(null);
	import_react.useEffect(() => {
		if (!toastMessage) return;
		const t = setTimeout(() => setToastMessage(null), 6e3);
		return () => clearTimeout(t);
	}, [toastMessage]);
	import_react.useEffect(() => {
		let unsubFcm = () => {};
		let cancelled = false;
		const timer = window.setTimeout(() => {
			if (cancelled) return;
			trackUniqueDailyVisitor();
			listenForegroundMessages((title, body) => {
				showToast(title, body);
			}).then((unsub) => {
				if (cancelled) unsub();
				else unsubFcm = unsub;
			});
		}, 1500);
		return () => {
			cancelled = true;
			window.clearTimeout(timer);
			unsubFcm();
		};
	}, []);
	const HOME_TTL_MS = 9e5;
	const STATIC_TTL_MS = 72e5;
	const loadHomeData = async (force = false) => {
		const [sliderRes, annRes, notifRes, updateRes] = await Promise.all([
			fetchCollectionSmart("sliders", "order", "asc", 20, HOME_TTL_MS, force),
			fetchCollectionSmart("announcements", "createdAt", "desc", 20, HOME_TTL_MS, force),
			fetchCollectionSmart("notifications", "createdAt", "desc", 50, HOME_TTL_MS, force),
			fetchAppUpdateConfigSmart(18e5, force)
		]);
		setSliders(sliderRes.items);
		setAnnouncements(annRes.items.filter((a) => a.id !== APP_UPDATE_DOC_ID));
		setNotifications(notifRes.items);
		setAppUpdateConfig(updateRes.config);
		setDataQuotaExceeded(sliderRes.quotaExceeded || annRes.quotaExceeded || notifRes.quotaExceeded || updateRes.quotaExceeded);
	};
	const loadSectionData = async (section, force = false) => {
		if (section === "committee" || section === "admin") {
			const res = await fetchCollectionSmart("committee_members", "order", "asc", 100, STATIC_TTL_MS, force);
			setCommittee(res.items);
			if (res.quotaExceeded) setDataQuotaExceeded(true);
		}
		if (section === "activities" || section === "gallery" || section === "admin") {
			const res = await fetchCollectionSmart("activities", "date", "desc", 50, STATIC_TTL_MS, force);
			setActivities(res.items);
			if (res.quotaExceeded) setDataQuotaExceeded(true);
		}
		if (section === "emergency" || section === "admin") {
			const res = await fetchCollectionSmart("emergency_contacts", "order", "asc", 100, STATIC_TTL_MS, force);
			setEmergencyContacts(res.items);
			if (res.quotaExceeded) setDataQuotaExceeded(true);
		}
		if (section === "faq" || section === "admin") {
			const res = await fetchCollectionSmart("faqs", "order", "asc", 50, STATIC_TTL_MS, force);
			setFaqs(res.items);
			if (res.quotaExceeded) setDataQuotaExceeded(true);
		}
	};
	const refreshPublicData = async () => {
		await Promise.all([loadHomeData(true), loadSectionData("admin", true)]);
	};
	import_react.useEffect(() => {
		loadHomeData(false);
	}, []);
	import_react.useEffect(() => {
		const onChanged = (e) => {
			const col = e.detail;
			if (col === "sliders" || col === "announcements" || col === "notifications") loadHomeData(true);
			else if (col === "committee_members") loadSectionData("committee", true);
			else if (col === "activities") loadSectionData("activities", true);
			else if (col === "emergency_contacts") loadSectionData("emergency", true);
			else if (col === "faqs") loadSectionData("faq", true);
		};
		window.addEventListener("nbdc:collection-changed", onChanged);
		return () => window.removeEventListener("nbdc:collection-changed", onChanged);
	}, []);
	import_react.useEffect(() => {
		if (adminMode) {
			loadSectionData("admin", false);
			return;
		}
		if (activeSection === "committee" || activeSection === "activities" || activeSection === "gallery" || activeSection === "emergency" || activeSection === "faq") loadSectionData(activeSection, false);
	}, [activeSection, adminMode]);
	const refreshDonorProfile = async () => {
		const uid = auth.currentUser?.uid;
		if (!uid) {
			setDonorProfile(null);
			return;
		}
		setDonorLoading(true);
		try {
			const profile = await getDonorByUid(uid);
			setDonorProfile(profile);
		} catch {
			setDonorProfile(null);
		} finally {
			setDonorLoading(false);
		}
	};
	const syncFirebaseUserSession = (firebaseUser) => {
		setUser(firebaseUser);
		setAuthReady(true);
		if (!firebaseUser) {
			setDonorProfile(null);
			setDonorLoading(false);
			setAdminUser(null);
			setAdminOtpToken(null);
			setAdminMode(false);
			return;
		}
		setDonorLoading(true);
		getDonorByUid(firebaseUser.uid).then((donor) => setDonorProfile(donor)).catch(() => setDonorProfile(null)).finally(() => setDonorLoading(false));
		if (firebaseUser.email && firebaseUser.emailVerified) {
			if (firebaseUser.email.toLowerCase() === "nesarabadblooddonorclub2017@gmail.com") {
				const ownerFallback = {
					uid: firebaseUser.uid,
					email: firebaseUser.email,
					displayName: "মূল অ্যাডমিন (Owner)",
					role: "OWNER",
					permissions: [
						"donors",
						"requests",
						"committee",
						"activities",
						"gallery",
						"emergency",
						"notifications",
						"analytics",
						"logs"
					],
					active: true,
					devices: [],
					createdAt: (/* @__PURE__ */ new Date()).toISOString(),
					updatedAt: (/* @__PURE__ */ new Date()).toISOString()
				};
				setAdminUser((prev) => prev || ownerFallback);
				setAdminMode(true);
				collectClientDeviceInfoAsync().then((detectedDevice) => upsertOwnerAdminOnLogin({
					uid: firebaseUser.uid,
					email: firebaseUser.email,
					deviceInfo: detectedDevice
				})).then((savedOwner) => setAdminUser(savedOwner)).catch(() => {});
			} else fetchAdminProfile(firebaseUser.uid).then((admin) => {
				if (admin && admin.active) {
					setAdminUser(admin);
					setAdminMode(true);
				} else setAdminUser(null);
			}).catch(() => setAdminUser(null));
		} else setAdminUser(null);
	};
	const refreshCurrentUser = async () => {
		if (!auth.currentUser) return;
		await auth.currentUser.reload();
		syncFirebaseUserSession(auth.currentUser);
	};
	import_react.useEffect(() => {
		return onAuthStateChanged(auth, (firebaseUser) => {
			syncFirebaseUserSession(firebaseUser);
		});
	}, []);
	import_react.useEffect(() => {
		const adminUid = user?.uid;
		const isAdminEmail = Boolean(user?.emailVerified) && user?.email?.toLowerCase() === "nesarabadblooddonorclub2017@gmail.com";
		if (!adminUid || !isAdminEmail && !adminUser) return;
		return subscribeAdminProfile(adminUid, (fresh) => {
			if (fresh) setAdminUser(fresh);
		});
	}, [
		user?.uid,
		user?.email,
		user?.emailVerified
	]);
	const logout = async () => {
		const currentUser = auth.currentUser;
		if (currentUser && (currentUser.email?.toLowerCase() === "nesarabadblooddonorclub2017@gmail.com" || adminUser)) await removeAdminDevice(currentUser.uid, getOrCreateAdminDeviceId()).catch(() => void 0);
		await signOut(auth);
		setDonorProfile(null);
		setAdminUser(null);
		setAdminOtpToken(null);
		setAdminMode(false);
	};
	const isAuthorizedAdmin = Boolean(user && user.emailVerified && (user.email?.toLowerCase() === "nesarabadblooddonorclub2017@gmail.com" || adminUser && adminUser.active));
	return /* @__PURE__ */ import_jsx_runtime.jsx(NBDCContext.Provider, {
		value: {
			authReady,
			user,
			refreshCurrentUser,
			donorProfile,
			donorLoading,
			refreshDonorProfile,
			adminUser,
			adminOtpToken,
			setAdminOtpToken,
			setAdminUser,
			isAuthorizedAdmin,
			logout,
			activeSection,
			setActiveSection,
			adminMode,
			setAdminMode,
			connectionStatus,
			sliders,
			committee,
			activities,
			emergencyContacts,
			faqs,
			announcements,
			appUpdateConfig,
			notifications,
			dataQuotaExceeded,
			refreshPublicData,
			toastMessage,
			dismissToast,
			showToast
		},
		children
	});
};
function useNBDC() {
	const ctx = import_react.useContext(NBDCContext);
	if (!ctx) throw new Error("useNBDC must be used inside NBDCProvider");
	return ctx;
}
// src/components/ImageSlider.tsx
var ImageSlider = ({ items }) => {
	const activeItems = items.filter((item) => item.active !== false);
	const [index, setIndex] = import_react.useState(0);
	const touchStartX = import_react.useRef(null);
	import_react.useEffect(() => {
		if (activeItems.length <= 1) return;
		const timer = setInterval(() => {
			setIndex((prev) => (prev + 1) % activeItems.length);
		}, 3e3);
		return () => clearInterval(timer);
	}, [activeItems.length]);
	import_react.useEffect(() => {
		if (index >= activeItems.length && activeItems.length > 0) setIndex(0);
	}, [activeItems.length, index]);
	const goPrev = () => {
		if (activeItems.length === 0) return;
		setIndex((prev) => (prev - 1 + activeItems.length) % activeItems.length);
	};
	const goNext = () => {
		if (activeItems.length === 0) return;
		setIndex((prev) => (prev + 1) % activeItems.length);
	};
	const handleTouchStart = (e) => {
		touchStartX.current = e.touches[0]?.clientX ?? null;
	};
	const handleTouchEnd = (e) => {
		if (touchStartX.current === null) return;
		const delta = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
		touchStartX.current = null;
		if (Math.abs(delta) > 40) {
			if (delta > 0) goPrev();
			else goNext();
		}
	};
	if (activeItems.length === 0) return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 text-center",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-700",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(Image$1, { className: "h-6 w-6" })
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
				className: "mt-3 text-base font-bold text-slate-900",
				children: "নেছারাবাদ ব্লাড ডোনার ক্লাব (NBDC) ফটো স্লাইডার"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "mt-1 text-sm text-slate-600",
				children: "অ্যাডমিন প্যানেল থেকে স্লাইডার ছবি আপলোড করলে তা স্বয়ংক্রিয়ভাবে এখানে প্রদর্শিত হবে।"
			})
		]
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "relative overflow-hidden rounded-2xl border border-slate-200 bg-white aspect-[16/9] max-h-[420px] w-full select-none",
		onTouchStart: handleTouchStart,
		onTouchEnd: handleTouchEnd,
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "flex h-full w-full transition-transform duration-500 ease-out",
			style: { transform: `translateX(-${index * 100}%)` },
			children: activeItems.map((slide, idx) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "relative h-full w-full shrink-0",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("img", {
					src: slide.imageUrl,
					alt: slide.title,
					loading: idx === 0 ? "eager" : "lazy",
					decoding: "async",
					referrerPolicy: "no-referrer",
					className: "h-full w-full object-cover"
				}), (slide.title || slide.caption) && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/45 via-black/10 to-transparent pointer-events-none" }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "absolute bottom-0 left-0 right-0 px-4 pb-3.5 pt-6 sm:px-6 sm:pb-4 text-white drop-shadow",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
						className: "text-base sm:text-xl font-bold leading-snug text-balance",
						children: slide.title
					}), slide.caption && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-0.5 text-xs sm:text-sm text-white/95 line-clamp-1 max-w-2xl",
						children: slide.caption
					})]
				})] })]
			}, slide.id))
		}), activeItems.length > 1 && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "absolute bottom-3 right-4 flex items-center gap-1.5",
			children: activeItems.map((slide, idx) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
				type: "button",
				"aria-label": `স্লাইড ${idx + 1}`,
				onClick: () => setIndex(idx),
				className: `h-2 rounded-full transition-all cursor-pointer shadow-sm ${idx === index ? "w-6 bg-white" : "w-2 bg-white/65 hover:bg-white"}`
			}, slide.id))
		})]
	});
};
// src/pages/HomePage.tsx
var HomePage = () => {
	const { setActiveSection, sliders, announcements, notifications, donorProfile, user, showToast } = useNBDC();
	const activeAnnouncements = announcements.filter((a) => a.active);
	const myNotifications = notifications.filter((n) => {
		if (n.audience === "USER") return Boolean(user?.uid && n.targetUid === user.uid);
		if (n.audience === "ALL") return true;
		if (n.audience === "APPROVED_DONORS") return donorProfile?.status === "APPROVED";
		return false;
	});
	const handleEnableNotifications = async () => {
		try {
			if (await registerFcmToken(user?.uid)) showToast("নোটিফিকেশন সক্রিয় হয়েছে", "জরুরি রক্তের আবেদন ও ক্যাম্পেইনের আপডেট সরাসরি আপনার ডিভাইসে পৌঁছে যাবে।");
			else showToast("নোটিফিকেশন অনুমোদন বা কনফিগারেশন", "ব্রাউজার নোটিফিকেশন অনুমতি দিন এবং Web Push VAPID Key সেট করা আছে কিনা নিশ্চিত করুন।");
		} catch {
			showToast("সমস্যা হয়েছে", "এই ব্রাউজারে পুশ নোটিফিকেশন চালু করা যায়নি।");
		}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("section", {
				className: "rounded-2xl border border-slate-200 bg-white p-5 sm:p-8",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-col gap-6 md:flex-row md:items-center md:justify-between",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("img", {
							src: NBDC_LOGO_PATH,
							alt: "নেছারাবাদ ব্লাড ডোনার ক্লাব লোগো",
							className: "h-16 w-16 sm:h-20 sm:w-20 rounded-full border border-slate-200 object-cover shrink-0"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
								className: "text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance",
								children: "নেছারাবাদ ব্লাড ডোনার ক্লাব (NBDC)"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-1.5 text-sm font-semibold text-slate-700",
								children: "স্থাপিত: ২২শে এপ্রিল ২০১৭ ইং · সম্পূর্ণ অরাজনৈতিক ও সামাজিক স্বেচ্ছাসেবী সংগঠন"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-0.5 text-xs sm:text-sm text-slate-600",
								children: "Nesarabad Blood Donor Club — মানবতার সেবায় একসাথে"
							})
						] })]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap items-center gap-3 shrink-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => setActiveSection("find-blood"),
							className: "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-red-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-800 whitespace-nowrap cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Droplets, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "রক্ত খুঁজুন" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => setActiveSection("become-donor"),
							className: "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 whitespace-nowrap cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(UserPlus, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "রক্তদাতা হোন" })]
						})]
					})]
				})
			}),
			activeAnnouncements.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("section", {
				className: "rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:p-5",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Bell, { className: "h-5 w-5 text-amber-700 mt-0.5 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
							className: "text-sm font-bold text-amber-950",
							children: [
								"জরুরি ঘোষণা (",
								activeAnnouncements[0].title,
								")"
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm text-amber-900 leading-relaxed",
							children: activeAnnouncements[0].message
						})]
					})]
				})
			}),
			myNotifications.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "rounded-2xl border border-emerald-200 bg-emerald-50 p-4 sm:p-5 space-y-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Bell, { className: "h-5 w-5 text-emerald-700 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
						className: "text-sm sm:text-base font-bold text-emerald-950",
						children: [
							"আপনার নোটিফিকেশন (",
							myNotifications.length,
							")"
						]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "space-y-2",
					children: myNotifications.slice(0, 3).map((n) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-xl border border-emerald-200 bg-white p-3.5 space-y-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm font-bold text-slate-900",
								children: n.title
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-[11px] text-slate-500",
								children: new Date(n.createdAt).toLocaleString("bn-BD")
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs sm:text-sm text-slate-700 whitespace-pre-line leading-relaxed",
							children: n.message
						})]
					}, n.id))
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("section", {
				"aria-label": "কার্যক্রম স্লাইডার",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(ImageSlider, { items: sliders })
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("section", {
				className: "rounded-2xl border border-red-200 bg-gradient-to-br from-red-800 via-red-700 to-red-900 p-6 sm:p-10 text-white",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "max-w-3xl",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs font-medium text-red-100",
							children: "নেছারাবাদ ব্লাড ডোনার ক্লাব · অফিসিয়াল স্লোগান"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "mt-2 text-2xl sm:text-4xl font-bold leading-tight text-balance",
							children: "“স্বেচ্ছায় করি রক্তদান, গাই মানবতার জয়গান”"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "mt-6 rounded-xl bg-white/10 border border-white/20 p-4 sm:p-5 backdrop-blur-xs",
							children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-start gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(HeartHandshake, { className: "h-6 w-6 text-emerald-300 shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-base sm:text-lg font-semibold leading-relaxed text-white",
									children: "গর্ভবতী মায়ের জন্য কমপক্ষে ২ মাস আগে থেকেই তার রক্তের গ্রুপের সাথে মিল রেখে দুইজন রক্তদাতা প্রস্তুত রাখুন।"
								})]
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "mt-6 flex flex-wrap items-center gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => setActiveSection("find-blood"),
								className: "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-red-800 transition hover:bg-red-50 cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Droplets, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "জরুরি রক্তের আবেদন করুন" })]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: handleEnableNotifications,
								className: "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20 cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Bell, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "জরুরি এলার্ট চালু করুন" })]
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("section", {
				role: "alert",
				className: "rounded-2xl border-2 border-red-600 bg-red-50 p-6 sm:p-7",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-col sm:flex-row sm:items-start gap-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "flex h-12 w-12 items-center justify-center rounded-xl bg-red-700 text-white shrink-0",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(ShieldAlert, { className: "h-6 w-6" })
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(TriangleAlert, { className: "h-5 w-5 text-red-700 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "text-xl font-bold text-red-900",
									children: "প্রতারক হতে সাবধান!"
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-base font-semibold text-red-800 leading-relaxed",
								children: "রক্তদানের কথা বলে অগ্রিম কেউ টাকা চাইলে বুঝবেন সে প্রতারক।"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-base font-bold text-red-950 leading-relaxed",
								children: "মনে রাখবেন, রক্ত ম্যানেজ করে দেওয়ার জন্য এক পয়সাও নেয় না নেছারাবাদ ব্লাড ডোনার ক্লাব।"
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", { children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mb-4 flex items-center justify-between",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
						className: "text-lg font-bold text-slate-900",
						children: "প্রয়োজনীয় সেবাসমূহ"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-xs text-slate-500",
						children: "তাৎক্ষণিক সেবা"
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-2 lg:grid-cols-4 gap-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => setActiveSection("committee"),
							className: "flex flex-col items-start rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-red-300 cursor-pointer",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(Users, { className: "h-6 w-6 text-red-700" }),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "mt-3 text-base font-bold text-slate-900",
									children: "কমিটি সদস্যবৃন্দ"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "mt-1 text-xs text-slate-500",
									children: "প্রতিষ্ঠাতা ও কার্যনির্বাহী পরিষদ"
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => setActiveSection("activities"),
							className: "flex flex-col items-start rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-red-300 cursor-pointer",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(CalendarDays, { className: "h-6 w-6 text-emerald-700" }),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "mt-3 text-base font-bold text-slate-900",
									children: "সামাজিক কার্যক্রম"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "mt-1 text-xs text-slate-500",
									children: "ক্যাম্পেইন, ত্রাণ ও মানবিক উদ্যোগ"
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => setActiveSection("emergency"),
							className: "flex flex-col items-start rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-red-300 cursor-pointer",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(PhoneCall, { className: "h-6 w-6 text-red-700" }),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "mt-3 text-base font-bold text-slate-900",
									children: "জরুরি ডিরেক্টরি"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "mt-1 text-xs text-slate-500",
									children: "নেছারাবাদ / স্বরূপকাঠির জরুরি নম্বর"
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => setActiveSection("faq"),
							className: "flex flex-col items-start rounded-2xl border border-slate-200 bg-white p-5 text-left transition hover:border-red-300 cursor-pointer",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "h-6 w-6 text-emerald-700" }),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "mt-3 text-base font-bold text-slate-900",
									children: "প্রশ্নোত্তর ও ব্লগ"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "mt-1 text-xs text-slate-500",
									children: "রক্তদানের নিয়ম ও স্বাস্থ্য তথ্য"
								})
							]
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "mt-4",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: () => setActiveSection("gallery"),
						className: "w-full flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-4 text-left transition hover:border-red-300 cursor-pointer",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Image$1, { className: "h-5 w-5 text-red-700" }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm font-bold text-slate-900",
								children: "ফটো গ্যালারি"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-slate-500",
								children: "ক্লাবের সকল ক্যাম্পেইন ও মানবিক কর্মসূচির স্থিরচিত্র"
							})] })]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-xs font-semibold text-red-700",
							children: "দেখুন →"
						})]
					})
				})
			] })
		]
	});
};
// src/components/PasswordInput.tsx
var PasswordInput = ({ className = "", ...props }) => {
	const [visible, setVisible] = import_react.useState(false);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "relative w-full",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
			...props,
			type: visible ? "text" : "password",
			className: `${className} pr-11`
		}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
			type: "button",
			onClick: () => setVisible((prev) => !prev),
			tabIndex: -1,
			"aria-label": visible ? "পাসওয়ার্ড লুকান" : "পাসওয়ার্ড দেখুন",
			title: visible ? "পাসওয়ার্ড লুকান" : "পাসওয়ার্ড দেখুন",
			className: "absolute inset-y-0 right-0 flex items-center justify-center px-3 text-slate-500 hover:text-red-700 cursor-pointer",
			children: visible ? /* @__PURE__ */ import_jsx_runtime.jsx(EyeOff, { className: "h-4 w-4" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Eye, { className: "h-4 w-4" })
		})]
	});
};
// src/types/nbdc.ts
var BLOOD_GROUPS = [
	"A+",
	"A-",
	"B+",
	"B-",
	"AB+",
	"AB-",
	"O+",
	"O-"
];
// src/pages/AuthPage.tsx
var AuthPage = () => {
	const { user, donorProfile, refreshDonorProfile, setActiveSection, setAdminMode, setAdminUser, showToast } = useNBDC();
	const [mode, setMode] = import_react.useState("login");
	const [fullName, setFullName] = import_react.useState("");
	const [mobile, setMobile] = import_react.useState("");
	const [bloodGroup, setBloodGroup] = import_react.useState("");
	const [address, setAddress] = import_react.useState("");
	const [donationCount, setDonationCount] = import_react.useState("0");
	const [lastDonationDate, setLastDonationDate] = import_react.useState("");
	const [password, setPassword] = import_react.useState("");
	const [consentAccepted, setConsentAccepted] = import_react.useState(false);
	const [loginMobile, setLoginMobile] = import_react.useState("");
	const [loginPassword, setLoginPassword] = import_react.useState("");
	const [forgotMobile, setForgotMobile] = import_react.useState("");
	const [otpCode, setOtpCode] = import_react.useState("");
	const [otpSent, setOtpSent] = import_react.useState(false);
	const [otpVerifiedToken, setOtpVerifiedToken] = import_react.useState(null);
	const [newPassword, setNewPassword] = import_react.useState("");
	const [confirmNewPassword, setConfirmNewPassword] = import_react.useState("");
	const [submitting, setSubmitting] = import_react.useState(false);
	const [errorMsg, setErrorMsg] = import_react.useState("");
	const [successMsg, setSuccessMsg] = import_react.useState("");
	const parsedCount = Number(donationCount);
	const showLastDonationField = !Number.isNaN(parsedCount) && parsedCount >= 1;
	const isSignUpValid = fullName.trim().length >= 2 && isValidBdMobile(mobile) && bloodGroup !== "" && address.trim().length >= 3 && donationCount !== "" && !Number.isNaN(parsedCount) && parsedCount >= 0 && (!showLastDonationField || lastDonationDate.trim().length > 0) && password.length >= 6 && consentAccepted;
	const handleSignUp = async (e) => {
		e.preventDefault();
		if (!isSignUpValid || !bloodGroup) return;
		setErrorMsg("");
		setSuccessMsg("");
		setSubmitting(true);
		try {
			const normalized = normalizeBdMobile(mobile);
			if (await isMobileRegistered(normalized)) {
				setErrorMsg("এই মোবাইল নম্বরটি দিয়ে ইতোমধ্যে একটি রক্তদাতা অ্যাকাউন্ট নিবন্ধিত রয়েছে। দয়া করে লগইন করুন।");
				setSubmitting(false);
				return;
			}
			const authEmail = mobileToAuthEmail(normalized);
			await createDonorProfile({
				uid: (await createUserWithEmailAndPassword(auth, authEmail, password)).user.uid,
				fullName,
				mobile: normalized,
				bloodGroup,
				address,
				previousDonationsCount: parsedCount,
				lastDonationDate: showLastDonationField ? lastDonationDate : "",
				consentAccepted,
				consentText: MANDATORY_CONSENT_TEXT
			});
			await signOut(auth);
			setSuccessMsg("অভিনন্দন! আপনার রক্তদাতা নিবন্ধন সফল ও স্বয়ংক্রিয়ভাবে অনুমোদিত হয়েছে। এখন আপনার মোবাইল নম্বর ও পাসওয়ার্ড দিয়ে লগইন করেই ডিজিটাল আইডি কার্ড ডাউনলোড করতে পারবেন।");
			setLoginMobile(normalized);
			setFullName("");
			setMobile("");
			setBloodGroup("");
			setAddress("");
			setDonationCount("0");
			setLastDonationDate("");
			setPassword("");
			setConsentAccepted(false);
			setMode("login");
		} catch (err) {
			const msg = err instanceof Error ? err.message : String(err);
			if (msg.includes("auth/email-already-in-use")) setErrorMsg("এই মোবাইল নম্বর দিয়ে আগে থেকেই অ্যাকাউন্ট রয়েছে। দয়া করে লগইন করুন অথবা পাসওয়ার্ড রিসেট ব্যবহার করুন।");
			else if (msg.includes("auth/operation-not-allowed")) setErrorMsg("Firebase Console-এ Email/Password Authentication চালু করা নেই। অনুগ্রহ করে Authentication → Sign-in method থেকে Email/Password চালু করুন।");
			else if (msg.includes("PERMISSION_DENIED") || msg.includes("permission-denied") || msg.includes("Cloud Firestore API")) setErrorMsg("Firebase Firestore ডাটাবেস এখনো সক্রিয় করা হয়নি অথবা Security Rules পাবলিশ করা নেই। Firebase Console থেকে Firestore Database চালু করে firestore.rules পাবলিশ করুন।");
			else setErrorMsg(`নিবন্ধন সম্পন্ন করা যায়নি: ${msg}`);
		} finally {
			setSubmitting(false);
		}
	};
	const handleLogin = async (e) => {
		e.preventDefault();
		setErrorMsg("");
		setSuccessMsg("");
		const rawIdentifier = loginMobile.trim();
		const isEmailInput = rawIdentifier.includes("@");
		if (!isEmailInput && !isValidBdMobile(rawIdentifier)) {
			setErrorMsg("সঠিক ১১ ডিজিটের মোবাইল নম্বর লিখুন (যেমন: 017XXXXXXXX)।");
			return;
		}
		if (isEmailInput && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawIdentifier)) {
			setErrorMsg("সঠিক ১১ ডিজিটের মোবাইল নম্বর লিখুন (যেমন: 017XXXXXXXX)।");
			return;
		}
		if (loginPassword.length < 6) {
			setErrorMsg("পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।");
			return;
		}
		setSubmitting(true);
		try {
			if (isEmailInput) {
				const emailLower = rawIdentifier.toLowerCase();
				const cred = await signInWithEmailAndPassword(auth, emailLower, loginPassword);
				const isOwnerEmail = emailLower === AUTHORIZED_OWNER_EMAIL;
				const existingAdmin = isOwnerEmail ? null : await fetchAdminProfile(cred.user.uid).catch(() => null);
				if (!isOwnerEmail && (!existingAdmin || !existingAdmin.active)) {
					await signOut(auth);
					setErrorMsg("মোবাইল নম্বর অথবা পাসওয়ার্ড সঠিক নয়।");
					return;
				}
				if (!cred.user.emailVerified) {
					await sendEmailVerification(cred.user).catch(() => void 0);
					showToast("ইমেইল ভেরিফিকেশন পাঠানো হয়েছে", `আপনার জিমেইল (${emailLower}) ইনবক্সে পাঠানো লিংকে ক্লিক করে "ভেরিফাই সম্পন্ন" বাটনে চাপ দিন।`);
					return;
				}
				const deviceInfo = await collectClientDeviceInfoAsync();
				const activeAdmin = isOwnerEmail ? await upsertOwnerAdminOnLogin({
					uid: cred.user.uid,
					email: emailLower,
					deviceInfo
				}) : existingAdmin;
				if (!isOwnerEmail) await recordAdminDeviceLogin(cred.user.uid, deviceInfo);
				setAdminUser(activeAdmin);
				await writeAdminLog({
					adminId: activeAdmin.uid,
					adminDisplayName: activeAdmin.displayName,
					action: "ADMIN_LOGIN",
					targetId: activeAdmin.uid,
					details: "ইমেইল ও পাসওয়ার্ড দিয়ে নিরাপদ লগইন",
					deviceInfo: deviceInfo.approximateSummary
				}).catch(() => void 0);
				showToast("স্বাগতম!", "সফলভাবে লগইন সম্পন্ন হয়েছে।");
				setAdminMode(true);
				return;
			}
			const authEmail = mobileToAuthEmail(normalizeBdMobile(rawIdentifier));
			await signInWithEmailAndPassword(auth, authEmail, loginPassword);
			await refreshDonorProfile();
			showToast("স্বাগতম!", "সফলভাবে লগইন সম্পন্ন হয়েছে।");
			setActiveSection("home");
		} catch (err) {
			const msg = err instanceof Error ? err.message : String(err);
			if (msg.includes("auth/invalid-credential") || msg.includes("auth/wrong-password") || msg.includes("auth/user-not-found")) setErrorMsg("মোবাইল নম্বর অথবা পাসওয়ার্ড সঠিক নয়।");
			else setErrorMsg(`লগইন ব্যর্থ হয়েছে: ${msg}`);
		} finally {
			setSubmitting(false);
		}
	};
	const handleSendResetOtp = async (e) => {
		e.preventDefault();
		setErrorMsg("");
		setSuccessMsg("");
		const rawTarget = forgotMobile.trim();
		if (!isValidBdMobile(rawTarget)) {
			setErrorMsg("সঠিক ১১ ডিজিটের বাংলাদেশি মোবাইল নম্বর দিন।");
			return;
		}
		setSubmitting(true);
		try {
			const normalized = normalizeBdMobile(rawTarget);
			const resp = await fetch("/api/auth/send-mobile-otp", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ mobile: normalized })
			});
			const data = await resp.json();
			if (!resp.ok || !data.ok) {
				setErrorMsg(data.error || "OTP পাঠানো সম্ভব হয়নি।");
				return;
			}
			setOtpSent(true);
			setSuccessMsg(data.message || "মোবাইলে OTP পাঠানো হয়েছে।");
		} catch {
			setErrorMsg("সার্ভারের সাথে সংযোগ স্থাপন করা যায়নি।");
		} finally {
			setSubmitting(false);
		}
	};
	const handleVerifyResetOtp = async (e) => {
		e.preventDefault();
		setErrorMsg("");
		setSuccessMsg("");
		setSubmitting(true);
		try {
			const normalized = normalizeBdMobile(forgotMobile);
			const resp = await fetch("/api/auth/verify-mobile-otp", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					mobile: normalized,
					otp: otpCode.trim()
				})
			});
			const data = await resp.json();
			if (!resp.ok || !data.ok || !data.resetToken) {
				setErrorMsg(data.error || "OTP যাচাই ব্যর্থ হয়েছে।");
				return;
			}
			setOtpVerifiedToken(data.resetToken);
			setSuccessMsg("আপনার মোবাইল নম্বর যাচাই হয়েছে। এখন নতুন পাসওয়ার্ড সেট করুন।");
		} catch {
			setErrorMsg("OTP যাচাই করতে সমস্যা হয়েছে।");
		} finally {
			setSubmitting(false);
		}
	};
	const handleCompletePasswordReset = async (e) => {
		e.preventDefault();
		setErrorMsg("");
		setSuccessMsg("");
		if (!otpVerifiedToken) return;
		if (newPassword.length < 6) {
			setErrorMsg("নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।");
			return;
		}
		if (newPassword !== confirmNewPassword) {
			setErrorMsg("দুটি পাসওয়ার্ড মেলেনি।");
			return;
		}
		setSubmitting(true);
		try {
			const resp = await fetch("/api/auth/complete-password-reset", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					resetToken: otpVerifiedToken,
					newPassword
				})
			});
			const data = await resp.json();
			if (!resp.ok || !data.ok) {
				setErrorMsg(data.error || "পাসওয়ার্ড পরিবর্তন করা যায়নি।");
				return;
			}
			setSuccessMsg(data.message || "পাসওয়ার্ড সফলভাবে পরিবর্তিত হয়েছে।");
			setLoginMobile(normalizeBdMobile(forgotMobile));
			setOtpSent(false);
			setOtpVerifiedToken(null);
			setOtpCode("");
			setNewPassword("");
			setConfirmNewPassword("");
			setMode("login");
		} catch {
			setErrorMsg("পাসওয়ার্ড রিসেট সার্ভারে সংযোগ করা যায়নি।");
		} finally {
			setSubmitting(false);
		}
	};
	if (user && donorProfile) return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-center max-w-xl mx-auto",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "h-6 w-6" })
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
				className: "mt-3 text-xl font-bold text-slate-900",
				children: "আপনি ইতোমধ্যে রক্তদাতা হিসেবে লগইন আছেন"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
				className: "mt-1 text-sm text-slate-600",
				children: [
					"নাম: ",
					donorProfile.fullName,
					" · রক্তের গ্রুপ: ",
					donorProfile.bloodGroup,
					" · স্ট্যাটাস:",
					" ",
					donorProfile.status
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("button", {
				type: "button",
				onClick: () => setActiveSection("profile"),
				className: "mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl bg-red-700 px-6 py-2.5 text-sm font-semibold text-white hover:bg-red-800 cursor-pointer",
				children: "আমার প্রোফাইল ও ডিজিটাল আইডি কার্ড দেখুন"
			})
		]
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "mx-auto max-w-2xl space-y-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-2xl border border-slate-200 bg-white p-6 text-center",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("img", {
						src: NBDC_LOGO_PATH,
						alt: "NBDC Logo",
						className: "mx-auto h-16 w-16 rounded-full border border-slate-200 object-cover"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
						className: "mt-3 text-xl sm:text-2xl font-bold text-slate-900",
						children: "নেছারাবাদ ব্লাড ডোনার ক্লাব (NBDC)"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-1 text-sm font-semibold text-slate-700",
						children: "স্থাপিত: ২২শে এপ্রিল ২০১৭ ইং · “স্বেচ্ছায় করি রক্তদান, গাই মানবতার জয়গান”"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-2 text-base font-bold text-red-700",
						children: mode === "login" ? "অ্যাপে প্রবেশ করতে আপনার মোবাইল নম্বর ও পাসওয়ার্ড দিয়ে লগইন করুন।" : mode === "signup" ? "নতুন রক্তদাতা হিসেবে নিবন্ধন (Sign Up) করুন।" : "মোবাইল OTP-এর মাধ্যমে পাসওয়ার্ড পুনরুদ্ধার করুন।"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "mt-5 flex justify-center",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => {
								setMode("login");
								setErrorMsg("");
							},
							className: "inline-flex items-center gap-2 rounded-xl bg-red-700 px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-red-800 cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(LogIn, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "লগইন (Login)" })]
						})
					})
				]
			}),
			errorMsg && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				role: "alert",
				className: "flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleAlert, { className: "h-5 w-5 text-red-700 shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: errorMsg })]
			}),
			successMsg && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				role: "status",
				className: "flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "h-5 w-5 text-emerald-700 shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: successMsg })]
			}),
			mode === "signup" && /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
				onSubmit: handleSignUp,
				className: "rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-sm font-semibold text-slate-800 mb-1.5",
								children: "পূর্ণ নাম (Full Name) *"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "text",
								required: true,
								value: fullName,
								onChange: (e) => setFullName(e.target.value),
								placeholder: "আপনার পূর্ণ নাম লিখুন",
								className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-sm font-semibold text-slate-800 mb-1.5",
								children: "মোবাইল নম্বর (Mobile Number) *"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "tel",
								required: true,
								value: mobile,
								onChange: (e) => setMobile(e.target.value),
								placeholder: "01XXXXXXXXX",
								className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm tabular-nums focus:border-red-600 focus:outline-none"
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-sm font-semibold text-slate-800 mb-1.5",
								children: "রক্তের গ্রুপ (Blood Group) *"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
								required: true,
								value: bloodGroup,
								onChange: (e) => setBloodGroup(e.target.value),
								className: "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "",
									children: "রক্তের গ্রুপ নির্বাচন করুন"
								}), BLOOD_GROUPS.map((bg) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: bg,
									children: bg
								}, bg))]
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-sm font-semibold text-slate-800 mb-1.5",
								children: "পূর্বে কতবার রক্তদান করেছেন *"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "number",
								min: 0,
								max: 200,
								required: true,
								value: donationCount,
								onChange: (e) => setDonationCount(e.target.value),
								className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm tabular-nums focus:border-red-600 focus:outline-none"
							})] })
						]
					}),
					showLastDonationField && /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
						className: "block text-sm font-semibold text-slate-800 mb-1.5",
						children: "সর্বশেষ রক্তদানের তারিখ (Last Blood Donation Date) *"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
						type: "date",
						required: true,
						max: getLocalTodayDateKey(),
						value: lastDonationDate,
						onChange: (e) => setLastDonationDate(e.target.value),
						className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
					})] }),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
						className: "block text-sm font-semibold text-slate-800 mb-1.5",
						children: "বর্তমান ঠিকানা (Current Address) *"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
						type: "text",
						required: true,
						value: address,
						onChange: (e) => setAddress(e.target.value),
						placeholder: "গ্রাম / ইউনিয়ন / নেছারাবাদ (স্বরূপকাঠি), পিরোজপুর",
						className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
					})] }),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
						className: "block text-sm font-semibold text-slate-800 mb-1.5",
						children: "পাসওয়ার্ড তৈরি করুন (Create Password — ন্যূনতম ৬ অক্ষর) *"
					}), /* @__PURE__ */ import_jsx_runtime.jsx(PasswordInput, {
						required: true,
						minLength: 6,
						value: password,
						onChange: (e) => setPassword(e.target.value),
						placeholder: "কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড দিন",
						className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
					})] }),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "rounded-xl border border-slate-200 bg-slate-50 p-4",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("label", {
							className: "flex items-start gap-3 cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "checkbox",
								checked: consentAccepted,
								onChange: (e) => setConsentAccepted(e.target.checked),
								className: "mt-1 h-5 w-5 rounded border-slate-300 text-red-700 shrink-0"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-sm text-slate-800 leading-relaxed",
								children: "আমি নিশ্চিত করছি যে, উপরের দেওয়া তথ্য আমার জানামতে সঠিক। আমি স্বেচ্ছায় এই ফর্মটি পূরণ করেছি এবং জরুরি রক্তের প্রয়োজনে নেছারাবাদ ব্লাড ডোনার ক্লাবের পক্ষ থেকে আমার দেওয়া মোবাইল নম্বরে যোগাযোগ করতে পারে।"
							})]
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "submit",
						disabled: !isSignUpValid || submitting,
						className: "w-full min-h-[48px] rounded-xl bg-red-700 py-3 text-sm font-bold text-white transition hover:bg-red-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500 cursor-pointer",
						children: submitting ? "নিবন্ধন সম্পন্ন হচ্ছে..." : "সাইন আপ সম্পন্ন করুন"
					})
				]
			}),
			mode === "login" && /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
				onSubmit: handleLogin,
				className: "rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
						className: "block text-sm font-semibold text-slate-800 mb-1.5",
						children: "মোবাইল নম্বর (Mobile Number)"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
						type: "text",
						autoComplete: "username",
						required: true,
						value: loginMobile,
						onChange: (e) => setLoginMobile(e.target.value),
						placeholder: "01XXXXXXXXX",
						className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm tabular-nums focus:border-red-600 focus:outline-none"
					})] }),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
						className: "block text-sm font-semibold text-slate-800 mb-1.5",
						children: "পাসওয়ার্ড (Password)"
					}), /* @__PURE__ */ import_jsx_runtime.jsx(PasswordInput, {
						required: true,
						value: loginPassword,
						onChange: (e) => setLoginPassword(e.target.value),
						placeholder: "আপনার পাসওয়ার্ড লিখুন",
						className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
					})] }),
					/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "submit",
						disabled: submitting,
						className: "w-full min-h-[48px] rounded-xl bg-red-700 py-3 text-sm font-bold text-white transition hover:bg-red-800 disabled:opacity-60 cursor-pointer",
						children: submitting ? "লগইন হচ্ছে..." : "লগইন করুন"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 text-sm",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => {
								setMode("forgot");
								setErrorMsg("");
								setSuccessMsg("");
							},
							className: "inline-flex items-center gap-1.5 font-semibold text-red-700 hover:underline cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(KeyRound, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "পাসওয়ার্ড ভুলে গেছেন? (Forgot Password)" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => {
								setMode("signup");
								setErrorMsg("");
							},
							className: "font-semibold text-emerald-700 hover:underline cursor-pointer",
							children: "নতুন অ্যাকাউন্ট তৈরি করুন (Sign Up)"
						})]
					})
				]
			}),
			mode === "forgot" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(ShieldCheck, { className: "h-6 w-6 text-red-700 shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "text-lg font-bold text-slate-900",
							children: "মোবাইল OTP-এর মাধ্যমে পাসওয়ার্ড পুনরুদ্ধার"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "mt-1 text-sm text-slate-600",
							children: "নিরাপত্তার স্বার্থে আপনার নিবন্ধিত মোবাইল নম্বরে রিয়েল SMS গেটওয়ে থেকে যাচাইকরণ কোড পাঠানো হবে।"
						})] })]
					}),
					!otpSent ? /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
						onSubmit: handleSendResetOtp,
						className: "space-y-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-sm font-semibold text-slate-800 mb-1.5",
							children: "নিবন্ধিত মোবাইল নম্বর"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "tel",
							required: true,
							value: forgotMobile,
							onChange: (e) => setForgotMobile(e.target.value),
							placeholder: "01XXXXXXXXX",
							className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm tabular-nums focus:border-red-600 focus:outline-none"
						})] }), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "submit",
							disabled: submitting,
							className: "w-full min-h-[44px] rounded-xl bg-red-700 py-2.5 text-sm font-bold text-white hover:bg-red-800 cursor-pointer",
							children: submitting ? "কোড পাঠানো হচ্ছে..." : "OTP পাঠান"
						})]
					}) : !otpVerifiedToken ? /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
						onSubmit: handleVerifyResetOtp,
						className: "space-y-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-sm font-semibold text-slate-800 mb-1.5",
							children: "৬ ডিজিটের OTP কোড"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "text",
							required: true,
							maxLength: 6,
							value: otpCode,
							onChange: (e) => setOtpCode(e.target.value),
							placeholder: "123456",
							className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm tracking-widest tabular-nums focus:border-red-600 focus:outline-none"
						})] }), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "submit",
							disabled: submitting,
							className: "w-full min-h-[44px] rounded-xl bg-emerald-700 py-2.5 text-sm font-bold text-white hover:bg-emerald-800 cursor-pointer",
							children: submitting ? "যাচাই হচ্ছে..." : "OTP যাচাই করুন"
						})]
					}) : /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
						onSubmit: handleCompletePasswordReset,
						className: "space-y-4",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-sm font-semibold text-slate-800 mb-1.5",
								children: "নতুন পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)"
							}), /* @__PURE__ */ import_jsx_runtime.jsx(PasswordInput, {
								required: true,
								minLength: 6,
								value: newPassword,
								onChange: (e) => setNewPassword(e.target.value),
								placeholder: "নতুন পাসওয়ার্ড লিখুন",
								className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-sm font-semibold text-slate-800 mb-1.5",
								children: "পাসওয়ার্ড নিশ্চিত করুন"
							}), /* @__PURE__ */ import_jsx_runtime.jsx(PasswordInput, {
								required: true,
								minLength: 6,
								value: confirmNewPassword,
								onChange: (e) => setConfirmNewPassword(e.target.value),
								placeholder: "পুনরায় নতুন পাসওয়ার্ড লিখুন",
								className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "submit",
								disabled: submitting,
								className: "w-full min-h-[44px] rounded-xl bg-red-700 py-2.5 text-sm font-bold text-white hover:bg-red-800 cursor-pointer",
								children: submitting ? "আপডেট হচ্ছে..." : "নতুন পাসওয়ার্ড সেট করুন"
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => {
							setMode("login");
							setOtpSent(false);
							setOtpVerifiedToken(null);
						},
						className: "text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer",
						children: "← লগইন পাতায় ফিরে যান"
					})
				]
			})
		]
	});
};
// \0vite/preload-helper.js
var scriptRel = "modulepreload";
var assetsURL = function(dep) {
	return "/" + dep;
};
var seen = {};
var failedCssLinks = {};
var isCssPreloadUrl = function isCssPreloadUrl(url) {
	return url.pathname.endsWith(".css");
};
var preloadOnce = function preloadOnce(seen, href, preload) {
	if (href in seen) return seen[href];
	const promise = preload();
	if (!promise) {
		seen[href] = void 0;
		return;
	}
	const preloadPromise = promise.then(() => {
		seen[href] = void 0;
	}, (err) => {
		delete seen[href];
		throw err;
	});
	seen[href] = preloadPromise;
	return preloadPromise;
};
var __vitePreload = function preload(baseModule, deps, importerUrl) {
	let promise = Promise.resolve();
	if (deps && deps.length > 0) {
		let preloadedHrefs;
		const cspNonceMeta = document.querySelector("meta[property=csp-nonce]");
		const cspNonce = cspNonceMeta?.nonce || cspNonceMeta?.getAttribute("nonce");
		function allSettled(promises) {
			return Promise.all(promises.map((p) => Promise.resolve(p).then((value) => ({
				status: "fulfilled",
				value
			}), (reason) => ({
				status: "rejected",
				reason
			}))));
		}
		function importMetaResolve(specifier) {
			if (import.meta.resolve) return new URL(import.meta.resolve(specifier));
			return new URL(
				specifier,
				/** #__KEEP__ */
				import.meta.url
			);
		}
		promise = allSettled(deps.map((depString) => {
			depString = assetsURL(depString, importerUrl);
			const dep = importMetaResolve(depString);
			const isCss = isCssPreloadUrl(dep);
			return preloadOnce(seen, dep.href, () => {
				if (preloadedHrefs === void 0) {
					preloadedHrefs = {
						all: /* @__PURE__ */ new Set(),
						styles: /* @__PURE__ */ new Set()
					};
					const links = document.getElementsByTagName("link");
					for (let i = links.length - 1; i >= 0; i--) {
						const link = links[i];
						preloadedHrefs.all.add(link.href);
						if (link.rel === "stylesheet") preloadedHrefs.styles.add(link.href);
					}
				}
				const preloadedHrefSet = isCss ? preloadedHrefs.styles : preloadedHrefs.all;
				const failedCssLink = isCss ? failedCssLinks[dep.href] : void 0;
				if (!failedCssLink && preloadedHrefSet.has(dep.href)) return;
				const link = document.createElement("link");
				link.rel = isCss ? "stylesheet" : scriptRel;
				if (!isCss) link.as = "script";
				link.crossOrigin = "";
				link.href = dep.href;
				if (cspNonce) link.setAttribute("nonce", cspNonce);
				if (failedCssLink) delete failedCssLinks[dep.href];
				if (failedCssLink?.isConnected) failedCssLink.replaceWith(link);
				else document.head.appendChild(link);
				if (isCss) return new Promise((res, rej) => {
					const handleSettle = (e) => {
						link.removeEventListener("load", handleSettle);
						link.removeEventListener("error", handleSettle);
						if (e.type === "error") {
							failedCssLinks[dep.href] = link;
							rej(/* @__PURE__ */ new Error(`Unable to preload CSS for ${dep}`));
						} else res(e);
					};
					link.addEventListener("load", handleSettle);
					link.addEventListener("error", handleSettle);
				});
			});
		}).filter((p) => p !== void 0));
	}
	function handlePreloadError(err) {
		const e = new Event("vite:preloadError", { cancelable: true });
		e.payload = err;
		window.dispatchEvent(e);
		if (!e.defaultPrevented) throw err;
	}
	return promise.then((res) => {
		for (const item of res || []) {
			if (item.status !== "rejected") continue;
			handlePreloadError(item.reason);
		}
		return baseModule().catch(handlePreloadError);
	});
};
// src/App.tsx
var AboutPage = import_react.lazy(() => __vitePreload(() => import("./AboutPage-DcrzOFfW.js").then((m) => ({ default: m.AboutPage })), __vite__mapDeps([0,1,2,3,4,5])));
var ActivitiesAndGalleryPage = import_react.lazy(() => __vitePreload(() => import("./ActivitiesAndGalleryPage-Br2jgCIA.js").then((m) => ({ default: m.ActivitiesAndGalleryPage })), __vite__mapDeps([6,1,2,5])));
var AdminPortal = import_react.lazy(() => __vitePreload(() => import("./AdminPortal-DkeTjMM9.js").then((m) => ({ default: m.AdminPortal })), __vite__mapDeps([7,1,2,8,3,4,5])));
var CommitteePage = import_react.lazy(() => __vitePreload(() => import("./CommitteePage-BL8jkjPc.js").then((m) => ({ default: m.CommitteePage })), __vite__mapDeps([9,1,2,5])));
var DonorProfilePage = import_react.lazy(() => __vitePreload(() => import("./DonorProfilePage-Bup2DlgJ.js").then((m) => ({ default: m.DonorProfilePage })), __vite__mapDeps([10,1,2,4,5])));
var EmergencyPage = import_react.lazy(() => __vitePreload(() => import("./EmergencyPage-PtZuj6CH.js").then((m) => ({ default: m.EmergencyPage })), __vite__mapDeps([11,1,2,5])));
var FaqPage = import_react.lazy(() => __vitePreload(() => import("./FaqPage-BRg2fAM4.js").then((m) => ({ default: m.FaqPage })), __vite__mapDeps([12,1,2,5])));
var FindBloodPage = import_react.lazy(() => __vitePreload(() => import("./FindBloodPage-Dxe-d_nv.js").then((m) => ({ default: m.FindBloodPage })), __vite__mapDeps([13,1,2,5])));
var QrVerifyModal = import_react.lazy(() => __vitePreload(() => import("./QrVerifyModal-xr7v_z7D.js").then((m) => ({ default: m.QrVerifyModal })), __vite__mapDeps([14,1,2,5])));
var PageFallback = () => /* @__PURE__ */ import_jsx_runtime.jsx("div", {
	className: "flex min-h-[220px] items-center justify-center p-8 text-center",
	children: /* @__PURE__ */ import_jsx_runtime.jsx("p", {
		className: "text-sm font-semibold text-slate-500",
		children: "পৃষ্ঠা লোড হচ্ছে..."
	})
});
var PUBLIC_NAV_ITEMS = [
	{
		id: "home",
		label: "হোম (Home)",
		icon: House
	},
	{
		id: "find-blood",
		label: "রক্ত খুঁজুন (Find Blood)",
		icon: Droplets
	},
	{
		id: "become-donor",
		label: "রক্তদাতা হোন",
		icon: UserPlus
	},
	{
		id: "committee",
		label: "কমিটি",
		icon: Users
	},
	{
		id: "activities",
		label: "কার্যক্রম",
		icon: CalendarDays
	},
	{
		id: "gallery",
		label: "গ্যালারি",
		icon: Image$1
	},
	{
		id: "emergency",
		label: "জরুরি যোগাযোগ",
		icon: PhoneCall
	},
	{
		id: "faq",
		label: "প্রশ্নোত্তর (FAQ)",
		icon: CircleQuestionMark
	},
	{
		id: "about",
		label: "আমাদের সম্পর্কে",
		icon: Info
	},
	{
		id: "profile",
		label: "আমার প্রোফাইল",
		icon: User
	}
];
function isAdminRouteActive() {
	if (typeof window === "undefined") return false;
	const params = new URLSearchParams(window.location.search);
	return window.location.hash === "#admin" || window.location.pathname === "/admin" || params.get("admin") === "1";
}
var NBDCAppShell = () => {
	const { authReady, user, refreshCurrentUser, isAuthorizedAdmin, logout, activeSection, setActiveSection, adminMode, setAdminMode, appUpdateConfig, dataQuotaExceeded, showToast, toastMessage, dismissToast } = useNBDC();
	const isOnline = useOnlineStatus();
	const [mobileMenuOpen, setMobileMenuOpen] = import_react.useState(false);
	const [verifyDonorCode, setVerifyDonorCode] = import_react.useState(null);
	const [verifyBusy, setVerifyBusy] = import_react.useState(false);
	const [verifyMsg, setVerifyMsg] = import_react.useState("");
	const [gmailLinkState, setGmailLinkState] = import_react.useState(null);
	const [dismissedUpdateCode, setDismissedUpdateCode] = import_react.useState(null);
	const hasNewerAppVersion = Boolean(appUpdateConfig && appUpdateConfig.latestVersionCode > 6);
	const isUpdateModalVisible = Boolean(!adminMode && hasNewerAppVersion && appUpdateConfig && (appUpdateConfig.forceUpdate || dismissedUpdateCode !== appUpdateConfig.latestVersionCode));
	const isForceUpdateBlocked = Boolean(isUpdateModalVisible && appUpdateConfig?.forceUpdate);
	const forceUpdateRef = import_react.useRef(isForceUpdateBlocked);
	import_react.useEffect(() => {
		forceUpdateRef.current = isForceUpdateBlocked;
	}, [isForceUpdateBlocked]);
	const navHistoryRef = import_react.useRef(["home"]);
	const lastBackPressRef = import_react.useRef(0);
	const activeSectionRef = import_react.useRef(activeSection);
	const adminModeRef = import_react.useRef(adminMode);
	const mobileMenuOpenRef = import_react.useRef(mobileMenuOpen);
	const verifyDonorCodeRef = import_react.useRef(verifyDonorCode);
	import_react.useEffect(() => {
		activeSectionRef.current = activeSection;
	}, [activeSection]);
	import_react.useEffect(() => {
		adminModeRef.current = adminMode;
	}, [adminMode]);
	import_react.useEffect(() => {
		mobileMenuOpenRef.current = mobileMenuOpen;
	}, [mobileMenuOpen]);
	import_react.useEffect(() => {
		verifyDonorCodeRef.current = verifyDonorCode;
	}, [verifyDonorCode]);
	import_react.useEffect(() => {
		if (typeof window !== "undefined" && !window.history.state?.nbdcGuard) {
			const currentPath = `${window.location.pathname}${window.location.search}${window.location.hash}`;
			window.history.replaceState({ nbdcRoot: true }, "", currentPath || "/");
			window.history.pushState({
				nbdcGuard: true,
				section: "home"
			}, "", currentPath || "/");
		}
		const syncRoute = () => {
			if (isAdminRouteActive()) setAdminMode(true);
			const verifyCode = new URLSearchParams(window.location.search).get("verify");
			if (verifyCode) setVerifyDonorCode(verifyCode);
		};
		const handlePopState = () => {
			if (isAdminRouteActive()) {
				setAdminMode(true);
				return;
			}
			if (forceUpdateRef.current) {
				showToast("অ্যাপ আপডেট করুন", "ব্যবহার চালিয়ে যেতে আগে নতুন ভার্সনে আপডেট করুন।");
				window.history.pushState({ nbdcGuard: true }, "");
				return;
			}
			if (mobileMenuOpenRef.current) {
				setMobileMenuOpen(false);
				window.history.pushState({ nbdcGuard: true }, "");
				return;
			}
			if (verifyDonorCodeRef.current) {
				setVerifyDonorCode(null);
				window.history.pushState({ nbdcGuard: true }, "");
				return;
			}
			if (adminModeRef.current) {
				setAdminMode(false);
				navHistoryRef.current = ["home"];
				setActiveSection("home");
				window.history.pushState({ nbdcGuard: true }, "");
				return;
			}
			if (activeSectionRef.current !== "home") {
				const stack = navHistoryRef.current;
				if (stack.length > 1) stack.pop();
				const prev = stack[stack.length - 1] || "home";
				setActiveSection(prev);
				window.scrollTo({
					top: 0,
					behavior: "smooth"
				});
				window.history.pushState({
					nbdcGuard: true,
					section: prev
				}, "");
				return;
			}
			const now = Date.now();
			if (now - lastBackPressRef.current > 2500) {
				lastBackPressRef.current = now;
				showToast("হোম স্ক্রিন", "অ্যাপ থেকে বের হতে চাইলে আরেকবার Back চাপুন।");
				window.history.pushState({
					nbdcGuard: true,
					section: "home"
				}, "");
			}
		};
		syncRoute();
		window.addEventListener("hashchange", syncRoute);
		window.addEventListener("popstate", handlePopState);
		return () => {
			window.removeEventListener("hashchange", syncRoute);
			window.removeEventListener("popstate", handlePopState);
		};
	}, [
		setActiveSection,
		setAdminMode,
		showToast
	]);
	import_react.useEffect(() => {
		if (typeof window === "undefined") return;
		const approveDeviceId = new URLSearchParams(window.location.search).get("approveDevice");
		if (!approveDeviceId) return;
		if (!isSignInWithEmailLink(auth, window.location.href)) return;
		let cancelled = false;
		setGmailLinkState({
			status: "loading",
			message: "জিমেইল অনুমোদন যাচাই করা হচ্ছে..."
		});
		signInWithEmailLink(auth, AUTHORIZED_OWNER_EMAIL, window.location.href).then(async (cred) => {
			await approveAdminDevice(cred.user.uid, approveDeviceId);
			if (!cancelled) {
				setGmailLinkState({
					status: "success",
					message: "নতুন ডিভাইসটি সফলভাবে অনুমোদিত হয়েছে! এখন আপনার NBDC অ্যাপে ফিরে যান—অ্যাডমিন প্যানেল নিজে থেকেই খুলে যাবে।"
				});
				window.history.replaceState(null, "", "/");
			}
		}).catch((err) => {
			if (!cancelled) setGmailLinkState({
				status: "error",
				message: err instanceof Error ? err.message : "অনুমোদন লিংকটির মেয়াদ শেষ বা অবৈধ। অ্যাপ থেকে নতুন লিংক পাঠান।"
			});
		});
		return () => {
			cancelled = true;
		};
	}, []);
	if (gmailLinkState) return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "min-h-screen bg-slate-50 flex items-center justify-center p-4",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 text-center space-y-4 shadow-sm",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("img", {
					src: NBDC_LOGO_PATH,
					alt: "NBDC",
					className: "mx-auto h-14 w-14 rounded-full border border-slate-200 object-cover"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "text-lg font-bold text-slate-900",
					children: gmailLinkState.status === "success" ? "ডিভাইস অনুমোদিত হয়েছে" : gmailLinkState.status === "error" ? "অনুমোদন সম্পন্ন হয়নি" : "যাচাই চলছে..."
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: `rounded-xl border p-3 text-xs font-semibold leading-relaxed ${gmailLinkState.status === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-900" : gmailLinkState.status === "error" ? "border-red-200 bg-red-50 text-red-800" : "border-slate-200 bg-slate-50 text-slate-700"}`,
					children: gmailLinkState.message
				}),
				gmailLinkState.status !== "loading" && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: () => setGmailLinkState(null),
					className: "w-full min-h-[42px] rounded-xl bg-red-700 px-4 py-2 text-xs font-bold text-white hover:bg-red-800 cursor-pointer",
					children: "অ্যাপে প্রবেশ করুন"
				})
			]
		})
	});
	const navigateTo = (section) => {
		if (section !== activeSection) {
			const stack = navHistoryRef.current;
			if (stack[stack.length - 1] !== section) stack.push(section);
			window.history.pushState({
				nbdcGuard: true,
				section
			}, "");
		}
		setActiveSection(section);
		setMobileMenuOpen(false);
		window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	};
	if (adminMode) return /* @__PURE__ */ import_jsx_runtime.jsx(import_react.Suspense, {
		fallback: /* @__PURE__ */ import_jsx_runtime.jsx(PageFallback, {}),
		children: /* @__PURE__ */ import_jsx_runtime.jsx(AdminPortal, { onExitAdmin: () => {
			setAdminMode(false);
			navHistoryRef.current = ["home"];
			setActiveSection("home");
			if (window.location.hash === "#admin") window.history.replaceState({
				nbdcGuard: true,
				section: "home"
			}, "", "/");
			else window.history.pushState({
				nbdcGuard: true,
				section: "home"
			}, "");
		} })
	});
	if (!authReady) return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("img", {
			src: NBDC_LOGO_PATH,
			alt: "NBDC Logo",
			className: "h-16 w-16 rounded-full border border-slate-200 object-cover animate-pulse"
		}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
			className: "mt-4 text-sm font-semibold text-slate-700",
			children: "নেছারাবাদ ব্লাড ডোনার ক্লাব (NBDC) লোড হচ্ছে..."
		})]
	});
	if (!user) return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "min-h-screen bg-slate-50 flex flex-col justify-between py-6 pt-safe pb-safe px-4 sm:px-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mx-auto w-full max-w-2xl space-y-5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("img", {
							src: NBDC_LOGO_PATH,
							alt: "NBDC",
							className: "h-9 w-9 rounded-full border border-slate-200 object-cover"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-base font-bold text-slate-900",
							children: "নেছারাবাদ ব্লাড ডোনার ক্লাব (NBDC)"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "mt-0.5 text-xs sm:text-sm font-semibold text-slate-700",
							children: "স্থাপিত: ২২শে এপ্রিল ২০১৭ ইং · সম্পূর্ণ অরাজনৈতিক ও সামাজিক স্বেচ্ছাসেবী সংগঠন"
						})] })]
					}), /* @__PURE__ */ import_jsx_runtime.jsx(PWAInstallButton, { compact: true })]
				}), /* @__PURE__ */ import_jsx_runtime.jsx(AuthPage, {})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("footer", {
				className: "mt-8 text-center text-xs text-slate-500",
				children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" নেছারাবাদ ব্লাড ডোনার ক্লাব (NBDC) · মানবতার সেবায় নিয়োজিত"
				]
			}),
			!isOnline && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(WifiOff, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "অফলাইন মোড — সংরক্ষিত তথ্য দেখানো হচ্ছে" })]
			}),
			toastMessage && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "fixed top-4 right-4 z-50 max-w-sm rounded-2xl border border-slate-200 bg-white p-4 shadow-lg",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-sm font-bold text-slate-900",
						children: toastMessage.title
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-1 text-xs text-slate-600 leading-relaxed",
						children: toastMessage.body
					})] }), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: dismissToast,
						className: "rounded-lg p-1 text-slate-400 hover:bg-slate-100 cursor-pointer",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-4 w-4" })
					})]
				})
			}),
			verifyDonorCode && /* @__PURE__ */ import_jsx_runtime.jsx(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ import_jsx_runtime.jsx(QrVerifyModal, {
					donorCode: verifyDonorCode,
					onClose: () => {
						setVerifyDonorCode(null);
						window.history.replaceState(null, "", "/");
					}
				})
			}),
			isUpdateModalVisible && appUpdateConfig && /* @__PURE__ */ import_jsx_runtime.jsx(ForceUpdateModal, {
				config: appUpdateConfig,
				onDismissOptional: !appUpdateConfig.forceUpdate ? () => setDismissedUpdateCode(appUpdateConfig.latestVersionCode) : void 0
			})
		]
	});
	if (user.email && user.email.toLowerCase() === "nesarabadblooddonorclub2017@gmail.com" && !user.emailVerified) return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "min-h-screen bg-slate-50 flex items-center justify-center p-4",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 space-y-5 text-center",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("img", {
					src: NBDC_LOGO_PATH,
					alt: "NBDC",
					className: "mx-auto h-14 w-14 rounded-full border border-slate-200 object-cover"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "text-lg font-bold text-slate-900",
					children: "অ্যাডমিন ইমেইল ভেরিফিকেশন প্রয়োজন"
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
					className: "mt-1 text-xs text-slate-600 leading-relaxed",
					children: [
						"আপনি সফলভাবে সাইন-ইন করেছেন (",
						/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: user.email }),
						")। নিরাপত্তা নিশ্চিত করতে আপনার Gmail ইনবক্সে পাঠানো ভেরিফিকেশন লিংকে ১ বার ক্লিক করুন, তারপর নিচের বাটনে চাপ দিন।"
					]
				})] }),
				verifyMsg && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900",
					children: verifyMsg
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-2.5",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							disabled: verifyBusy,
							onClick: async () => {
								setVerifyBusy(true);
								setVerifyMsg("");
								try {
									await refreshCurrentUser();
									if (!auth.currentUser?.emailVerified) setVerifyMsg("এখনো ভেরিফিকেশন সম্পন্ন হয়নি—জিমেইলের লিংকে ক্লিক করে আবার চেষ্টা করুন।");
								} finally {
									setVerifyBusy(false);
								}
							},
							className: "w-full min-h-[44px] rounded-xl bg-red-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-red-800 disabled:opacity-60 cursor-pointer",
							children: verifyBusy ? "যাচাই হচ্ছে..." : "ভেরিফাই সম্পন্ন করেছি — প্রবেশ করুন"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							disabled: verifyBusy,
							onClick: async () => {
								setVerifyBusy(true);
								setVerifyMsg("");
								try {
									await sendEmailVerification(user);
									setVerifyMsg(`${user.email} ইনবক্সে নতুন ভেরিফিকেশন লিংক পাঠানো হয়েছে। (Spam ফোল্ডারও চেক করুন)`);
								} catch (err) {
									setVerifyMsg(err instanceof Error ? err.message : "ইমেইল পাঠাতে কিছুক্ষণ পর আবার চেষ্টা করুন।");
								} finally {
									setVerifyBusy(false);
								}
							},
							className: "w-full min-h-[42px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer",
							children: "ভেরিফিকেশন লিংক আবার পাঠান"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: logout,
							className: "w-full py-2 text-xs font-semibold text-slate-600 hover:text-red-700 cursor-pointer",
							children: "লগআউট করুন"
						})
					]
				})
			]
		})
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "min-h-screen bg-slate-50 flex flex-col lg:flex-row",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("aside", {
				className: "hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-slate-200 bg-white z-30",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-3 px-5 py-5 border-b border-slate-100",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("img", {
							src: NBDC_LOGO_PATH,
							alt: "NBDC Logo",
							className: "h-11 w-11 rounded-full border border-slate-200 object-cover shrink-0"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm font-bold text-slate-900 truncate",
								children: "নেছারাবাদ ব্লাড ডোনার ক্লাব"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs font-medium text-slate-600 truncate",
								children: "স্থাপিত: ২২ এপ্রিল ২০১৭"
							})]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("nav", {
						className: "flex-1 overflow-y-auto px-3 py-4 space-y-1",
						children: PUBLIC_NAV_ITEMS.map((item) => {
							const Icon = item.icon;
							const isActive = activeSection === item.id;
							return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => navigateTo(item.id),
								className: `w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition cursor-pointer ${isActive ? "bg-red-700 text-white" : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"}`,
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Icon, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "truncate",
									children: item.label
								})]
							}, item.id);
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "p-4 border-t border-slate-100 space-y-2.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx(PWAInstallButton, {}),
							isAuthorizedAdmin && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => setAdminMode(true),
								className: "w-full flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(ShieldCheck, { className: "h-3.5 w-3.5 text-red-700" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "অ্যাডমিন প্যানেল" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: logout,
								className: "w-full flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-red-50 hover:text-red-700 hover:border-red-200 transition cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(LogOut, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "লগআউট করুন" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-[11px] text-slate-500",
								children: [
									"© ",
									(/* @__PURE__ */ new Date()).getFullYear(),
									" NBDC · মানবতার সেবায় নিয়োজিত"
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
				className: "lg:hidden sticky top-0 z-30 min-h-14 pt-safe border-b border-slate-200 bg-white/95 backdrop-blur-md px-4 flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => navigateTo("home"),
					className: "flex items-center gap-2.5 min-w-0 cursor-pointer",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("img", {
						src: NBDC_LOGO_PATH,
						alt: "NBDC",
						className: "h-8 w-8 rounded-full border border-slate-200 object-cover shrink-0"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-sm font-bold text-slate-900 truncate",
						children: "নেছারাবাদ ব্লাড ডোনার ক্লাব"
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-2 shrink-0",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(PWAInstallButton, { compact: true }), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => {
							window.history.pushState({
								nbdcGuard: true,
								menu: true
							}, "");
							setMobileMenuOpen(true);
						},
						"aria-label": "মেনু খুলুন",
						className: "flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Menu, { className: "h-5 w-5" })
					})]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("main", {
				className: "flex-1 lg:pl-64 pb-24 lg:pb-12",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-5",
					children: [dataQuotaExceeded && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs sm:text-sm text-amber-950 leading-relaxed",
						children: isAuthorizedAdmin ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "আপনার কোনো তথ্য মুছে যায়নি।" }), " আজকের Firebase ফ্রি ডেইলি রিড কোটা সাময়িকভাবে শেষ হয়ে গেছে। কোটা রিসেট হলেই সব ছবি, কমিটি সদস্য ও জরুরি নম্বর নিজে থেকেই আবার দেখাবে।"] }) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "সার্ভার সাময়িক ব্যস্ত" }), " — কিছুক্ষণ পর আবার চেষ্টা করুন।"] })
					}), /* @__PURE__ */ import_jsx_runtime.jsxs(import_react.Suspense, {
						fallback: /* @__PURE__ */ import_jsx_runtime.jsx(PageFallback, {}),
						children: [
							activeSection === "home" && /* @__PURE__ */ import_jsx_runtime.jsx(HomePage, {}),
							activeSection === "find-blood" && /* @__PURE__ */ import_jsx_runtime.jsx(FindBloodPage, {}),
							activeSection === "become-donor" && /* @__PURE__ */ import_jsx_runtime.jsx(DonorProfilePage, {}),
							activeSection === "committee" && /* @__PURE__ */ import_jsx_runtime.jsx(CommitteePage, {}),
							activeSection === "activities" && /* @__PURE__ */ import_jsx_runtime.jsx(ActivitiesAndGalleryPage, { mode: "activities" }),
							activeSection === "gallery" && /* @__PURE__ */ import_jsx_runtime.jsx(ActivitiesAndGalleryPage, { mode: "gallery" }),
							activeSection === "emergency" && /* @__PURE__ */ import_jsx_runtime.jsx(EmergencyPage, {}),
							activeSection === "faq" && /* @__PURE__ */ import_jsx_runtime.jsx(FaqPage, {}),
							activeSection === "about" && /* @__PURE__ */ import_jsx_runtime.jsx(AboutPage, {}),
							activeSection === "profile" && /* @__PURE__ */ import_jsx_runtime.jsx(DonorProfilePage, {})
						]
					})]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("nav", {
				className: "lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md pb-safe",
				children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-5 h-16 items-center",
					children: [
						{
							id: "home",
							label: "হোম",
							icon: House
						},
						{
							id: "find-blood",
							label: "রক্ত খুঁজুন",
							icon: Droplets
						},
						{
							id: "become-donor",
							label: "রক্তদাতা",
							icon: UserPlus
						},
						{
							id: "emergency",
							label: "জরুরি",
							icon: PhoneCall
						},
						{
							id: "profile",
							label: "প্রোফাইল",
							icon: User
						}
					].map((tab) => {
						const Icon = tab.icon;
						const active = activeSection === tab.id;
						return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => navigateTo(tab.id),
							className: `flex flex-col items-center justify-center h-full px-1 cursor-pointer ${active ? "text-red-700" : "text-slate-600"}`,
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Icon, { className: "h-5 w-5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "mt-1 text-[10px] font-semibold truncate max-w-full",
								children: tab.label
							})]
						}, tab.id);
					})
				})
			}),
			mobileMenuOpen && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "lg:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "w-72 max-w-[85vw] bg-white h-full p-5 flex flex-col justify-between overflow-y-auto",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center justify-between pb-4 border-b border-slate-100",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-base font-bold text-slate-900",
							children: "সকল মেনু"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => setMobileMenuOpen(false),
							className: "rounded-lg p-1.5 text-slate-500 hover:bg-slate-100",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-5 w-5" })
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "mt-4 space-y-1",
						children: PUBLIC_NAV_ITEMS.map((item) => {
							const Icon = item.icon;
							const active = activeSection === item.id;
							return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => navigateTo(item.id),
								className: `w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold cursor-pointer ${active ? "bg-red-700 text-white" : "text-slate-700 hover:bg-slate-100"}`,
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Icon, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: item.label })]
							}, item.id);
						})
					})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "pt-4 border-t border-slate-100 space-y-3",
						children: [
							isAuthorizedAdmin && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => {
									setMobileMenuOpen(false);
									setAdminMode(true);
								},
								className: "w-full flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(ShieldCheck, { className: "h-3.5 w-3.5 text-red-700" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "অ্যাডমিন প্যানেল" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => {
									setMobileMenuOpen(false);
									logout();
								},
								className: "w-full flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(LogOut, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "লগআউট করুন" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "text-xs text-slate-500 flex items-center gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "h-4 w-4 text-red-700" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "নেছারাবাদ ব্লাড ডোনার ক্লাব (NBDC)" })]
							})
						]
					})]
				})
			}),
			!isOnline && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "fixed bottom-20 lg:bottom-5 left-4 z-50 flex items-center gap-2 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(WifiOff, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "অফলাইন মোড — সংরক্ষিত তথ্য দেখানো হচ্ছে" })]
			}),
			toastMessage && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "fixed top-16 lg:top-5 right-4 z-50 max-w-sm rounded-2xl border border-slate-200 bg-white p-4 shadow-lg",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-start justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-sm font-bold text-slate-900",
						children: toastMessage.title
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-1 text-xs text-slate-600 leading-relaxed",
						children: toastMessage.body
					})] }), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: dismissToast,
						className: "rounded-lg p-1 text-slate-400 hover:bg-slate-100 cursor-pointer",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-4 w-4" })
					})]
				})
			}),
			verifyDonorCode && /* @__PURE__ */ import_jsx_runtime.jsx(import_react.Suspense, {
				fallback: null,
				children: /* @__PURE__ */ import_jsx_runtime.jsx(QrVerifyModal, {
					donorCode: verifyDonorCode,
					onClose: () => {
						setVerifyDonorCode(null);
						window.history.replaceState(null, "", "/");
					}
				})
			}),
			isUpdateModalVisible && appUpdateConfig && /* @__PURE__ */ import_jsx_runtime.jsx(ForceUpdateModal, {
				config: appUpdateConfig,
				onDismissOptional: !appUpdateConfig.forceUpdate ? () => setDismissedUpdateCode(appUpdateConfig.latestVersionCode) : void 0,
				onOpenAdmin: isAuthorizedAdmin ? () => setAdminMode(true) : void 0
			})
		]
	});
};
function App() {
	return /* @__PURE__ */ import_jsx_runtime.jsx(ErrorBoundary, { children: /* @__PURE__ */ import_jsx_runtime.jsx(NBDCProvider, { children: /* @__PURE__ */ import_jsx_runtime.jsx(NBDCAppShell, {}) }) });
}
// src/main.tsx
var isNativeCapacitor = Boolean(window.Capacitor?.isNativePlatform?.());
if ("serviceWorker" in navigator && isNativeCapacitor) {
	navigator.serviceWorker.getRegistrations().then((registrations) => {
		for (const reg of registrations) if (!(reg.active?.scriptURL || reg.installing?.scriptURL || reg.waiting?.scriptURL || "").includes("firebase-messaging-sw.js")) reg.unregister().catch(() => {});
	}).catch(() => {});
	if ("caches" in window) caches.keys().then((keys) => {
		for (const key of keys) if (key.includes("workbox") || key.includes("precache")) caches.delete(key).catch(() => {});
	}).catch(() => {});
}
import_client.createRoot(document.getElementById("root")).render(/* @__PURE__ */ import_jsx_runtime.jsx(App, {}));
export { collectClientDeviceInfoAsync as $, submitBloodRequest as A, ACTIVITY_CATEGORY_LABELS as B, getMyDonationUpdateRequests as C, removeAdminDevice as D, recordAdminDeviceLogin as E, uploadImageToStorage as F, DEV_FACEBOOK_URL as G, COMMITTEE_CATEGORY_LABELS as H, upsertOwnerAdminOnLogin as I, FAQ_TOPIC_LABELS as J, DEV_WHATSAPP_URL as K, verifyDonorIdCard as L, triggerBroadcastPushNotification as M, updateAdminDisplayName as N, renameAdminDevice as O, updateOwnDonorBasicProfile as P, PUBLIC_APP_URL as Q, writeAdminLog as R, fetchVisitorStats as S, notifyBloodRequestApproved as T, DEFAULT_APK_DOWNLOAD_URL as U, AUTHORIZED_OWNER_EMAIL as V, DEVELOPER_PHOTO_PATH as W, FB_PAGE_URL as X, FB_GROUP_URL as Y, NBDC_LOGO_PATH as Z, fetchAdminNotifications as _, adminAddDoc as a, getPublicAppBaseUrl as at, fetchAllDonorsAdmin as b, adminModerateDonationUpdate as c, normalizeCommitteeCategory as ct, adminUpdateDonorDetails as d, formatBloodRequestShareText as et, adminUpdateDonorStatus as f, fetchAdminLogs as g, deleteStorageFile as h, useNBDC as i, getOrCreateAdminDeviceId as it, submitDonationUpdateRequest as j, saveAppUpdateConfig as k, adminUpdateBloodRequest as l, checkAndNotifyThreeMonthEligibleDonors as m, BLOOD_GROUPS as n, generateRequestCode as nt, adminCreateDonor as o, getThreeMonthEligibility as ot, bootstrapOfficialNbdcContent as p, EMERGENCY_CATEGORY_LABELS as q, PasswordInput as r, getLocalTodayDateKey as rt, adminDeleteDoc as s, isValidBdMobile as st, AuthPage as t, formatTelHref as tt, adminUpdateDoc as u, fetchAdminProfile as v, markAdminNotificationRead as w, fetchPendingDonationUpdates as x, fetchAllBloodRequestsAdmin as y, auth as z };
