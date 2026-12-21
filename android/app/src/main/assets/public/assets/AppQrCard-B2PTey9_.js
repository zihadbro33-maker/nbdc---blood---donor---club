import { n as __toESM } from "./rolldown-runtime-C78Zp_UF.js";
import { B as Download, V as Copy, _ as QrCode, nt as require_react, p as Share2, t as X } from "./icons-vendor-cMAB620P.js";
import { n as require_browser, t as saveCanvasAsPng } from "./saveImage-CUCXP0VE.js";
import { Z as NBDC_LOGO_PATH, i as useNBDC } from "./index-CjelwKed.js";
import { t as require_jsx_runtime } from "./react-vendor-BaJ8LumJ.js";
// src/components/AppQrCard.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_browser = /* @__PURE__ */ __toESM(require_browser(), 1);
var import_jsx_runtime = require_jsx_runtime();
var STORAGE_KEY = "nbdc_public_app_url";
var FALLBACK_PUBLIC_URL = "https://ais-pre-4kvjo7vn7igxyojpeo2wdp-695481229896.asia-northeast1.run.app";
function getDefaultAppUrl() {
	try {
		const saved = localStorage.getItem(STORAGE_KEY);
		if (saved && /^https?:\/\//i.test(saved.trim())) return saved.trim();
	} catch {}
	if (typeof window !== "undefined") {
		const origin = window.location.origin;
		const isLocalOrDev = origin.includes("localhost") || origin.includes("127.0.0.1") || origin.includes("capacitor://") || origin.includes("ionic://") || origin.includes("ais-dev-");
		if (/^https?:\/\//i.test(origin) && !isLocalOrDev) return origin;
	}
	return FALLBACK_PUBLIC_URL;
}
var AppQrCard = ({ editable = false }) => {
	const { showToast } = useNBDC();
	const [appUrl, setAppUrl] = import_react.useState(getDefaultAppUrl);
	const [qrDataUrl, setQrDataUrl] = import_react.useState("");
	const [posterPreviewUrl, setPosterPreviewUrl] = import_react.useState("");
	const cleanUrl = /^https?:\/\//i.test(appUrl.trim()) ? appUrl.trim() : FALLBACK_PUBLIC_URL;
	const isUnpublishedPreviewUrl = cleanUrl.includes("ais-pre-");
	import_react.useEffect(() => {
		import_browser.toDataURL(cleanUrl, {
			width: 520,
			margin: 2,
			errorCorrectionLevel: "H",
			color: {
				dark: "#0f172a",
				light: "#ffffff"
			}
		}).then(setQrDataUrl).catch(() => setQrDataUrl(""));
	}, [cleanUrl]);
	const handleUrlChange = (next) => {
		setAppUrl(next);
		try {
			if (/^https?:\/\//i.test(next.trim())) localStorage.setItem(STORAGE_KEY, next.trim());
		} catch {}
	};
	const handleCopyLink = async () => {
		try {
			await navigator.clipboard.writeText(cleanUrl);
			showToast("লিংক কপি হয়েছে", "অ্যাপের হোমপেজ লিংক ক্লিপবোর্ডে কপি করা হয়েছে।");
		} catch {
			showToast("কপি করা যায়নি", "অনুগ্রহ করে আবার চেষ্টা করুন।");
		}
	};
	const handleShareLink = async () => {
		try {
			if (navigator.share) {
				await navigator.share({
					title: "নেছারাবাদ ব্লাড ডোনার ক্লাব (NBDC)",
					text: "NBDC অ্যাপ খুলুন ও উপরের ইনস্টল বাটনে ক্লিক করে ইনস্টল করুন:",
					url: cleanUrl
				});
				return;
			}
		} catch {}
		handleCopyLink();
	};
	const handleDownloadPoster = async () => {
		if (!qrDataUrl) return;
		const canvas = document.createElement("canvas");
		canvas.width = 900;
		canvas.height = 1120;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const drawRoundRect = (x, y, w, h, r) => {
			ctx.beginPath();
			ctx.moveTo(x + r, y);
			ctx.lineTo(x + w - r, y);
			ctx.quadraticCurveTo(x + w, y, x + w, y + r);
			ctx.lineTo(x + w, y + h - r);
			ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
			ctx.lineTo(x + r, y + h);
			ctx.quadraticCurveTo(x, y + h, x, y + h - r);
			ctx.lineTo(x, y + r);
			ctx.quadraticCurveTo(x, y, x + r, y);
			ctx.closePath();
		};
		ctx.fillStyle = "#f8fafc";
		ctx.fillRect(0, 0, 900, 1120);
		drawRoundRect(36, 36, 828, 1048, 36);
		ctx.fillStyle = "#ffffff";
		ctx.fill();
		ctx.lineWidth = 4;
		ctx.strokeStyle = "#e2e8f0";
		ctx.stroke();
		ctx.save();
		drawRoundRect(36, 36, 828, 250, 36);
		ctx.clip();
		const grad = ctx.createLinearGradient(36, 36, 864, 286);
		grad.addColorStop(0, "#7f1d1d");
		grad.addColorStop(.55, "#b91c1c");
		grad.addColorStop(1, "#dc2626");
		ctx.fillStyle = grad;
		ctx.fillRect(36, 36, 828, 250);
		ctx.fillStyle = "#f59e0b";
		ctx.fillRect(36, 276, 828, 10);
		ctx.restore();
		const loadImg = (src) => new Promise((resolve, reject) => {
			const img = new Image();
			img.crossOrigin = "anonymous";
			img.onload = () => resolve(img);
			img.onerror = reject;
			img.src = src;
		});
		try {
			const logoImg = await loadImg(NBDC_LOGO_PATH);
			ctx.save();
			ctx.beginPath();
			ctx.arc(450, 120, 56, 0, Math.PI * 2);
			ctx.fillStyle = "#ffffff";
			ctx.fill();
			ctx.lineWidth = 4;
			ctx.strokeStyle = "#fde68a";
			ctx.stroke();
			ctx.beginPath();
			ctx.arc(450, 120, 49, 0, Math.PI * 2);
			ctx.closePath();
			ctx.clip();
			ctx.drawImage(logoImg, 401, 71, 98, 98);
			ctx.restore();
		} catch {}
		ctx.textAlign = "center";
		ctx.fillStyle = "#ffffff";
		ctx.font = "bold 34px sans-serif";
		ctx.fillText("নেছারাবাদ ব্লাড ডোনার ক্লাব", 450, 222);
		ctx.fillStyle = "#fecaca";
		ctx.font = "600 20px sans-serif";
		ctx.fillText("NESARABAD BLOOD DONOR CLUB (NBDC)", 450, 256);
		ctx.fillStyle = "#0f172a";
		ctx.font = "bold 30px sans-serif";
		ctx.fillText("QR কোড স্ক্যান করে অ্যাপ ইনস্টল করুন", 450, 356);
		ctx.fillStyle = "#475569";
		ctx.font = "20px sans-serif";
		ctx.fillText("হোমপেজ ওপেন হলে উপরের ইনস্টল বাটনে ক্লিক করুন", 450, 394);
		drawRoundRect(190, 430, 520, 520, 28);
		ctx.fillStyle = "#ffffff";
		ctx.fill();
		ctx.lineWidth = 4;
		ctx.strokeStyle = "#fecaca";
		ctx.stroke();
		try {
			const qrImg = await loadImg(qrDataUrl);
			ctx.drawImage(qrImg, 214, 454, 472, 472);
		} catch {}
		ctx.fillStyle = "#b91c1c";
		ctx.font = "bold 22px sans-serif";
		ctx.fillText("স্বেচ্ছায় করি রক্তদান, গাই মানবতার জয়গান", 450, 1004);
		ctx.fillStyle = "#64748b";
		ctx.font = "16px monospace";
		ctx.fillText(cleanUrl.slice(0, 58), 450, 1044);
		const result = await saveCanvasAsPng(canvas, "NBDC_App_QR_Code.png");
		if (result.ok) {
			if (result.method === "gallery") showToast("ডাউনলোড সম্পন্ন!", `QR পোস্টার গ্যালারিতে সেভ হয়েছে (${result.savedPath || "Pictures/NBDC"})।`);
			else if (result.method === "preview") {
				setPosterPreviewUrl(result.dataUrl);
				showToast("QR পোস্টার তৈরি হয়েছে", "ছবির ওপর চেপে ধরে গ্যালারিতে সেভ করুন।");
			} else if (result.method === "download") showToast("ডাউনলোড শুরু হয়েছে", "QR পোস্টার PNG হিসেবে সেভ হচ্ছে।");
		} else showToast("ত্রুটি", result.error || "QR পোস্টার ডাউনলোড করা যায়নি।");
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-start gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-700",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(QrCode, { className: "h-5 w-5" })
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
					className: "text-base sm:text-lg font-bold text-slate-900",
					children: "অ্যাপের QR কোড (স্ক্যান করে ইনস্টল)"
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
					className: "mt-0.5 text-xs text-slate-600 leading-relaxed",
					children: [
						"এই QR কোডটি যেকোনো ফোনে স্ক্যান করলে সরাসরি NBDC অ্যাপের হোমপেজ খুলবে এবং উপরের ",
						/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "ইনস্টল" }),
						" বাটনে ক্লিক করে অ্যাপটি ইনস্টল করা যাবে।"
					]
				})] })]
			}),
			editable && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "space-y-1",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("label", {
						className: "block text-xs font-semibold text-slate-700",
						children: "অ্যাপের পাবলিক হোমপেজ লিংক (QR কোডের লিংক)"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("input", {
						type: "url",
						value: appUrl,
						onChange: (e) => handleUrlChange(e.target.value),
						placeholder: "https://...",
						className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs sm:text-sm font-mono focus:border-red-600 focus:outline-none"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-[11px] text-slate-500",
						children: "ভবিষ্যতে নিজস্ব ডোমেইন যুক্ত করলে এখানে সেই লিংক বসালেই নতুন QR কোড তৈরি হয়ে যাবে।"
					})
				]
			}),
			isUnpublishedPreviewUrl && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900 leading-relaxed",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "গুরুত্বপূর্ণ:" }),
					" QR কোডটি স্ক্যান করে ",
					/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "404" }),
					" দেখালে বুঝবেন এই লিংকটি এখনো পাবলিশ করা হয়নি। AI Studio থেকে অ্যাপটি ",
					/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Publish" }),
					" করুন—তাহলেই এই লিংক ও QR কোড সাথে সাথে চালু হয়ে যাবে (অথবা উপরে আপনার নিজস্ব লাইভ লিংক বসান)।"
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-col sm:flex-row items-center gap-6 rounded-2xl border border-red-100 bg-gradient-to-br from-red-50/50 via-white to-slate-50 p-5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "rounded-2xl border-2 border-red-200 bg-white p-3 shadow-sm shrink-0",
					children: qrDataUrl ? /* @__PURE__ */ import_jsx_runtime.jsx("img", {
						src: qrDataUrl,
						alt: "NBDC App Homepage QR Code",
						className: "h-44 w-44 sm:h-48 sm:w-48 object-contain"
					}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "flex h-44 w-44 items-center justify-center text-xs text-slate-400",
						children: "তৈরি হচ্ছে..."
					})
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex-1 space-y-3 text-center sm:text-left min-w-0 w-full",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-sm font-bold text-slate-900",
						children: "নেছারাবাদ ব্লাড ডোনার ক্লাব (NBDC)"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-1 text-xs text-slate-600 break-all font-mono",
						children: cleanUrl
					})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: handleDownloadPoster,
								disabled: !qrDataUrl,
								className: "inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-red-700 px-4 py-2 text-xs font-bold text-white hover:bg-red-800 disabled:opacity-60 cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "QR পোস্টার ডাউনলোড (PNG)" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: handleShareLink,
								className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Share2, { className: "h-3.5 w-3.5 text-red-700" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "শেয়ার" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: handleCopyLink,
								className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Copy, { className: "h-3.5 w-3.5 text-slate-600" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "লিংক কপি" })]
							})
						]
					})]
				})]
			}),
			posterPreviewUrl && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "w-full max-w-md rounded-2xl bg-white p-4 sm:p-5 space-y-3 shadow-2xl",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
								className: "text-sm font-bold text-slate-900",
								children: "অ্যাপ QR পোস্টার (সেভ করতে চেপে ধরুন)"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setPosterPreviewUrl(""),
								className: "rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 cursor-pointer",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-5 w-5" })
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("img", {
							src: posterPreviewUrl,
							alt: "NBDC App QR Poster",
							className: "w-full rounded-xl border border-slate-200"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-xs text-slate-600 text-center",
							children: [
								"ছবির ওপর আঙুল চেপে ধরে (Long Press) ",
								/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "Save / Download image" }),
								" করুন।"
							]
						})
					]
				})
			})
		]
	});
};
export { AppQrCard as t };
