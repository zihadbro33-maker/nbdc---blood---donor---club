import { n as __toESM } from "./rolldown-runtime-C78Zp_UF.js";
import { Z as CalendarDays, j as Image, nt as require_react, t as X } from "./icons-vendor-cMAB620P.js";
import { B as ACTIVITY_CATEGORY_LABELS, i as useNBDC } from "./index-DYL1nYZP.js";
import { t as require_jsx_runtime } from "./react-vendor-BaJ8LumJ.js";
// src/pages/ActivitiesAndGalleryPage.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var CATEGORIES = [
	"FREE_BLOOD_GROUP_TESTING",
	"BLOOD_DONATION_CAMPAIGN",
	"AWARENESS_RALLY",
	"ANNUAL_TOUR",
	"FLOOD_RELIEF",
	"WINTER_CLOTHES",
	"HUMANITARIAN"
];
var ActivitiesAndGalleryPage = ({ mode }) => {
	const { activities } = useNBDC();
	const [selectedCat, setSelectedCat] = import_react.useState("ALL");
	const [lightboxImg, setLightboxImg] = import_react.useState(null);
	const filtered = selectedCat === "ALL" ? activities : activities.filter((a) => a.category === selectedCat);
	const allImages = filtered.flatMap((act) => (act.images || []).map((url) => ({
		url,
		title: act.title,
		date: act.date,
		category: ACTIVITY_CATEGORY_LABELS[act.category]
	})));
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-2xl border border-slate-200 bg-white p-6 sm:p-8",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-700 shrink-0",
						children: mode === "activities" ? /* @__PURE__ */ import_jsx_runtime.jsx(CalendarDays, { className: "h-6 w-6" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Image, { className: "h-6 w-6" })
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
						className: "text-xl sm:text-2xl font-bold text-slate-900",
						children: mode === "activities" ? "সামাজিক ও মানবিক কার্যক্রম" : "ক্লাব ফটো গ্যালারি"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-sm text-slate-600",
						children: "বিনামূল্যে রক্তের গ্রুপ নির্ণয়, রক্তদান ক্যাম্পেইন, ত্রাণ ও মানবিক সেবার বিবরণ।"
					})] })]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mt-5 flex flex-wrap gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => setSelectedCat("ALL"),
						className: `rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${selectedCat === "ALL" ? "bg-red-700 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`,
						children: "সকল ক্যাটাগরি"
					}), CATEGORIES.map((cat) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => setSelectedCat(cat),
						className: `rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${selectedCat === cat ? "bg-red-700 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`,
						children: ACTIVITY_CATEGORY_LABELS[cat]
					}, cat))]
				})]
			}),
			mode === "activities" ? filtered.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-2xl border border-slate-200 bg-white p-10 text-center",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(CalendarDays, { className: "mx-auto h-10 w-10 text-slate-300" }),
					/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
						className: "mt-3 text-base font-bold text-slate-900",
						children: "কোনো কার্যক্রম এখনো যুক্ত করা হয়নি"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-1 text-sm text-slate-600",
						children: "অ্যাডমিন প্যানেল থেকে নতুন কার্যক্রম ও ছবি আপলোড করলে তা রিয়েল-টাইমে এখানে দেখা যাবে।"
					})
				]
			}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "space-y-5",
				children: filtered.map((act) => /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
					className: "rounded-2xl border border-slate-200 bg-white p-6 space-y-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "text-xs text-slate-500 flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: ACTIVITY_CATEGORY_LABELS[act.category] }),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									"aria-hidden": "true",
									children: "·"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "tabular-nums",
									children: act.date
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "text-xl font-bold text-slate-900",
							children: act.title
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm text-slate-700 leading-relaxed whitespace-pre-line",
							children: act.description
						}),
						act.images && act.images.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 pt-2",
							children: act.images.map((url, idx) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setLightboxImg(url),
								className: "overflow-hidden rounded-xl border border-slate-200 aspect-[4/3] cursor-pointer",
								children: /* @__PURE__ */ import_jsx_runtime.jsx("img", {
									src: url,
									alt: `${act.title} ${idx + 1}`,
									referrerPolicy: "no-referrer",
									className: "h-full w-full object-cover transition hover:scale-105"
								})
							}, idx))
						})
					]
				}, act.id))
			}) : allImages.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-2xl border border-slate-200 bg-white p-10 text-center",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(Image, { className: "mx-auto h-10 w-10 text-slate-300" }),
					/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
						className: "mt-3 text-base font-bold text-slate-900",
						children: "গ্যালারিতে কোনো ছবি নেই"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mt-1 text-sm text-slate-600",
						children: "অ্যাডমিন প্যানেল থেকে কার্যক্রম ও গ্যালারির ছবি যুক্ত করলে এখানে প্রদর্শিত হবে।"
					})
				]
			}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4",
				children: allImages.map((img, i) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => setLightboxImg(img.url),
					className: "group relative overflow-hidden rounded-2xl border border-slate-200 bg-white text-left cursor-pointer",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "aspect-[4/3] w-full overflow-hidden",
						children: /* @__PURE__ */ import_jsx_runtime.jsx("img", {
							src: img.url,
							alt: img.title,
							referrerPolicy: "no-referrer",
							className: "h-full w-full object-cover transition group-hover:scale-105"
						})
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "p-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs font-bold text-slate-900 truncate",
							children: img.title
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-[11px] text-slate-500 truncate mt-0.5",
							children: [
								img.category,
								" · ",
								img.date
							]
						})]
					})]
				}, i))
			}),
			lightboxImg && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4",
				onClick: () => setLightboxImg(null),
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: () => setLightboxImg(null),
					className: "absolute top-4 right-4 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 cursor-pointer",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-6 w-6" })
				}), /* @__PURE__ */ import_jsx_runtime.jsx("img", {
					src: lightboxImg,
					alt: "গ্যালারি ছবি",
					referrerPolicy: "no-referrer",
					className: "max-h-[88vh] max-w-full rounded-xl object-contain"
				})]
			})
		]
	});
};
export { ActivitiesAndGalleryPage };
