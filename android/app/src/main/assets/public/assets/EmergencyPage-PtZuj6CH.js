import { n as __toESM } from "./rolldown-runtime-C78Zp_UF.js";
import { E as MapPin, b as Phone, d as ShieldCheck, nt as require_react, x as PhoneCall } from "./icons-vendor-cMAB620P.js";
import { i as useNBDC, q as EMERGENCY_CATEGORY_LABELS, tt as formatTelHref } from "./index-ETATr7gZ.js";
import { t as require_jsx_runtime } from "./react-vendor-BaJ8LumJ.js";
// src/pages/EmergencyPage.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var CATEGORIES = [
	"HOSPITALS",
	"AMBULANCE",
	"FERRY",
	"COURIER",
	"FIRE_SERVICE"
];
var EmergencyPage = () => {
	const { emergencyContacts } = useNBDC();
	const [selectedCat, setSelectedCat] = import_react.useState("ALL");
	const verifiedList = emergencyContacts.filter((c) => c.verified !== false);
	const filtered = selectedCat === "ALL" ? verifiedList : verifiedList.filter((c) => c.category === selectedCat);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "rounded-2xl border border-slate-200 bg-white p-6 sm:p-8",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-700 shrink-0",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(PhoneCall, { className: "h-6 w-6" })
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
					className: "text-xl sm:text-2xl font-bold text-slate-900",
					children: "জরুরি যোগাযোগ ডিরেক্টরি (নেছারাবাদ / স্বরূপকাঠি)"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-sm text-slate-600",
					children: "কেবলমাত্র অ্যাডমিন কর্তৃক যাচাইকৃত হাসপাতাল, অ্যাম্বুলেন্স, ফেরি, কুরিয়ার ও ফায়ার সার্ভিসের নম্বর।"
				})] })]
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mt-5 flex flex-wrap gap-2",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: () => setSelectedCat("ALL"),
					className: `rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${selectedCat === "ALL" ? "bg-red-700 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`,
					children: "সকল সেবা"
				}), CATEGORIES.map((cat) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: () => setSelectedCat(cat),
					className: `rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${selectedCat === cat ? "bg-red-700 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`,
					children: EMERGENCY_CATEGORY_LABELS[cat]
				}, cat))]
			})]
		}), filtered.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "rounded-2xl border border-slate-200 bg-white p-10 text-center",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx(ShieldCheck, { className: "mx-auto h-10 w-10 text-slate-300" }),
				/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
					className: "mt-3 text-base font-bold text-slate-900",
					children: "যাচাইকৃত জরুরি নম্বর এখনো যুক্ত করা হয়নি"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-1 text-sm text-slate-600 max-w-md mx-auto",
					children: "ভুল বা অযাচাইকৃত নম্বর এড়াতে আমরা কোনো কাল্পনিক নম্বর প্রদর্শন করি না। অ্যাডমিন ড্যাশবোর্ড থেকে যাচাইকৃত নম্বর যুক্ত করার সাথে সাথে এখানে দেখা যাবে।"
				})
			]
		}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "grid grid-cols-1 md:grid-cols-2 gap-4",
			children: filtered.map((item) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-2xl border border-slate-200 bg-white p-5 flex flex-col justify-between gap-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs text-slate-500",
						children: EMERGENCY_CATEGORY_LABELS[item.category]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
						className: "mt-1 text-lg font-bold text-slate-900",
						children: item.organizationName
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "mt-1.5 text-sm text-slate-600 flex items-start gap-1.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(MapPin, { className: "h-4 w-4 text-slate-400 shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: item.address })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-2 text-sm font-mono font-bold text-slate-900 tabular-nums",
						children: item.contactNumber
					})
				] }), /* @__PURE__ */ import_jsx_runtime.jsxs("a", {
					href: formatTelHref(item.contactNumber),
					className: "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Phone, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "কল করুন (Call Now)" })]
				})]
			}, item.id))
		})]
	});
};
export { EmergencyPage };
