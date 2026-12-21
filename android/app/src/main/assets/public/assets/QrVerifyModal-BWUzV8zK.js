import { n as __toESM } from "./rolldown-runtime-C78Zp_UF.js";
import { G as CircleCheck, _ as QrCode, f as ShieldAlert, nt as require_react, t as X } from "./icons-vendor-cMAB620P.js";
import { L as verifyDonorIdCard, Z as NBDC_LOGO_PATH } from "./index-oHASZZ9e.js";
import { t as require_jsx_runtime } from "./react-vendor-BaJ8LumJ.js";
// src/components/QrVerifyModal.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var QrVerifyModal = ({ donorCode, onClose }) => {
	const [loading, setLoading] = import_react.useState(true);
	const [card, setCard] = import_react.useState(null);
	import_react.useEffect(() => {
		setLoading(true);
		verifyDonorIdCard(donorCode).then(setCard).catch(() => setCard(null)).finally(() => setLoading(false));
	}, [donorCode]);
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-xl relative",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: onClose,
					className: "absolute top-3 right-3 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-5 w-5" })
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("img", {
					src: NBDC_LOGO_PATH,
					alt: "NBDC",
					className: "mx-auto h-14 w-14 rounded-full border border-slate-200 object-cover"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
					className: "mt-3 text-lg font-bold text-slate-900 flex items-center justify-center gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(QrCode, { className: "h-5 w-5 text-red-700" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "ডিজিটাল ডোনার আইডি যাচাই" })]
				}),
				loading ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-4 text-sm text-slate-600",
					children: "তথ্য যাচাই করা হচ্ছে..."
				}) : card && card.status === "APPROVED" ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mt-4 space-y-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "mx-auto h-8 w-8 text-emerald-700" }),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm font-bold text-emerald-900",
							children: "যাচাইকৃত NBDC রক্তদাতা"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-base font-bold text-slate-900",
							children: card.fullName
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-xs font-mono text-slate-700",
							children: ["ID: ", card.donorCode]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-sm font-bold text-red-700",
							children: [
								"রক্তের গ্রুপ: ",
								card.bloodGroup,
								" · মোট দান: ",
								card.totalDonations
							]
						})
					]
				}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mt-4 space-y-2 rounded-xl border border-red-200 bg-red-50 p-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(ShieldAlert, { className: "mx-auto h-8 w-8 text-red-700" }), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "text-sm font-bold text-red-900",
						children: [
							"এই ডোনার আইডি (",
							donorCode,
							") সক্রিয় বা অনুমোদিত পাওয়া যায়নি"
						]
					})]
				})
			]
		})
	});
};
export { QrVerifyModal };
