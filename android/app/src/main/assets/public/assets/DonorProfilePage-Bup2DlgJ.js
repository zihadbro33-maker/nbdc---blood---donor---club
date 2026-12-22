import { n as __toESM } from "./rolldown-runtime-C78Zp_UF.js";
import { B as Download, D as LogOut, G as CircleCheck, H as Clock, P as HeartPulse, S as PenLine, _ as QrCode, f as ShieldAlert, nt as require_react, o as UserCheck, t as X, v as Printer } from "./icons-vendor-cMAB620P.js";
import { n as require_browser, t as saveCanvasAsPng } from "./saveImage-O0ojvRjk.js";
import { C as getMyDonationUpdateRequests, P as updateOwnDonorBasicProfile, Z as NBDC_LOGO_PATH, at as getPublicAppBaseUrl, i as useNBDC, j as submitDonationUpdateRequest, ot as getThreeMonthEligibility, rt as getLocalTodayDateKey, t as AuthPage, tt as formatTelHref } from "./index-ETATr7gZ.js";
import { t as require_jsx_runtime } from "./react-vendor-BaJ8LumJ.js";
// src/pages/DonorProfilePage.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_browser = /* @__PURE__ */ __toESM(require_browser(), 1);
var import_jsx_runtime = require_jsx_runtime();
var DonorProfilePage = () => {
	const { user, donorProfile, donorLoading, refreshDonorProfile, logout, showToast } = useNBDC();
	const [qrDataUrl, setQrDataUrl] = import_react.useState("");
	const [updateRequests, setUpdateRequests] = import_react.useState([]);
	const [donationDate, setDonationDate] = import_react.useState("");
	const [location, setLocation] = import_react.useState("");
	const [notes, setNotes] = import_react.useState("");
	const [submittingUpdate, setSubmittingUpdate] = import_react.useState(false);
	const [editingProfile, setEditingProfile] = import_react.useState(false);
	const [editName, setEditName] = import_react.useState("");
	const [editAddress, setEditAddress] = import_react.useState("");
	const [savingProfile, setSavingProfile] = import_react.useState(false);
	const [downloadingCard, setDownloadingCard] = import_react.useState(false);
	const [cardPreviewUrl, setCardPreviewUrl] = import_react.useState("");
	import_react.useEffect(() => {
		if (!donorProfile) return;
		const verifyUrl = `${getPublicAppBaseUrl()}/?verify=${encodeURIComponent(donorProfile.donorCode)}`;
		import_browser.toDataURL(verifyUrl, {
			width: 220,
			margin: 1,
			color: {
				dark: "#0f172a",
				light: "#ffffff"
			}
		}).then(setQrDataUrl).catch(() => setQrDataUrl(""));
	}, [donorProfile]);
	import_react.useEffect(() => {
		if (!user?.uid) return;
		getMyDonationUpdateRequests(user.uid).then(setUpdateRequests).catch(() => setUpdateRequests([]));
	}, [user?.uid]);
	if (!user || !donorProfile) {
		if (donorLoading) return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600",
			children: "রক্তদাতার প্রোফাইল লোড হচ্ছে..."
		});
		return /* @__PURE__ */ import_jsx_runtime.jsx(AuthPage, {});
	}
	const eligibility = getThreeMonthEligibility(donorProfile.lastDonationDate);
	const handleSubmitHistoryUpdate = async (e) => {
		e.preventDefault();
		if (!donationDate || !location.trim()) return;
		setSubmittingUpdate(true);
		try {
			await submitDonationUpdateRequest({
				donorId: donorProfile.id,
				uid: user.uid,
				donorName: donorProfile.fullName,
				bloodGroup: donorProfile.bloodGroup,
				donationDate,
				location: location.trim(),
				notes: notes.trim()
			});
			const latest = await getMyDonationUpdateRequests(user.uid);
			setUpdateRequests(latest);
			setDonationDate("");
			setLocation("");
			setNotes("");
			showToast("অনুরোধ পাঠানো হয়েছে", "রক্তদানের তথ্য যাচাই ও অনুমোদনের জন্য অ্যাডমিনের কাছে পাঠানো হয়েছে।");
		} catch {
			showToast("ত্রুটি", "অনুরোধ জমা দেওয়া যায়নি।");
		} finally {
			setSubmittingUpdate(false);
		}
	};
	const handleDownloadIdCardPng = async () => {
		if (donorProfile.status !== "APPROVED") return;
		setDownloadingCard(true);
		try {
			const canvas = document.createElement("canvas");
			canvas.width = 1e3;
			canvas.height = 600;
			const ctx = canvas.getContext("2d");
			if (!ctx) return;
			const roundRect = (x, y, w, h, r) => {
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
			ctx.save();
			roundRect(8, 8, 984, 584, 34);
			ctx.fillStyle = "#fffdfd";
			ctx.fill();
			ctx.clip();
			const bodyGrad = ctx.createLinearGradient(0, 140, 1e3, 600);
			bodyGrad.addColorStop(0, "#ffffff");
			bodyGrad.addColorStop(1, "#fff5f5");
			ctx.fillStyle = bodyGrad;
			ctx.fillRect(0, 140, 1e3, 420);
			ctx.save();
			ctx.translate(545, 360);
			ctx.scale(2.1, 2.1);
			ctx.beginPath();
			ctx.moveTo(0, -60);
			ctx.bezierCurveTo(45, -5, 52, 26, 0, 60);
			ctx.bezierCurveTo(-52, 26, -45, -5, 0, -60);
			ctx.closePath();
			ctx.fillStyle = "rgba(185, 28, 28, 0.045)";
			ctx.fill();
			ctx.restore();
			const hdrGrad = ctx.createLinearGradient(0, 0, 1e3, 150);
			hdrGrad.addColorStop(0, "#7f1d1d");
			hdrGrad.addColorStop(.55, "#b91c1c");
			hdrGrad.addColorStop(1, "#dc2626");
			ctx.fillStyle = hdrGrad;
			ctx.fillRect(0, 0, 1e3, 146);
			ctx.save();
			ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
			ctx.beginPath();
			ctx.moveTo(690, 0);
			ctx.lineTo(840, 0);
			ctx.lineTo(750, 146);
			ctx.lineTo(600, 146);
			ctx.closePath();
			ctx.fill();
			ctx.beginPath();
			ctx.moveTo(860, 0);
			ctx.lineTo(940, 0);
			ctx.lineTo(850, 146);
			ctx.lineTo(770, 146);
			ctx.closePath();
			ctx.fill();
			ctx.restore();
			const goldGrad = ctx.createLinearGradient(0, 146, 1e3, 146);
			goldGrad.addColorStop(0, "#d97706");
			goldGrad.addColorStop(.5, "#fbbf24");
			goldGrad.addColorStop(1, "#d97706");
			ctx.fillStyle = goldGrad;
			ctx.fillRect(0, 146, 1e3, 7);
			const loadImg = (src) => new Promise((resolve, reject) => {
				const img = new Image();
				img.crossOrigin = "anonymous";
				img.onload = () => resolve(img);
				img.onerror = reject;
				img.src = src;
			});
			ctx.beginPath();
			ctx.arc(84, 73, 49, 0, Math.PI * 2);
			ctx.fillStyle = "#fbbf24";
			ctx.fill();
			ctx.beginPath();
			ctx.arc(84, 73, 45, 0, Math.PI * 2);
			ctx.fillStyle = "#ffffff";
			ctx.fill();
			try {
				const logoImg = await loadImg(NBDC_LOGO_PATH);
				ctx.save();
				ctx.beginPath();
				ctx.arc(84, 73, 41, 0, Math.PI * 2);
				ctx.closePath();
				ctx.clip();
				ctx.drawImage(logoImg, 43, 32, 82, 82);
				ctx.restore();
			} catch {}
			ctx.fillStyle = "#ffffff";
			ctx.font = "bold 29px sans-serif";
			ctx.fillText("NESARABAD BLOOD DONOR CLUB", 152, 66);
			ctx.fillStyle = "#fef3c7";
			ctx.font = "bold 17px sans-serif";
			ctx.fillText("OFFICIAL VERIFIED DONOR IDENTITY CARD", 152, 96);
			ctx.fillStyle = "#fecaca";
			ctx.font = "15px sans-serif";
			ctx.fillText("নেছারাবাদ ব্লাড ডোনার ক্লাব (NBDC)", 152, 122);
			roundRect(822, 48, 134, 48, 24);
			ctx.fillStyle = "rgba(255,255,255,0.16)";
			ctx.fill();
			ctx.lineWidth = 1.5;
			ctx.strokeStyle = "rgba(254,243,199,0.7)";
			ctx.stroke();
			ctx.fillStyle = "#fef3c7";
			ctx.font = "bold 17px sans-serif";
			ctx.textAlign = "center";
			ctx.fillText("EST. 2017", 889, 78);
			ctx.textAlign = "left";
			roundRect(46, 182, 232, 34, 17);
			ctx.fillStyle = "#ecfdf5";
			ctx.fill();
			ctx.lineWidth = 1.5;
			ctx.strokeStyle = "#6ee7b7";
			ctx.stroke();
			ctx.fillStyle = "#047857";
			ctx.font = "bold 15px sans-serif";
			ctx.fillText("✓  VERIFIED DONOR", 66, 204);
			roundRect(46, 424, 166, 86, 20);
			const bgGrad = ctx.createLinearGradient(46, 424, 212, 510);
			bgGrad.addColorStop(0, "#991b1b");
			bgGrad.addColorStop(1, "#dc2626");
			ctx.fillStyle = bgGrad;
			ctx.fill();
			ctx.fillStyle = "#fecaca";
			ctx.font = "bold 13px sans-serif";
			ctx.textAlign = "center";
			ctx.fillText("BLOOD GROUP", 129, 450);
			ctx.fillStyle = "#ffffff";
			ctx.font = "bold 42px sans-serif";
			ctx.fillText(donorProfile.bloodGroup, 129, 495);
			roundRect(228, 424, 180, 86, 20);
			ctx.fillStyle = "#f8fafc";
			ctx.fill();
			ctx.lineWidth = 2;
			ctx.strokeStyle = "#cbd5e1";
			ctx.stroke();
			ctx.fillStyle = "#64748b";
			ctx.font = "bold 13px sans-serif";
			ctx.fillText("TOTAL DONATIONS", 318, 450);
			ctx.fillStyle = "#0f172a";
			ctx.font = "bold 38px sans-serif";
			ctx.fillText(`${donorProfile.previousDonationsCount}`, 318, 494);
			ctx.textAlign = "left";
			ctx.fillStyle = "#0f172a";
			ctx.font = "bold 38px sans-serif";
			ctx.fillText(donorProfile.fullName, 46, 266, 590);
			ctx.fillStyle = "#e2e8f0";
			ctx.fillRect(46, 282, 580, 2);
			[
				["DONOR ID", donorProfile.donorCode],
				["MOBILE", donorProfile.mobile],
				["ADDRESS", donorProfile.address.slice(0, 44)]
			].forEach(([label, val], idx) => {
				const y = 316 + idx * 34;
				ctx.fillStyle = "#b91c1c";
				ctx.font = "bold 14px sans-serif";
				ctx.fillText(label, 46, y);
				ctx.fillStyle = "#1e293b";
				ctx.font = idx === 0 ? "bold 20px monospace" : "600 19px sans-serif";
				ctx.fillText(val, 152, y, 475);
			});
			roundRect(682, 186, 264, 322, 24);
			ctx.fillStyle = "#ffffff";
			ctx.fill();
			ctx.lineWidth = 2;
			ctx.strokeStyle = "#fecaca";
			ctx.stroke();
			const bx = 702;
			const by = 206;
			const bl = 22;
			ctx.strokeStyle = "#b91c1c";
			ctx.lineWidth = 4;
			const drawCorner = (x, y, dx, dy) => {
				ctx.beginPath();
				ctx.moveTo(x, y + dy * bl);
				ctx.lineTo(x, y);
				ctx.lineTo(x + dx * bl, y);
				ctx.stroke();
			};
			drawCorner(bx, by, 1, 1);
			drawCorner(926, by, -1, 1);
			drawCorner(bx, 430, 1, -1);
			drawCorner(926, 430, -1, -1);
			if (qrDataUrl) try {
				const qrImg = await loadImg(qrDataUrl);
				ctx.drawImage(qrImg, 712, 216, 204, 204);
			} catch {}
			ctx.textAlign = "center";
			ctx.fillStyle = "#334155";
			ctx.font = "bold 15px sans-serif";
			ctx.fillText("SCAN TO VERIFY ID", 814, 462);
			ctx.fillStyle = "#94a3b8";
			ctx.font = "13px sans-serif";
			ctx.fillText("আইডি যাচাইয়ে স্ক্যান করুন", 814, 486);
			ctx.fillStyle = "#7f1d1d";
			ctx.fillRect(0, 536, 1e3, 64);
			ctx.fillStyle = "#fef3c7";
			ctx.textAlign = "left";
			ctx.font = "bold 18px sans-serif";
			ctx.fillText("স্বেচ্ছায় করি রক্তদান, গাই মানবতার জয়গান", 46, 572);
			ctx.textAlign = "right";
			ctx.fillStyle = "#fecaca";
			ctx.font = "600 14px monospace";
			ctx.fillText("OFFICIAL DIGITAL PASS · NBDC", 954, 572);
			ctx.textAlign = "left";
			ctx.restore();
			roundRect(8, 8, 984, 584, 34);
			ctx.strokeStyle = "#dc2626";
			ctx.lineWidth = 4;
			ctx.stroke();
			const result = await saveCanvasAsPng(canvas, `${donorProfile.donorCode}_ID_Card.png`);
			if (result.ok) {
				if (result.method === "gallery") showToast("ডাউনলোড সম্পন্ন!", `ডিজিটাল আইডি কার্ড গ্যালারিতে সেভ হয়েছে (${result.savedPath || "Pictures/NBDC"})।`);
				else if (result.method === "preview") {
					setCardPreviewUrl(result.dataUrl);
					showToast("কার্ড তৈরি হয়েছে", "ছবির ওপর চেপে ধরে (Long Press) গ্যালারিতে সেভ করুন।");
				} else if (result.method === "download") showToast("ডাউনলোড শুরু হয়েছে", "ডিজিটাল আইডি কার্ড PNG হিসেবে সেভ হচ্ছে।");
				else if (result.method === "share") showToast("সম্পন্ন", "কার্ডটি সেভ বা শেয়ার করার জন্য প্রস্তুত।");
			} else showToast("ত্রুটি", result.error || "আইডি কার্ড ডাউনলোড করা যায়নি।");
		} catch (err) {
			showToast("ত্রুটি", err instanceof Error ? err.message : "আইডি কার্ড তৈরি করা যায়নি।");
		} finally {
			setDownloadingCard(false);
		}
	};
	const statusMeta = {
		PENDING: {
			label: "অনুমোদনের অপেক্ষায় (PENDING)",
			color: "text-amber-800 bg-amber-50 border-amber-200"
		},
		APPROVED: {
			label: "যাচাইকৃত ও অনুমোদিত (APPROVED)",
			color: "text-emerald-800 bg-emerald-50 border-emerald-200"
		},
		REJECTED: {
			label: "প্রত্যাখ্যাত (REJECTED)",
			color: "text-red-800 bg-red-50 border-red-200"
		},
		SUSPENDED: {
			label: "সাময়িক স্থগিত (SUSPENDED)",
			color: "text-slate-800 bg-slate-100 border-slate-300"
		}
	}[donorProfile.status];
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-8",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "rounded-2xl border border-slate-200 bg-white p-6 sm:p-8",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-4",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "flex h-16 w-16 items-center justify-center rounded-2xl bg-red-700 text-2xl font-bold text-white shrink-0",
								children: donorProfile.bloodGroup
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
								className: "text-xl sm:text-2xl font-bold text-slate-900",
								children: donorProfile.fullName
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-600 tabular-nums",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["আইডি: ", donorProfile.donorCode] }),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										"aria-hidden": "true",
										children: "·"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("a", {
										href: formatTelHref(donorProfile.mobile),
										className: "font-semibold text-emerald-700 hover:underline",
										children: donorProfile.mobile
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										"aria-hidden": "true",
										children: "·"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
										"মোট রক্তদান: ",
										donorProfile.previousDonationsCount,
										" বার"
									] })
								]
							})] })]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => {
									setEditName(donorProfile.fullName);
									setEditAddress(donorProfile.address);
									setEditingProfile(!editingProfile);
								},
								className: "inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(PenLine, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "তথ্য এডিট" })]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: logout,
								className: "inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(LogOut, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "লগআউট" })]
							})]
						})]
					}),
					editingProfile && /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
						onSubmit: async (e) => {
							e.preventDefault();
							if (!editName.trim() || !editAddress.trim()) return;
							setSavingProfile(true);
							try {
								await updateOwnDonorBasicProfile(user.uid, editName, editAddress);
								await refreshDonorProfile();
								setEditingProfile(false);
								showToast("আপডেট হয়েছে", "আপনার নাম ও ঠিকানা সংরক্ষিত হয়েছে।");
							} catch {
								showToast("ত্রুটি", "তথ্য সংরক্ষণ করা যায়নি।");
							} finally {
								setSavingProfile(false);
							}
						},
						className: "mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 grid grid-cols-1 sm:grid-cols-2 gap-3",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "পূর্ণ নাম"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "text",
								required: true,
								value: editName,
								onChange: (e) => setEditName(e.target.value),
								className: "w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "বর্তমান ঠিকানা"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "text",
								required: true,
								value: editAddress,
								onChange: (e) => setEditAddress(e.target.value),
								className: "w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "sm:col-span-2 flex justify-end gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => setEditingProfile(false),
									className: "rounded-xl border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer",
									children: "বাতিল"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "submit",
									disabled: savingProfile,
									className: "rounded-xl bg-red-700 px-4 py-1.5 text-xs font-semibold text-white hover:bg-red-800 cursor-pointer",
									children: savingProfile ? "সংরক্ষণ হচ্ছে..." : "সেভ করুন"
								})]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: `mt-5 rounded-xl border p-4 text-sm font-semibold ${statusMeta.color}`,
						children: ["অ্যাকাউন্ট অবস্থা: ", statusMeta.label]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-xl border border-slate-200 p-4",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-slate-500",
									children: "ঠিকানা"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "mt-1 font-semibold text-slate-900",
									children: donorProfile.address
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-xl border border-slate-200 p-4",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-slate-500",
									children: "সর্বশেষ রক্তদানের তারিখ"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "mt-1 font-semibold text-slate-900 tabular-nums",
									children: donorProfile.lastDonationDate || "উল্লেখ করা হয়নি"
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-xl border border-slate-200 p-4",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-slate-500",
									children: "৩ মাসের প্রশাসনিক ট্র্যাকিং"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "mt-1 font-semibold text-slate-900",
									children: eligibility.labelBn
								})]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "rounded-2xl border border-slate-200 bg-white p-6 sm:p-8",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
						className: "text-lg font-bold text-slate-900 flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(QrCode, { className: "h-5 w-5 text-red-700" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "ডিজিটাল রক্তদাতা পরিচয়পত্র (Digital ID Card)" })]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-sm text-slate-600",
						children: "অনুমোদিত রক্তদাতাদের জন্য কিউআর কোডযুক্ত অফিশিয়াল ডিজিটাল আইডি কার্ড।"
					})] }), donorProfile.status === "APPROVED" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap items-center gap-2 no-print",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							disabled: downloadingCard,
							onClick: handleDownloadIdCardPng,
							className: "inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-red-700 px-4 py-2 text-xs font-semibold text-white hover:bg-red-800 disabled:opacity-60 cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Download, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: downloadingCard ? "তৈরি হচ্ছে..." : "ছবি (PNG) ডাউনলোড" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: () => window.print(),
							className: "inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Printer, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "PDF প্রিন্ট / সেভ" })]
						})]
					})]
				}), donorProfile.status !== "APPROVED" ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "rounded-xl border border-amber-200 bg-amber-50 p-5 flex items-start gap-3 text-sm text-amber-950",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Clock, { className: "h-5 w-5 text-amber-700 shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "আপনার নিবন্ধনটি অ্যাডমিন অনুমোদনের পরই ডিজিটাল রক্তদাতা আইডি কার্ড এবং কিউআর যাচাইকরণ সক্রিয় হবে।" })]
				}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "print-only-card mx-auto max-w-2xl overflow-hidden rounded-3xl border-2 border-red-600/80 bg-gradient-to-br from-white via-white to-red-50/70 shadow-xl shadow-red-900/10",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "relative bg-gradient-to-r from-red-900 via-red-700 to-red-600 px-5 sm:px-6 py-4 text-white overflow-hidden",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									"aria-hidden": "true",
									className: "pointer-events-none absolute right-14 -top-6 h-32 w-16 rotate-24 bg-white/10"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									"aria-hidden": "true",
									className: "pointer-events-none absolute right-2 -top-6 h-32 w-8 rotate-24 bg-white/10"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "relative flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-3.5 min-w-0",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "h-14 w-14 rounded-full bg-amber-400 p-0.5 shrink-0 shadow-md",
											children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
												className: "h-full w-full rounded-full bg-white p-0.5",
												children: /* @__PURE__ */ import_jsx_runtime.jsx("img", {
													src: NBDC_LOGO_PATH,
													alt: "NBDC Logo",
													className: "h-full w-full rounded-full object-cover"
												})
											})
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "min-w-0",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsx("p", {
													className: "text-[11px] font-bold tracking-wider text-amber-200 truncate",
													children: "OFFICIAL VERIFIED DONOR ID"
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
													className: "text-base sm:text-lg font-extrabold leading-tight truncate",
													children: "নেছারাবাদ ব্লাড ডোনার ক্লাব"
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("p", {
													className: "text-[11px] text-red-100 truncate",
													children: "NESARABAD BLOOD DONOR CLUB (NBDC)"
												})
											]
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "hidden sm:inline-flex rounded-full border border-amber-200/70 bg-white/15 px-3 py-1 text-[11px] font-bold text-amber-100 shrink-0",
										children: "EST. 2017"
									})]
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "h-1.5 bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600" }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-3 min-w-0 flex-1",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: "inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-800",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(UserCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "VERIFIED DONOR" })]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
										className: "text-2xl font-extrabold text-slate-900 leading-tight break-words",
										children: donorProfile.fullName
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "space-y-1.5 text-sm border-t border-slate-200/80 pt-2.5",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "text-[11px] font-bold text-red-700 w-16 shrink-0",
													children: "আইডি"
												}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "font-mono font-bold text-slate-900",
													children: donorProfile.donorCode
												})]
											}),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "text-[11px] font-bold text-red-700 w-16 shrink-0",
													children: "মোবাইল"
												}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "font-semibold text-slate-800 tabular-nums",
													children: donorProfile.mobile
												})]
											}),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "flex items-start gap-2",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "text-[11px] font-bold text-red-700 w-16 shrink-0 mt-0.5",
													children: "ঠিকানা"
												}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "text-slate-700 break-words",
													children: donorProfile.address
												})]
											})
										]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "pt-1 flex flex-wrap items-center gap-3",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "rounded-2xl bg-gradient-to-br from-red-800 to-red-600 px-5 py-2.5 text-center text-white shadow-md shadow-red-900/15",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "text-[10px] font-bold tracking-wider text-red-100",
												children: "রক্তের গ্রুপ"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "text-2xl font-extrabold leading-none mt-1",
												children: donorProfile.bloodGroup
											})]
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "rounded-2xl border border-slate-200 bg-white px-5 py-2.5 text-center shadow-xs",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "text-[10px] font-bold tracking-wider text-slate-500",
												children: "মোট রক্তদান"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "text-2xl font-extrabold text-slate-900 tabular-nums leading-none mt-1",
												children: donorProfile.previousDonationsCount
											})]
										})]
									})
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-col items-center shrink-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "relative rounded-2xl border-2 border-red-200 bg-white p-3 shadow-sm",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "pointer-events-none absolute top-1.5 left-1.5 h-3.5 w-3.5 border-t-2 border-l-2 border-red-700 rounded-tl-md" }),
										/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "pointer-events-none absolute top-1.5 right-1.5 h-3.5 w-3.5 border-t-2 border-r-2 border-red-700 rounded-tr-md" }),
										/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "pointer-events-none absolute bottom-1.5 left-1.5 h-3.5 w-3.5 border-b-2 border-l-2 border-red-700 rounded-bl-md" }),
										/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: "pointer-events-none absolute bottom-1.5 right-1.5 h-3.5 w-3.5 border-b-2 border-r-2 border-red-700 rounded-br-md" }),
										qrDataUrl && /* @__PURE__ */ import_jsx_runtime.jsx("img", {
											src: qrDataUrl,
											alt: "Donor QR Verification",
											className: "h-32 w-32 object-contain"
										})
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "mt-2 text-[11px] font-bold text-slate-600",
									children: "আইডি যাচাইয়ে স্ক্যান করুন"
								})]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "bg-red-900 px-5 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "font-semibold text-amber-200",
								children: "স্বেচ্ছায় করি রক্তদান, গাই মানবতার জয়গান"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "font-mono text-[11px] text-red-200",
								children: "OFFICIAL DIGITAL PASS · NBDC"
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(HeartPulse, { className: "h-6 w-6 text-red-700 shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "text-lg font-bold text-slate-900",
							children: "রক্তদানের তথ্য আপডেটের অনুরোধ"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm text-slate-600",
							children: "নতুন রক্তদান করলে তারিখ ও স্থান জমা দিন। অ্যাডমিন যাচাইয়ের পর আপনার প্রোফাইল ও রক্তদানের সংখ্যা আপডেট হবে।"
						})] })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
						onSubmit: handleSubmitHistoryUpdate,
						className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "রক্তদানের তারিখ *"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "date",
								required: true,
								max: getLocalTodayDateKey(),
								value: donationDate,
								onChange: (e) => setDonationDate(e.target.value),
								className: "w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "হাসপাতাল / স্থান *"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "text",
								required: true,
								value: location,
								onChange: (e) => setLocation(e.target.value),
								placeholder: "হাসপাতাল বা ক্যাম্পেইনের নাম",
								className: "w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "মন্তব্য (ঐচ্ছিক)"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "text",
								value: notes,
								onChange: (e) => setNotes(e.target.value),
								placeholder: "সংক্ষিপ্ত তথ্য",
								className: "w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "sm:col-span-3",
								children: /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "submit",
									disabled: submittingUpdate,
									className: "inline-flex min-h-[42px] items-center justify-center rounded-xl bg-emerald-700 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-800 cursor-pointer",
									children: submittingUpdate ? "পাঠানো হচ্ছে..." : "রক্তদানের তথ্য আপডেট অনুরোধ পাঠান"
								})
							})
						]
					}),
					updateRequests.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "pt-4 border-t border-slate-100 space-y-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "text-sm font-bold text-slate-800",
							children: "আপনার পূর্ববর্তী অনুরোধসমূহ"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "divide-y divide-slate-100",
							children: updateRequests.map((req) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "py-2.5 flex flex-wrap items-center justify-between gap-2 text-sm",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-semibold text-slate-900 tabular-nums",
										children: req.donationDate
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "mx-2 text-slate-400",
										children: "·"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-slate-600",
										children: req.location
									})
								] }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "text-xs font-semibold text-slate-700 flex items-center gap-1",
									children: [req.status === "APPROVED" ? /* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "h-4 w-4 text-emerald-700" }) : req.status === "REJECTED" ? /* @__PURE__ */ import_jsx_runtime.jsx(ShieldAlert, { className: "h-4 w-4 text-red-700" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Clock, { className: "h-4 w-4 text-amber-600" }), req.status]
								})]
							}, req.id))
						})]
					})
				]
			}),
			cardPreviewUrl && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "w-full max-w-2xl rounded-2xl bg-white p-4 sm:p-5 space-y-3 shadow-2xl",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
								className: "text-sm sm:text-base font-bold text-slate-900",
								children: "ডিজিটাল আইডি কার্ড প্রিভিউ"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setCardPreviewUrl(""),
								className: "rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 cursor-pointer",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-5 w-5" })
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("img", {
							src: cardPreviewUrl,
							alt: "NBDC Digital Donor ID Card",
							className: "w-full rounded-xl border border-slate-200"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-xs text-slate-600 text-center leading-relaxed",
							children: [
								"সরাসরি ১ ক্লিকে গ্যালারিতে সেভ করতে অ্যাপের নতুন ",
								/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "v1.4 APK" }),
								" ইনস্টল করুন (পুরোনো ভার্সনে চেপে ধরে সেভ কাজ করে না)। অথবা স্ক্রিনশট নিয়েও সংরক্ষণ করতে পারেন।"
							]
						})
					]
				})
			})
		]
	});
};
export { DonorProfilePage };
