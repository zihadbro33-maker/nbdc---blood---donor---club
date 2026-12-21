import { n as __toESM } from "./rolldown-runtime-C78Zp_UF.js";
import { b as Phone, i as User, nt as require_react, r as Users } from "./icons-vendor-cMAB620P.js";
import { H as COMMITTEE_CATEGORY_LABELS, ct as normalizeCommitteeCategory, i as useNBDC, tt as formatTelHref } from "./index-oHASZZ9e.js";
import { t as require_jsx_runtime } from "./react-vendor-BaJ8LumJ.js";
// src/pages/CommitteePage.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var CATEGORIES = [
	"CURRENT",
	"PERMANENT",
	"ADVISORY",
	"FOUNDER"
];
var CommitteePage = () => {
	const { committee } = useNBDC();
	const [selectedCat, setSelectedCat] = import_react.useState("CURRENT");
	const filtered = committee.filter((m) => m.active !== false).filter((m) => normalizeCommitteeCategory(m.category) === selectedCat);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "rounded-2xl border border-slate-200 bg-white p-6 sm:p-8",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-700 shrink-0",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(Users, { className: "h-6 w-6" })
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
					className: "text-xl sm:text-2xl font-bold text-slate-900",
					children: "নেছারাবাদ ব্লাড ডোনার ক্লাব কমিটি"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-sm text-slate-600",
					children: "বর্তমান কমিটি, স্থায়ী কমিটি, উপদেষ্টা মন্ডলী ও প্রতিষ্ঠাতা।"
				})] })]
			}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "mt-5 flex flex-wrap gap-2",
				children: CATEGORIES.map((cat) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: () => setSelectedCat(cat),
					className: `rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${selectedCat === cat ? "bg-red-700 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`,
					children: COMMITTEE_CATEGORY_LABELS[cat]
				}, cat))
			})]
		}), filtered.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "rounded-2xl border border-slate-200 bg-white p-10 text-center",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx(Users, { className: "mx-auto h-10 w-10 text-slate-300" }),
				/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
					className: "mt-3 text-base font-bold text-slate-900",
					children: "কোনো কমিটির সদস্য তথ্য পাওয়া যায়নি"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-1 text-sm text-slate-600",
					children: "অ্যাডমিন ড্যাশবোর্ড থেকে কমিটির সদস্যদের তথ্য যুক্ত করলে তা স্বয়ংক্রিয়ভাবে এখানে প্রদর্শিত হবে।"
				})
			]
		}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
			children: filtered.map((member) => /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
				className: "rounded-2xl border border-slate-200 bg-white p-6 flex flex-col items-center text-center transition hover:border-red-200",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "relative h-48 w-48 sm:h-52 sm:w-52 rounded-full bg-gradient-to-tr from-red-800 via-red-600 to-rose-500 p-1.5 shadow-lg shadow-red-900/15 ring-4 ring-red-50 shrink-0",
					children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "h-full w-full rounded-full bg-white p-1",
						children: member.photoUrl ? /* @__PURE__ */ import_jsx_runtime.jsx("img", {
							src: member.photoUrl,
							alt: member.name,
							loading: "lazy",
							decoding: "async",
							referrerPolicy: "no-referrer",
							className: "h-full w-full rounded-full object-cover object-top"
						}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "flex h-full w-full items-center justify-center rounded-full bg-slate-100 text-slate-400",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(User, { className: "h-20 w-20" })
						})
					})
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mt-5 flex-1 flex flex-col items-center w-full",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs font-medium text-slate-500",
							children: COMMITTEE_CATEGORY_LABELS[normalizeCommitteeCategory(member.category)]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "mt-1 text-lg font-bold text-slate-900",
							children: member.name
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm font-semibold text-red-700",
							children: member.position
						}),
						(member.bloodGroup || member.contact) && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "mt-3 pt-3 border-t border-slate-100 w-full flex flex-wrap items-center justify-center gap-3 text-xs text-slate-600",
							children: [member.bloodGroup && /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["রক্তের গ্রুপ: ", member.bloodGroup] }), member.contact && /* @__PURE__ */ import_jsx_runtime.jsxs("a", {
								href: formatTelHref(member.contact),
								className: "inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline tabular-nums",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Phone, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: member.contact })]
							})]
						})
					]
				})]
			}, member.id))
		})]
	});
};
export { CommitteePage };
