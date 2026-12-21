import { n as __toESM } from "./rolldown-runtime-C78Zp_UF.js";
import { G as CircleCheck, c as TriangleAlert, f as ShieldAlert, m as Send, nt as require_react, z as Droplets } from "./icons-vendor-cMAB620P.js";
import { A as submitBloodRequest, at as isValidBdMobile, i as useNBDC, n as BLOOD_GROUPS, tt as generateRequestCode } from "./index-CjelwKed.js";
import { t as require_jsx_runtime } from "./react-vendor-BaJ8LumJ.js";
// src/pages/FindBloodPage.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var FindBloodPage = () => {
	const { user, setActiveSection } = useNBDC();
	const [patientProblem, setPatientProblem] = import_react.useState("");
	const [bloodGroup, setBloodGroup] = import_react.useState("");
	const [hemoglobin, setHemoglobin] = import_react.useState("");
	const [bloodAmount, setBloodAmount] = import_react.useState("");
	const [donationDate, setDonationDate] = import_react.useState("");
	const [donationTime, setDonationTime] = import_react.useState("");
	const [donationLocation, setDonationLocation] = import_react.useState("");
	const [contactNumber, setContactNumber] = import_react.useState("");
	const [submitting, setSubmitting] = import_react.useState(false);
	const [errorMsg, setErrorMsg] = import_react.useState("");
	const [submittedCode, setSubmittedCode] = import_react.useState(null);
	const handleSubmit = async (e) => {
		e.preventDefault();
		setErrorMsg("");
		if (!bloodGroup) {
			setErrorMsg("অনুগ্রহ করে প্রয়োজনীয় রক্তের গ্রুপ নির্বাচন করুন।");
			return;
		}
		if (!isValidBdMobile(contactNumber)) {
			setErrorMsg("সঠিক ১১ ডিজিটের যোগাযোগ নম্বর দিন (যেমন: 017XXXXXXXX)।");
			return;
		}
		setSubmitting(true);
		try {
			const requestCode = generateRequestCode();
			await submitBloodRequest({
				requestCode,
				patientProblem: patientProblem.trim(),
				bloodGroup,
				hemoglobin: hemoglobin.trim(),
				bloodAmount: bloodAmount.trim(),
				donationDate,
				donationTime: donationTime.trim(),
				donationLocation: donationLocation.trim(),
				contactNumber: contactNumber.trim(),
				requesterUid: user?.uid || "public"
			});
			setSubmittedCode(requestCode);
		} catch (err) {
			setErrorMsg(err instanceof Error ? `আবেদন জমা দিতে সমস্যা হয়েছে: ${err.message}` : "আবেদন জমা দেওয়া সম্ভব হয়নি।");
		} finally {
			setSubmitting(false);
		}
	};
	const handleOkConfirm = () => {
		setSubmittedCode(null);
		setPatientProblem("");
		setBloodGroup("");
		setHemoglobin("");
		setBloodAmount("");
		setDonationDate("");
		setDonationTime("");
		setDonationLocation("");
		setContactNumber("");
		setActiveSection("home");
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "mx-auto max-w-2xl space-y-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "rounded-2xl border border-slate-200 bg-white p-6 sm:p-8",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-700 shrink-0",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Droplets, { className: "h-6 w-6" })
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
						className: "text-xl sm:text-2xl font-bold text-slate-900",
						children: "রক্তের চাহিদা ফর্ম (রক্ত খুঁজুন)"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-sm text-slate-600",
						children: "রোগীর সঠিক তথ্য দিয়ে ফর্মটি পূরণ করুন — NBDC প্রতিনিধি দ্রুত যোগাযোগ করবেন।"
					})] })]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				role: "alert",
				className: "rounded-2xl border border-red-300 bg-red-50 p-4 sm:p-5 flex items-start gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(ShieldAlert, { className: "h-5 w-5 text-red-700 shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-sm font-semibold text-red-900 leading-relaxed",
					children: "রক্তদানের পূর্বে সকল ধরনের আর্থিক লেনদেন থেকে বিরত থাকুন। প্রকৃত রক্তদাতা কখনো টাকার বিনিময়ে রক্তদান করে না।"
				})]
			}),
			errorMsg && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 flex items-start gap-2.5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(TriangleAlert, { className: "h-5 w-5 shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: errorMsg })]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
				onSubmit: handleSubmit,
				className: "rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "sm:col-span-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-sm font-semibold text-slate-800 mb-1.5",
								children: "রোগীর সমস্যাঃ *"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "text",
								required: true,
								value: patientProblem,
								onChange: (e) => setPatientProblem(e.target.value),
								placeholder: "যেমন: অপারেশন, সিজারিয়ান ডেলিভারি, থ্যালাসেমিয়া ইত্যাদি",
								className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-sm font-semibold text-slate-800 mb-1.5",
							children: "রক্তের গ্রুপঃ *"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
							required: true,
							value: bloodGroup,
							onChange: (e) => setBloodGroup(e.target.value),
							className: "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("option", {
								value: "",
								children: "নির্বাচন করুন"
							}), BLOOD_GROUPS.map((bg) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
								value: bg,
								children: bg
							}, bg))]
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-sm font-semibold text-slate-800 mb-1.5",
							children: "হিমোগ্লোবিনঃ"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "text",
							value: hemoglobin,
							onChange: (e) => setHemoglobin(e.target.value),
							placeholder: "যেমন: ৭.৫ g/dL (যদি জানা থাকে)",
							className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-sm font-semibold text-slate-800 mb-1.5",
							children: "রক্তের পরিমাণঃ *"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "text",
							required: true,
							value: bloodAmount,
							onChange: (e) => setBloodAmount(e.target.value),
							placeholder: "যেমন: ১ ব্যাগ / ২ ব্যাগ",
							className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-sm font-semibold text-slate-800 mb-1.5",
							children: "রক্তদানের তারিখঃ *"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "date",
							required: true,
							value: donationDate,
							onChange: (e) => setDonationDate(e.target.value),
							className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-sm font-semibold text-slate-800 mb-1.5",
							children: "রক্তদানের সময়ঃ *"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "text",
							required: true,
							value: donationTime,
							onChange: (e) => setDonationTime(e.target.value),
							placeholder: "যেমন: সকাল ১০টা / জরুরি আজই",
							className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
							className: "block text-sm font-semibold text-slate-800 mb-1.5",
							children: "যোগাযোগ নম্বরঃ *"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "tel",
							required: true,
							value: contactNumber,
							onChange: (e) => setContactNumber(e.target.value),
							placeholder: "01XXXXXXXXX",
							className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm tabular-nums focus:border-red-600 focus:outline-none"
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "sm:col-span-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-sm font-semibold text-slate-800 mb-1.5",
								children: "রক্তদানের স্থানঃ *"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "text",
								required: true,
								value: donationLocation,
								onChange: (e) => setDonationLocation(e.target.value),
								placeholder: "হাসপাতাল / ক্লিনিকের নাম ও পূর্ণ ঠিকানা",
								className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
							})]
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "submit",
					disabled: submitting,
					className: "w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-red-700 py-3 text-sm font-bold text-white transition hover:bg-red-800 disabled:opacity-60 cursor-pointer",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Send, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: submitting ? "আবেদন পাঠানো হচ্ছে..." : "রক্তের আবেদন জমা দিন" })]
				})]
			}),
			submittedCode && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 text-center shadow-xl",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "h-8 w-8" })
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "mt-3 text-xs font-mono font-semibold text-slate-500",
							children: ["আবেদন আইডি: ", submittedCode]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "mt-2 text-lg font-bold text-slate-900",
							children: "আবেদন সফলভাবে ফরোয়ার্ড হয়েছে"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "mt-3 text-sm text-slate-700 leading-relaxed",
							children: "ডোনারদের ব্যক্তিগত নিরাপত্তার স্বার্থে ডোনার লিস্টটি হাইড করা। আপনার রক্তের চাহিদার ফর্মটি নেছারাবাদ ব্লাড ডোনার ক্লাবের প্রতিনিধির কাছে ফরোয়ার্ড করা হয়েছে। দয়া করে অপেক্ষা করুন। ধন্যবাদ।"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: handleOkConfirm,
							className: "mt-6 w-full min-h-[44px] rounded-xl bg-red-700 py-2.5 text-sm font-bold text-white hover:bg-red-800 cursor-pointer",
							children: "OK"
						})
					]
				})
			})
		]
	});
};
export { FindBloodPage };
