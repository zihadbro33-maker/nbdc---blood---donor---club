import { n as __toESM } from "./rolldown-runtime-C78Zp_UF.js";
import { $ as Bell, D as LogOut, G as CircleCheck, K as CircleArrowUp, N as History, Q as BookOpen, R as ExternalLink, S as PenLine, T as Megaphone, U as ClipboardCopy, X as ChartColumn, Y as Check, Z as CalendarDays, a as UserPlus, b as Phone, d as ShieldCheck, et as BellRing, h as Search, j as Image, k as KeyRound, l as Trash2, nt as require_react, p as Share2, q as CircleAlert, r as Users, s as Upload, t as X, tt as Activity, u as Smartphone, x as PhoneCall, y as Plus } from "./icons-vendor-cMAB620P.js";
import { A as GoogleAuthProvider, B as signInWithPopup, F as reauthenticateWithCredential, H as updatePassword, I as sendEmailVerification, L as sendPasswordResetEmail, R as signInWithEmailAndPassword, k as EmailAuthProvider } from "./firebase-vendor-dm6sVqQ0.js";
import { $ as collectClientDeviceInfoAsync, B as ACTIVITY_CATEGORY_LABELS, D as removeAdminDevice, E as recordAdminDeviceLogin, F as uploadImageToStorage, H as COMMITTEE_CATEGORY_LABELS, I as upsertOwnerAdminOnLogin, J as FAQ_TOPIC_LABELS, M as triggerBroadcastPushNotification, N as updateAdminDisplayName, O as renameAdminDevice, R as writeAdminLog, S as fetchVisitorStats, T as notifyBloodRequestApproved, U as DEFAULT_APK_DOWNLOAD_URL, V as AUTHORIZED_OWNER_EMAIL, Z as NBDC_LOGO_PATH, _ as fetchAdminNotifications, a as adminAddDoc, b as fetchAllDonorsAdmin, c as adminModerateDonationUpdate, ct as normalizeCommitteeCategory, d as adminUpdateDonorDetails, et as formatBloodRequestShareText, f as adminUpdateDonorStatus, g as fetchAdminLogs, h as deleteStorageFile, i as useNBDC, it as getOrCreateAdminDeviceId, k as saveAppUpdateConfig, l as adminUpdateBloodRequest, m as checkAndNotifyThreeMonthEligibleDonors, n as BLOOD_GROUPS, o as adminCreateDonor, ot as getThreeMonthEligibility, p as bootstrapOfficialNbdcContent, q as EMERGENCY_CATEGORY_LABELS, r as PasswordInput, rt as getLocalTodayDateKey, s as adminDeleteDoc, st as isValidBdMobile, tt as formatTelHref, u as adminUpdateDoc, v as fetchAdminProfile, w as markAdminNotificationRead, x as fetchPendingDonationUpdates, y as fetchAllBloodRequestsAdmin, z as auth } from "./index-DYL1nYZP.js";
import { t as AppQrCard } from "./AppQrCard-h0u7j51m.js";
import { t as require_jsx_runtime } from "./react-vendor-BaJ8LumJ.js";
// src/components/admin/AdminContentManagers.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var AdminContentManagers = ({ tab }) => {
	const { adminUser, sliders, committee, activities, emergencyContacts, faqs, announcements, notifications, showToast } = useNBDC();
	const [busy, setBusy] = import_react.useState(false);
	const [formError, setFormError] = import_react.useState("");
	const [confirmDeleteKey, setConfirmDeleteKey] = import_react.useState(null);
	const formRef = import_react.useRef(null);
	const sliderInputRef = import_react.useRef(null);
	const memberInputRef = import_react.useRef(null);
	const activityInputRef = import_react.useRef(null);
	const notifInputRef = import_react.useRef(null);
	const scrollToForm = () => {
		window.setTimeout(() => {
			formRef.current?.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
		}, 30);
	};
	const [sliderTitle, setSliderTitle] = import_react.useState("");
	const [sliderCaption, setSliderCaption] = import_react.useState("");
	const [sliderFile, setSliderFile] = import_react.useState(null);
	const [sliderPreview, setSliderPreview] = import_react.useState("");
	const [editingMember, setEditingMember] = import_react.useState(null);
	const [memberName, setMemberName] = import_react.useState("");
	const [memberPosition, setMemberPosition] = import_react.useState("");
	const [memberCat, setMemberCat] = import_react.useState("CURRENT");
	const [memberBlood, setMemberBlood] = import_react.useState("");
	const [memberContact, setMemberContact] = import_react.useState("");
	const [memberFile, setMemberFile] = import_react.useState(null);
	const [memberPreview, setMemberPreview] = import_react.useState("");
	const [editingActivity, setEditingActivity] = import_react.useState(null);
	const [actTitle, setActTitle] = import_react.useState("");
	const [actCat, setActCat] = import_react.useState("BLOOD_DONATION_CAMPAIGN");
	const [actDate, setActDate] = import_react.useState("");
	const [actDesc, setActDesc] = import_react.useState("");
	const [actFiles, setActFiles] = import_react.useState(null);
	const [editingEmergency, setEditingEmergency] = import_react.useState(null);
	const [emCat, setEmCat] = import_react.useState("HOSPITALS");
	const [emName, setEmName] = import_react.useState("");
	const [emNumber, setEmNumber] = import_react.useState("");
	const [emAddress, setEmAddress] = import_react.useState("");
	const [editingFaq, setEditingFaq] = import_react.useState(null);
	const [faqTopic, setFaqTopic] = import_react.useState("FAQ");
	const [faqQuestion, setFaqQuestion] = import_react.useState("");
	const [faqAnswer, setFaqAnswer] = import_react.useState("");
	const [faqNote, setFaqNote] = import_react.useState("চিকিৎসক ও স্বাস্থ্যকর্মী দ্বারা পর্যালোচিত");
	const [annTitle, setAnnTitle] = import_react.useState("");
	const [annMessage, setAnnMessage] = import_react.useState("");
	const [notifTitle, setNotifTitle] = import_react.useState("");
	const [notifMessage, setNotifMessage] = import_react.useState("");
	const [notifAudience, setNotifAudience] = import_react.useState("ALL");
	const [notifCat, setNotifCat] = import_react.useState("ANNOUNCEMENT");
	const [notifFile, setNotifFile] = import_react.useState(null);
	const [notifPreview, setNotifPreview] = import_react.useState("");
	import_react.useEffect(() => {
		setFormError("");
		setConfirmDeleteKey(null);
	}, [tab]);
	import_react.useEffect(() => {
		if (!sliderFile) {
			setSliderPreview("");
			return;
		}
		const url = URL.createObjectURL(sliderFile);
		setSliderPreview(url);
		return () => URL.revokeObjectURL(url);
	}, [sliderFile]);
	import_react.useEffect(() => {
		if (!memberFile) {
			setMemberPreview("");
			return;
		}
		const url = URL.createObjectURL(memberFile);
		setMemberPreview(url);
		return () => URL.revokeObjectURL(url);
	}, [memberFile]);
	import_react.useEffect(() => {
		if (!notifFile) {
			setNotifPreview("");
			return;
		}
		const url = URL.createObjectURL(notifFile);
		setNotifPreview(url);
		return () => URL.revokeObjectURL(url);
	}, [notifFile]);
	if (!adminUser) return null;
	const logMeta = (action, details) => ({
		adminId: adminUser.uid,
		adminDisplayName: adminUser.displayName,
		action,
		details
	});
	const handleAddSlider = async (e) => {
		e.preventDefault();
		setFormError("");
		if (!sliderTitle.trim()) {
			setFormError("অনুগ্রহ করে স্লাইডের শিরোনাম লিখুন।");
			return;
		}
		if (!sliderFile) {
			setFormError("অনুগ্রহ করে প্রথমে একটি ব্যানার ছবি নির্বাচন করুন।");
			showToast("ছবি নির্বাচন করুন", "স্লাইডারের জন্য একটি ছবি বাছাই করুন।");
			return;
		}
		setBusy(true);
		try {
			const uploaded = await uploadImageToStorage("sliders", sliderFile, 1);
			await adminAddDoc("sliders", {
				title: sliderTitle.trim(),
				caption: sliderCaption.trim(),
				imageUrl: uploaded.url,
				storagePath: uploaded.path,
				order: sliders.length + 1,
				active: true,
				createdAt: (/* @__PURE__ */ new Date()).toISOString()
			}, logMeta("SLIDER_UPLOAD", `নতুন স্লাইডার: ${sliderTitle.trim()}`));
			setSliderTitle("");
			setSliderCaption("");
			setSliderFile(null);
			if (sliderInputRef.current) sliderInputRef.current.value = "";
			showToast("সফল", "হোম স্লাইডার ছবি যুক্ত হয়েছে।");
		} catch (err) {
			const msg = err instanceof Error ? err.message : "আপলোড ব্যর্থ হয়েছে।";
			setFormError(msg);
			showToast("আপলোড ত্রুটি", msg);
		} finally {
			setBusy(false);
		}
	};
	const resetCommitteeForm = () => {
		setEditingMember(null);
		setMemberName("");
		setMemberPosition("");
		setMemberCat("CURRENT");
		setMemberBlood("");
		setMemberContact("");
		setMemberFile(null);
		if (memberInputRef.current) memberInputRef.current.value = "";
	};
	const handleSaveCommittee = async (e) => {
		e.preventDefault();
		setFormError("");
		if (!memberName.trim() || !memberPosition.trim()) {
			setFormError("সদস্যের নাম এবং পদবি অবশ্যই পূরণ করুন।");
			return;
		}
		setBusy(true);
		try {
			let photoUrl = editingMember?.photoUrl || "";
			if (memberFile) photoUrl = (await uploadImageToStorage("committee", memberFile, 1)).url;
			const payload = {
				name: memberName.trim(),
				position: memberPosition.trim(),
				category: memberCat,
				photoUrl,
				bloodGroup: memberBlood.trim(),
				contact: memberContact.trim(),
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			};
			if (editingMember) {
				await adminUpdateDoc("committee_members", editingMember.id, payload, logMeta("COMMITTEE_EDIT", `${payload.name} (${payload.position})`));
				showToast("আপডেট হয়েছে", "কমিটি সদস্যের তথ্য আপডেট করা হয়েছে।");
			} else {
				await adminAddDoc("committee_members", {
					...payload,
					order: committee.length + 1,
					active: true
				}, logMeta("COMMITTEE_ADD", `${payload.name} (${payload.position})`));
				showToast("সফল", "কমিটি সদস্য যুক্ত করা হয়েছে।");
			}
			resetCommitteeForm();
		} catch (err) {
			const msg = err instanceof Error ? err.message : "সংরক্ষণ ব্যর্থ হয়েছে।";
			setFormError(msg);
			showToast("ত্রুটি", msg);
		} finally {
			setBusy(false);
		}
	};
	const resetActivityForm = () => {
		setEditingActivity(null);
		setActTitle("");
		setActCat("BLOOD_DONATION_CAMPAIGN");
		setActDate("");
		setActDesc("");
		setActFiles(null);
		if (activityInputRef.current) activityInputRef.current.value = "";
	};
	const handleSaveActivity = async (e) => {
		e.preventDefault();
		setFormError("");
		if (!actTitle.trim() || !actDate || !actDesc.trim()) {
			setFormError("শিরোনাম, তারিখ এবং বিবরণ পূরণ করুন।");
			return;
		}
		setBusy(true);
		try {
			const uploadedUrls = [];
			if (actFiles && actFiles.length > 0) {
				const selectedList = Array.from(actFiles).slice(0, 6);
				const existingCount = editingActivity?.images?.length || 0;
				const budgetCount = Math.max(1, existingCount + selectedList.length);
				for (const file of selectedList) {
					const up = await uploadImageToStorage("activities", file, budgetCount);
					uploadedUrls.push(up.url);
				}
			}
			const now = (/* @__PURE__ */ new Date()).toISOString();
			if (editingActivity) {
				const mergedImages = [...editingActivity.images || [], ...uploadedUrls];
				await adminUpdateDoc("activities", editingActivity.id, {
					title: actTitle.trim(),
					category: actCat,
					description: actDesc.trim(),
					date: actDate,
					images: mergedImages,
					updatedAt: now
				}, logMeta("ACTIVITY_EDIT", actTitle.trim()));
				showToast("আপডেট হয়েছে", "কার্যক্রম আপডেট করা হয়েছে।");
			} else {
				await adminAddDoc("activities", {
					title: actTitle.trim(),
					category: actCat,
					description: actDesc.trim(),
					date: actDate,
					images: uploadedUrls,
					createdAt: now,
					updatedAt: now
				}, logMeta("ACTIVITY_ADD", `${actTitle.trim()} (${uploadedUrls.length} ছবি)`));
				showToast("সফল", "কার্যক্রম ও গ্যালারি ছবি প্রকাশিত হয়েছে।");
			}
			resetActivityForm();
		} catch (err) {
			const msg = err instanceof Error ? err.message : "আপলোড ব্যর্থ হয়েছে।";
			setFormError(msg);
			showToast("ত্রুটি", msg);
		} finally {
			setBusy(false);
		}
	};
	const resetEmergencyForm = () => {
		setEditingEmergency(null);
		setEmCat("HOSPITALS");
		setEmName("");
		setEmNumber("");
		setEmAddress("");
	};
	const handleSaveEmergency = async (e) => {
		e.preventDefault();
		setFormError("");
		if (!emName.trim() || !emNumber.trim() || !emAddress.trim()) {
			setFormError("প্রতিষ্ঠানের নাম, নম্বর ও ঠিকানা অবশ্যই পূরণ করুন।");
			return;
		}
		setBusy(true);
		try {
			const payload = {
				category: emCat,
				organizationName: emName.trim(),
				contactNumber: emNumber.trim(),
				address: emAddress.trim(),
				verified: true,
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			};
			if (editingEmergency) {
				await adminUpdateDoc("emergency_contacts", editingEmergency.id, payload, logMeta("EMERGENCY_EDIT", `${payload.organizationName} (${payload.contactNumber})`));
				showToast("আপডেট হয়েছে", "জরুরি যোগাযোগ আপডেট করা হয়েছে।");
			} else {
				await adminAddDoc("emergency_contacts", {
					...payload,
					order: emergencyContacts.length + 1
				}, logMeta("EMERGENCY_ADD", `${payload.organizationName} (${payload.contactNumber})`));
				showToast("সফল", "যাচাইকৃত জরুরি যোগাযোগ যুক্ত হয়েছে।");
			}
			resetEmergencyForm();
		} catch (err) {
			const msg = err instanceof Error ? err.message : "সংরক্ষণ ব্যর্থ হয়েছে।";
			setFormError(msg);
			showToast("ত্রুটি", msg);
		} finally {
			setBusy(false);
		}
	};
	const resetFaqForm = () => {
		setEditingFaq(null);
		setFaqTopic("FAQ");
		setFaqQuestion("");
		setFaqAnswer("");
		setFaqNote("চিকিৎসক ও স্বাস্থ্যকর্মী দ্বারা পর্যালোচিত");
	};
	const handleSaveFaq = async (e) => {
		e.preventDefault();
		setFormError("");
		if (!faqQuestion.trim() || !faqAnswer.trim()) {
			setFormError("প্রশ্ন ও উত্তর অবশ্যই পূরণ করুন।");
			return;
		}
		setBusy(true);
		try {
			const payload = {
				topic: faqTopic,
				question: faqQuestion.trim(),
				answer: faqAnswer.trim(),
				reviewedNote: faqNote.trim()
			};
			if (editingFaq) {
				await adminUpdateDoc("faqs", editingFaq.id, payload, logMeta("FAQ_EDIT", faqQuestion.trim()));
				showToast("আপডেট হয়েছে", "প্রশ্নোত্তর/ব্লগ আপডেট করা হয়েছে।");
			} else {
				await adminAddDoc("faqs", {
					...payload,
					order: faqs.length + 1
				}, logMeta("FAQ_ADD", faqQuestion.trim()));
				showToast("সফল", "নতুন প্রশ্নোত্তর/ব্লগ যুক্ত হয়েছে।");
			}
			resetFaqForm();
		} catch (err) {
			const msg = err instanceof Error ? err.message : "সংরক্ষণ ব্যর্থ হয়েছে।";
			setFormError(msg);
			showToast("ত্রুটি", msg);
		} finally {
			setBusy(false);
		}
	};
	const handleAddAnnouncement = async (e) => {
		e.preventDefault();
		setFormError("");
		if (!annTitle.trim() || !annMessage.trim()) {
			setFormError("ঘোষণার শিরোনাম ও বিবরণ লিখুন।");
			return;
		}
		setBusy(true);
		try {
			await adminAddDoc("announcements", {
				title: annTitle.trim(),
				message: annMessage.trim(),
				priority: "URGENT",
				active: true,
				createdAt: (/* @__PURE__ */ new Date()).toISOString()
			}, logMeta("ANNOUNCEMENT_PUBLISH", annTitle.trim()));
			setAnnTitle("");
			setAnnMessage("");
			showToast("সফল", "পাবলিক ঘোষণা প্রকাশিত হয়েছে।");
		} catch (err) {
			const msg = err instanceof Error ? err.message : "ঘোষণা প্রকাশ করা যায়নি।";
			setFormError(msg);
			showToast("ত্রুটি", msg);
		} finally {
			setBusy(false);
		}
	};
	const handleSendNotification = async (e) => {
		e.preventDefault();
		setFormError("");
		if (!notifTitle.trim() || !notifMessage.trim()) return;
		setBusy(true);
		try {
			let imageUrl = "";
			if (notifFile) imageUrl = (await uploadImageToStorage("notifications", notifFile, 1)).url;
			await adminAddDoc("notifications", {
				title: notifTitle.trim(),
				message: notifMessage.trim(),
				imageUrl,
				audience: notifAudience,
				category: notifCat,
				sentBy: adminUser.uid,
				sentByName: adminUser.displayName,
				createdAt: (/* @__PURE__ */ new Date()).toISOString()
			}, logMeta("NOTIFICATION_SENT", `${notifTitle.trim()} (${notifAudience})`));
			const pushResult = await triggerBroadcastPushNotification({
				title: notifTitle.trim(),
				message: notifMessage.trim(),
				imageUrl,
				audience: notifAudience,
				category: notifCat
			});
			setNotifTitle("");
			setNotifMessage("");
			setNotifFile(null);
			if (notifInputRef.current) notifInputRef.current.value = "";
			showToast("সফল", pushResult.ok ? `নোটিফিকেশন সংরক্ষিত ও ${pushResult.sentCount ?? 0}টি ডিভাইসে FCM পুশ পাঠানো হয়েছে।` : "নোটিফিকেশন সফলভাবে প্রকাশিত ও ইতিহাসে সংরক্ষিত হয়েছে।");
		} catch (err) {
			const msg = err instanceof Error ? err.message : "পাঠানো যায়নি";
			setFormError(msg);
			showToast("ত্রুটি", msg);
		} finally {
			setBusy(false);
		}
	};
	if (tab === "sliders") return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
			onSubmit: handleAddSlider,
			className: "rounded-2xl border border-slate-200 bg-white p-6 space-y-4",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
					className: "text-base font-bold text-slate-900 flex items-center gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Image, { className: "h-5 w-5 text-red-700" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "নতুন হোম স্লাইডার ছবি আপলোড" })]
				}),
				formError && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-900",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleAlert, { className: "h-4 w-4 text-red-700 shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: formError })]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "text",
							required: true,
							value: sliderTitle,
							onChange: (e) => setSliderTitle(e.target.value),
							placeholder: "স্লাইড শিরোনাম",
							className: "rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "text",
							value: sliderCaption,
							onChange: (e) => setSliderCaption(e.target.value),
							placeholder: "সংক্ষিপ্ত বিবরণ (ঐচ্ছিক)",
							className: "rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "sm:col-span-2 flex flex-wrap items-center gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
								className: "relative inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-3 text-sm text-slate-700 cursor-pointer hover:bg-slate-50",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx(Upload, { className: "h-4 w-4 text-red-700" }),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: sliderFile ? sliderFile.name : "ব্যানার ছবি নির্বাচন করুন (JPG/PNG/WebP)" }),
									/* @__PURE__ */ import_jsx_runtime.jsx("input", {
										ref: sliderInputRef,
										type: "file",
										accept: "image/*",
										className: "sr-only",
										onChange: (e) => {
											setFormError("");
											setSliderFile(e.target.files?.[0] || null);
										}
									})
								]
							}), sliderPreview && /* @__PURE__ */ import_jsx_runtime.jsx("img", {
								src: sliderPreview,
								alt: "Preview",
								className: "h-14 w-24 rounded-lg border border-slate-200 object-cover"
							})]
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "submit",
					disabled: busy,
					className: "inline-flex items-center gap-2 rounded-xl bg-red-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-800 disabled:opacity-60 cursor-pointer",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: busy ? "আপলোড হচ্ছে..." : "স্লাইডার যুক্ত করুন" })]
				})
			]
		}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
			children: sliders.map((s) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-2xl border border-slate-200 bg-white overflow-hidden",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("img", {
					src: s.imageUrl,
					alt: s.title,
					className: "h-40 w-full object-cover"
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "p-4 flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm font-bold text-slate-900 truncate",
							children: s.title
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs text-slate-500 truncate",
							children: s.caption
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: async () => {
								try {
									await adminUpdateDoc("sliders", s.id, { active: !s.active }, logMeta("SLIDER_TOGGLE", `${s.title} -> ${!s.active}`));
								} catch (err) {
									showToast("ত্রুটি", err instanceof Error ? err.message : "আপডেট করা যায়নি।");
								}
							},
							className: "rounded-lg border border-slate-200 px-2 py-1 text-[11px] font-semibold text-slate-700 cursor-pointer",
							children: s.active ? "সক্রিয়" : "বন্ধ"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: async () => {
								const key = `slider:${s.id}`;
								if (confirmDeleteKey !== key) {
									setConfirmDeleteKey(key);
									return;
								}
								try {
									await deleteStorageFile(s.storagePath);
									await adminDeleteDoc("sliders", s.id, logMeta("SLIDER_DELETE", s.title));
									setConfirmDeleteKey(null);
									showToast("মুছে ফেলা হয়েছে", "স্লাইডার ছবি মুছে ফেলা হয়েছে।");
								} catch (err) {
									showToast("ত্রুটি", err instanceof Error ? err.message : "মুছে ফেলা যায়নি।");
								}
							},
							className: `rounded-lg px-2 py-1.5 text-xs font-semibold cursor-pointer ${confirmDeleteKey === `slider:${s.id}` ? "bg-red-700 text-white" : "text-red-700 hover:bg-red-50"}`,
							children: confirmDeleteKey === `slider:${s.id}` ? "নিশ্চিত?" : /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "h-4 w-4" })
						})]
					})]
				})]
			}, s.id))
		})]
	});
	if (tab === "committee") {
		const trimmedMemberBlood = memberBlood.trim();
		const isCustomLegacyBlood = trimmedMemberBlood !== "" && !BLOOD_GROUPS.includes(trimmedMemberBlood);
		return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "space-y-6",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
				ref: formRef,
				onSubmit: handleSaveCommittee,
				className: "rounded-2xl border border-slate-200 bg-white p-6 space-y-4 scroll-mt-24",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
							className: "text-base font-bold text-slate-900 flex items-center gap-2 min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Users, { className: "h-5 w-5 text-red-700 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "truncate",
								children: editingMember ? `কমিটি সদস্য সম্পাদনা — ${editingMember.name}` : "কমিটি সদস্য যুক্ত করুন"
							})]
						}), editingMember && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: resetCommitteeForm,
							className: "inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 shrink-0 cursor-pointer",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "বাতিল" })]
						})]
					}),
					formError && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-900",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleAlert, { className: "h-4 w-4 text-red-700 shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: formError })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "সদস্যের নাম *"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "text",
								required: true,
								value: memberName,
								onChange: (e) => setMemberName(e.target.value),
								placeholder: "সদস্যের পূর্ণ নাম",
								className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "পদবি *"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "text",
								required: true,
								value: memberPosition,
								onChange: (e) => setMemberPosition(e.target.value),
								placeholder: "যেমন: সভাপতি",
								className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none"
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "কমিটি ক্যাটাগরি *"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("select", {
								value: memberCat,
								onChange: (e) => setMemberCat(e.target.value),
								className: "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none",
								children: Object.keys(COMMITTEE_CATEGORY_LABELS).map((cat) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: cat,
									children: COMMITTEE_CATEGORY_LABELS[cat]
								}, cat))
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "রক্তের গ্রুপ (ঐচ্ছিক)"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
								value: memberBlood,
								onChange: (e) => setMemberBlood(e.target.value),
								className: "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-red-600 focus:outline-none",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: "",
										children: "নির্বাচন করুন (ঐচ্ছিক)"
									}),
									isCustomLegacyBlood && /* @__PURE__ */ import_jsx_runtime.jsxs("option", {
										value: memberBlood,
										children: [memberBlood, " (আগের তথ্য)"]
									}),
									BLOOD_GROUPS.map((bg) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: bg,
										children: bg
									}, bg))
								]
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "যোগাযোগ নম্বর (ঐচ্ছিক)"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
								type: "tel",
								inputMode: "tel",
								value: memberContact,
								onChange: (e) => setMemberContact(e.target.value),
								placeholder: "01XXXXXXXXX",
								className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm tabular-nums focus:border-red-600 focus:outline-none"
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-col justify-end",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs font-semibold text-slate-700 mb-1",
									children: "প্রোফাইল ছবি (ঐচ্ছিক)"
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
										className: "relative flex-1 inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-300 px-3.5 py-2.5 text-xs text-slate-700 cursor-pointer hover:bg-slate-50 min-w-0",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx(Upload, { className: "h-4 w-4 text-red-700 shrink-0" }),
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "truncate",
												children: memberFile ? memberFile.name : "ছবি নির্বাচন করুন"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("input", {
												ref: memberInputRef,
												type: "file",
												accept: "image/*",
												className: "sr-only",
												onChange: (e) => {
													setFormError("");
													setMemberFile(e.target.files?.[0] || null);
												}
											})
										]
									}), (memberPreview || editingMember?.photoUrl) && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "h-20 w-20 rounded-full bg-gradient-to-tr from-red-800 via-red-600 to-rose-500 p-1 shadow-sm ring-2 ring-red-50 shrink-0",
										children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "h-full w-full rounded-full bg-white p-0.5",
											children: /* @__PURE__ */ import_jsx_runtime.jsx("img", {
												src: memberPreview || editingMember?.photoUrl,
												alt: "Member Preview",
												className: "h-full w-full rounded-full object-cover object-top"
											})
										})
									})]
								})]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "submit",
						disabled: busy,
						className: "inline-flex items-center gap-2 rounded-xl bg-red-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-800 disabled:opacity-60 cursor-pointer",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: busy ? "সংরক্ষণ হচ্ছে..." : editingMember ? "পরিবর্তন সেভ করুন" : "সদস্য যুক্ত করুন" })]
					})
				]
			}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
				children: committee.map((m) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "rounded-2xl border border-slate-200 bg-white p-4 flex items-center justify-between gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-3 min-w-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "h-16 w-16 rounded-full bg-gradient-to-tr from-red-800 via-red-600 to-rose-500 p-0.5 shadow-sm ring-2 ring-red-50 shrink-0",
							children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "h-full w-full rounded-full bg-white p-0.5",
								children: m.photoUrl ? /* @__PURE__ */ import_jsx_runtime.jsx("img", {
									src: m.photoUrl,
									alt: m.name,
									referrerPolicy: "no-referrer",
									className: "h-full w-full rounded-full object-cover object-top"
								}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "flex h-full w-full items-center justify-center rounded-full bg-slate-100 text-slate-400",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Users, { className: "h-6 w-6" })
								})
							})
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-slate-500",
									children: COMMITTEE_CATEGORY_LABELS[normalizeCommitteeCategory(m.category)]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm font-bold text-slate-900 truncate",
									children: m.name
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs text-red-700 truncate",
									children: [m.position, m.bloodGroup ? ` · ${m.bloodGroup}` : ""]
								}),
								m.contact && /* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: formatTelHref(m.contact),
									className: "mt-0.5 inline-block text-xs font-semibold text-emerald-700 hover:underline tabular-nums",
									children: m.contact
								})
							]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-1 shrink-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => {
								setFormError("");
								setMemberFile(null);
								if (memberInputRef.current) memberInputRef.current.value = "";
								setEditingMember(m);
								setMemberName(m.name);
								setMemberPosition(m.position);
								setMemberCat(normalizeCommitteeCategory(m.category));
								setMemberBlood(m.bloodGroup || "");
								setMemberContact(m.contact || "");
								scrollToForm();
							},
							className: "rounded-lg p-2 text-slate-700 hover:bg-slate-100 cursor-pointer",
							title: "সম্পাদনা",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(PenLine, { className: "h-4 w-4" })
						}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: async () => {
								const key = `member:${m.id}`;
								if (confirmDeleteKey !== key) {
									setConfirmDeleteKey(key);
									return;
								}
								try {
									await adminDeleteDoc("committee_members", m.id, logMeta("COMMITTEE_DELETE", m.name));
									if (editingMember?.id === m.id) resetCommitteeForm();
									setConfirmDeleteKey(null);
									showToast("মুছে ফেলা হয়েছে", "কমিটি সদস্য তালিকা থেকে সরানো হয়েছে।");
								} catch (err) {
									showToast("ত্রুটি", err instanceof Error ? err.message : "মুছে ফেলা যায়নি।");
								}
							},
							className: `rounded-lg px-2 py-1.5 text-xs font-semibold cursor-pointer ${confirmDeleteKey === `member:${m.id}` ? "bg-red-700 text-white" : "text-red-700 hover:bg-red-50"}`,
							children: confirmDeleteKey === `member:${m.id}` ? "নিশ্চিত?" : /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "h-4 w-4" })
						})]
					})]
				}, m.id))
			})]
		});
	}
	if (tab === "activities") return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
			ref: formRef,
			onSubmit: handleSaveActivity,
			className: "rounded-2xl border border-slate-200 bg-white p-6 space-y-4 scroll-mt-24",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
						className: "text-base font-bold text-slate-900 flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(CalendarDays, { className: "h-5 w-5 text-red-700" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: editingActivity ? `কার্যক্রম সম্পাদনা — ${editingActivity.title}` : "নতুন কার্যক্রম ও গ্যালারি পোস্ট করুন" })]
					}), editingActivity && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: resetActivityForm,
						className: "inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "বাতিল" })]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "text",
							required: true,
							value: actTitle,
							onChange: (e) => setActTitle(e.target.value),
							placeholder: "কার্যক্রমের শিরোনাম",
							className: "rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("select", {
							value: actCat,
							onChange: (e) => setActCat(e.target.value),
							className: "rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm",
							children: Object.keys(ACTIVITY_CATEGORY_LABELS).map((cat) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
								value: cat,
								children: ACTIVITY_CATEGORY_LABELS[cat]
							}, cat))
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "date",
							required: true,
							value: actDate,
							onChange: (e) => setActDate(e.target.value),
							className: "rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("textarea", {
							required: true,
							rows: 3,
							value: actDesc,
							onChange: (e) => setActDesc(e.target.value),
							placeholder: "কার্যক্রমের বিস্তারিত বিবরণ...",
							className: "sm:col-span-3 rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
							className: "relative sm:col-span-3 inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-3 text-sm text-slate-700 cursor-pointer hover:bg-slate-50",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(Upload, { className: "h-4 w-4 text-red-700" }),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: actFiles && actFiles.length > 0 ? `${actFiles.length}টি নতুন ছবি নির্বাচিত` : "একাধিক ছবি নির্বাচন করুন (সর্বোচ্চ ৬টি একসাথে)" }),
								/* @__PURE__ */ import_jsx_runtime.jsx("input", {
									ref: activityInputRef,
									type: "file",
									accept: "image/*",
									multiple: true,
									className: "sr-only",
									onChange: (e) => {
										setFormError("");
										setActFiles(e.target.files);
									}
								})
							]
						})
					]
				}),
				formError && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-900",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleAlert, { className: "h-4 w-4 text-red-700 shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: formError })]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "submit",
					disabled: busy,
					className: "inline-flex items-center gap-2 rounded-xl bg-red-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-800 disabled:opacity-60 cursor-pointer",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: busy ? "আপলোড হচ্ছে..." : editingActivity ? "পরিবর্তন সেভ করুন" : "কার্যক্রম প্রকাশ করুন" })]
				})
			]
		}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "space-y-3",
			children: activities.map((a) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-2xl border border-slate-200 bg-white p-4 flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
					className: "text-xs text-slate-500",
					children: [
						ACTIVITY_CATEGORY_LABELS[a.category] || a.category,
						" · ",
						a.date,
						" · ",
						a.images?.length || 0,
						" ছবি"
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-sm font-bold text-slate-900",
					children: a.title
				})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-1 shrink-0",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => {
							setFormError("");
							setActFiles(null);
							if (activityInputRef.current) activityInputRef.current.value = "";
							setEditingActivity(a);
							setActTitle(a.title);
							setActCat(a.category);
							setActDate(a.date);
							setActDesc(a.description);
							scrollToForm();
						},
						className: "rounded-lg p-2 text-slate-700 hover:bg-slate-100 cursor-pointer",
						title: "সম্পাদনা",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(PenLine, { className: "h-4 w-4" })
					}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: async () => {
							const key = `activity:${a.id}`;
							if (confirmDeleteKey !== key) {
								setConfirmDeleteKey(key);
								return;
							}
							try {
								await adminDeleteDoc("activities", a.id, logMeta("ACTIVITY_DELETE", a.title));
								if (editingActivity?.id === a.id) resetActivityForm();
								setConfirmDeleteKey(null);
								showToast("মুছে ফেলা হয়েছে", "কার্যক্রমটি মুছে ফেলা হয়েছে।");
							} catch (err) {
								showToast("ত্রুটি", err instanceof Error ? err.message : "মুছে ফেলা যায়নি।");
							}
						},
						className: `rounded-lg px-2 py-1.5 text-xs font-semibold cursor-pointer ${confirmDeleteKey === `activity:${a.id}` ? "bg-red-700 text-white" : "text-red-700 hover:bg-red-50"}`,
						children: confirmDeleteKey === `activity:${a.id}` ? "নিশ্চিত?" : /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "h-4 w-4" })
					})]
				})]
			}, a.id))
		})]
	});
	if (tab === "emergency") return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
			ref: formRef,
			onSubmit: handleSaveEmergency,
			className: "rounded-2xl border border-slate-200 bg-white p-6 space-y-4 scroll-mt-24",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
						className: "text-base font-bold text-slate-900 flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(PhoneCall, { className: "h-5 w-5 text-red-700" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: editingEmergency ? `জরুরি নম্বর সম্পাদনা — ${editingEmergency.organizationName}` : "যাচাইকৃত জরুরি যোগাযোগ যুক্ত করুন (নেছারাবাদ/স্বরূপকাঠি)" })]
					}), editingEmergency && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: resetEmergencyForm,
						className: "inline-flex items-center gap-1 text-xs font-semibold text-slate-600 cursor-pointer",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "বাতিল" })]
					})]
				}),
				formError && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-900",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleAlert, { className: "h-4 w-4 text-red-700 shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: formError })]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("select", {
							value: emCat,
							onChange: (e) => setEmCat(e.target.value),
							className: "rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm",
							children: Object.keys(EMERGENCY_CATEGORY_LABELS).map((cat) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
								value: cat,
								children: EMERGENCY_CATEGORY_LABELS[cat]
							}, cat))
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "text",
							required: true,
							value: emName,
							onChange: (e) => setEmName(e.target.value),
							placeholder: "প্রতিষ্ঠানের নাম",
							className: "rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "tel",
							inputMode: "tel",
							required: true,
							value: emNumber,
							onChange: (e) => setEmNumber(e.target.value),
							placeholder: "যাচাইকৃত ফোন নম্বর",
							className: "rounded-xl border border-slate-300 px-3.5 py-2 text-sm tabular-nums"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "text",
							required: true,
							value: emAddress,
							onChange: (e) => setEmAddress(e.target.value),
							placeholder: "ঠিকানা",
							className: "rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "submit",
					disabled: busy,
					className: "inline-flex items-center gap-2 rounded-xl bg-red-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-800 cursor-pointer",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: busy ? "যুক্ত হচ্ছে..." : editingEmergency ? "পরিবর্তন সেভ করুন" : "জরুরি নম্বর যুক্ত করুন" })]
				})
			]
		}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "space-y-3",
			children: emergencyContacts.map((c) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-2xl border border-slate-200 bg-white p-4 flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
					className: "text-xs text-slate-500",
					children: [
						EMERGENCY_CATEGORY_LABELS[c.category] || c.category,
						" · ",
						c.address
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
					className: "text-sm font-bold text-slate-900",
					children: [
						c.organizationName,
						" — ",
						c.contactNumber
					]
				})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-1 shrink-0",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => {
							setFormError("");
							setEditingEmergency(c);
							setEmCat(c.category);
							setEmName(c.organizationName);
							setEmNumber(c.contactNumber);
							setEmAddress(c.address);
							scrollToForm();
						},
						className: "rounded-lg p-2 text-slate-700 hover:bg-slate-100 cursor-pointer",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(PenLine, { className: "h-4 w-4" })
					}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: async () => {
							const key = `emergency:${c.id}`;
							if (confirmDeleteKey !== key) {
								setConfirmDeleteKey(key);
								return;
							}
							try {
								await adminDeleteDoc("emergency_contacts", c.id, logMeta("EMERGENCY_DELETE", c.organizationName));
								if (editingEmergency?.id === c.id) resetEmergencyForm();
								setConfirmDeleteKey(null);
								showToast("মুছে ফেলা হয়েছে", "জরুরি নম্বর মুছে ফেলা হয়েছে।");
							} catch (err) {
								showToast("ত্রুটি", err instanceof Error ? err.message : "মুছে ফেলা যায়নি।");
							}
						},
						className: `rounded-lg px-2 py-1.5 text-xs font-semibold cursor-pointer ${confirmDeleteKey === `emergency:${c.id}` ? "bg-red-700 text-white" : "text-red-700 hover:bg-red-50"}`,
						children: confirmDeleteKey === `emergency:${c.id}` ? "নিশ্চিত?" : /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "h-4 w-4" })
					})]
				})]
			}, c.id))
		})]
	});
	if (tab === "faqs") return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
			ref: formRef,
			onSubmit: handleSaveFaq,
			className: "rounded-2xl border border-slate-200 bg-white p-6 space-y-4 scroll-mt-24",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
						className: "text-base font-bold text-slate-900 flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "h-5 w-5 text-emerald-700" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: editingFaq ? "প্রশ্নোত্তর / ব্লগ সম্পাদনা" : "রক্তদান বিষয়ক প্রশ্নোত্তর ও ব্লগ যুক্ত করুন" })]
					}), editingFaq && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: resetFaqForm,
						className: "inline-flex items-center gap-1 text-xs font-semibold text-slate-600 cursor-pointer",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "বাতিল" })]
					})]
				}),
				formError && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-900",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleAlert, { className: "h-4 w-4 text-red-700 shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: formError })]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("select", {
							value: faqTopic,
							onChange: (e) => setFaqTopic(e.target.value),
							className: "rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm",
							children: Object.keys(FAQ_TOPIC_LABELS).map((t) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
								value: t,
								children: FAQ_TOPIC_LABELS[t]
							}, t))
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "text",
							value: faqNote,
							onChange: (e) => setFaqNote(e.target.value),
							placeholder: "স্বাস্থ্য পর্যালোচনা নোট",
							className: "rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "text",
							required: true,
							value: faqQuestion,
							onChange: (e) => setFaqQuestion(e.target.value),
							placeholder: "প্রশ্ন বা শিরোনাম",
							className: "sm:col-span-2 rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("textarea", {
							required: true,
							rows: 4,
							value: faqAnswer,
							onChange: (e) => setFaqAnswer(e.target.value),
							placeholder: "বিস্তারিত উত্তর বা শিক্ষামূলক তথ্য...",
							className: "sm:col-span-2 rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "submit",
					disabled: busy,
					className: "inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 cursor-pointer",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: editingFaq ? "আপডেট সেভ করুন" : "প্রশ্নোত্তর যুক্ত করুন" })]
				})
			]
		}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "space-y-3",
			children: faqs.map((f) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-2xl border border-slate-200 bg-white p-4 flex items-center justify-between gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-xs text-slate-500",
					children: FAQ_TOPIC_LABELS[f.topic] || f.topic
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-sm font-bold text-slate-900",
					children: f.question
				})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-1 shrink-0",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => {
							setFormError("");
							setEditingFaq(f);
							setFaqTopic(f.topic);
							setFaqQuestion(f.question);
							setFaqAnswer(f.answer);
							setFaqNote(f.reviewedNote || "");
							scrollToForm();
						},
						className: "rounded-lg p-2 text-slate-700 hover:bg-slate-100 cursor-pointer",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(PenLine, { className: "h-4 w-4" })
					}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: async () => {
							const key = `faq:${f.id}`;
							if (confirmDeleteKey !== key) {
								setConfirmDeleteKey(key);
								return;
							}
							try {
								await adminDeleteDoc("faqs", f.id, logMeta("FAQ_DELETE", f.question));
								if (editingFaq?.id === f.id) resetFaqForm();
								setConfirmDeleteKey(null);
								showToast("মুছে ফেলা হয়েছে", "প্রশ্নোত্তরটি মুছে ফেলা হয়েছে।");
							} catch (err) {
								showToast("ত্রুটি", err instanceof Error ? err.message : "মুছে ফেলা যায়নি।");
							}
						},
						className: `rounded-lg px-2 py-1.5 text-xs font-semibold cursor-pointer ${confirmDeleteKey === `faq:${f.id}` ? "bg-red-700 text-white" : "text-red-700 hover:bg-red-50"}`,
						children: confirmDeleteKey === `faq:${f.id}` ? "নিশ্চিত?" : /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "h-4 w-4" })
					})]
				})]
			}, f.id))
		})]
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
			onSubmit: handleAddAnnouncement,
			className: "rounded-2xl border border-slate-200 bg-white p-6 space-y-4",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
					className: "text-base font-bold text-slate-900 flex items-center gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Megaphone, { className: "h-5 w-5 text-amber-600" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "হোমপেজ জরুরি ঘোষণা প্রকাশ করুন" })]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("input", {
					type: "text",
					required: true,
					value: annTitle,
					onChange: (e) => setAnnTitle(e.target.value),
					placeholder: "ঘোষণার শিরোনাম",
					className: "w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("textarea", {
					required: true,
					rows: 2,
					value: annMessage,
					onChange: (e) => setAnnMessage(e.target.value),
					placeholder: "ঘোষণার বিস্তারিত...",
					className: "w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "submit",
					disabled: busy,
					className: "rounded-xl bg-amber-600 px-5 py-2 text-sm font-semibold text-white hover:bg-amber-700 cursor-pointer",
					children: "ঘোষণা প্রকাশ করুন"
				}),
				announcements.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "pt-3 border-t border-slate-100 space-y-2",
					children: announcements.map((a) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center justify-between text-sm",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "font-semibold text-slate-800",
							children: a.title
						}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: async () => {
								const key = `ann:${a.id}`;
								if (confirmDeleteKey !== key) {
									setConfirmDeleteKey(key);
									return;
								}
								try {
									await adminDeleteDoc("announcements", a.id, logMeta("ANNOUNCEMENT_DELETE", a.title));
									setConfirmDeleteKey(null);
									showToast("মুছে ফেলা হয়েছে", "ঘোষণাটি মুছে ফেলা হয়েছে।");
								} catch (err) {
									showToast("ত্রুটি", err instanceof Error ? err.message : "মুছে ফেলা যায়নি।");
								}
							},
							className: `rounded-lg px-2 py-1 text-xs font-semibold cursor-pointer ${confirmDeleteKey === `ann:${a.id}` ? "bg-red-700 text-white" : "text-red-700 hover:underline"}`,
							children: confirmDeleteKey === `ann:${a.id}` ? "নিশ্চিত?" : "মুছুন"
						})]
					}, a.id))
				})
			]
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
			onSubmit: handleSendNotification,
			className: "rounded-2xl border border-slate-200 bg-white p-6 space-y-4",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
					className: "text-base font-bold text-slate-900 flex items-center gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Bell, { className: "h-5 w-5 text-red-700" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "কাস্টম নোটিফিকেশন পাঠান (FCM & History)" })]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "text",
							required: true,
							value: notifTitle,
							onChange: (e) => setNotifTitle(e.target.value),
							placeholder: "নোটিফিকেশন শিরোনাম",
							className: "rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("select", {
							value: notifAudience,
							onChange: (e) => setNotifAudience(e.target.value),
							className: "rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "ALL",
									children: "সকল ব্যবহারকারী"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "APPROVED_DONORS",
									children: "শুধু অনুমোদিত রক্তদাতা"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "ADMINS",
									children: "শুধু অ্যাডমিনবৃন্দ"
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("select", {
							value: notifCat,
							onChange: (e) => setNotifCat(e.target.value),
							className: "rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "ANNOUNCEMENT",
									children: "গুরুত্বপূর্ণ ঘোষণা"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "BLOOD_REQUEST",
									children: "নতুন রক্তের আবেদন"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "DONOR_APPROVAL",
									children: "রক্তদাতা অনুমোদন"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "CAMPAIGN",
									children: "রক্তদান ক্যাম্পেইন"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "EMERGENCY",
									children: "জরুরি আপডেট"
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
								className: "relative flex-1 inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-300 px-3.5 py-2 text-xs text-slate-700 cursor-pointer hover:bg-slate-50",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx(Upload, { className: "h-4 w-4 text-red-700 shrink-0" }),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "truncate",
										children: notifFile ? notifFile.name : "ঐচ্ছিক ছবি যুক্ত করুন"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("input", {
										ref: notifInputRef,
										type: "file",
										accept: "image/*",
										className: "sr-only",
										onChange: (e) => {
											setFormError("");
											setNotifFile(e.target.files?.[0] || null);
										}
									})
								]
							}), notifPreview && /* @__PURE__ */ import_jsx_runtime.jsx("img", {
								src: notifPreview,
								alt: "Notification Preview",
								className: "h-10 w-10 rounded-lg border border-slate-200 object-cover shrink-0"
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("textarea", {
							required: true,
							rows: 3,
							value: notifMessage,
							onChange: (e) => setNotifMessage(e.target.value),
							placeholder: "নোটিফিকেশন বার্তা...",
							className: "sm:col-span-2 rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "submit",
					disabled: busy,
					className: "rounded-xl bg-red-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-800 cursor-pointer",
					children: busy ? "পাঠানো হচ্ছে..." : "এখনই পাঠান (Send Now)"
				}),
				notifications.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "pt-4 border-t border-slate-100 space-y-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("h4", {
						className: "text-sm font-bold text-slate-800",
						children: "প্রেরিত নোটিফিকেশন ইতিহাস"
					}), notifications.map((n) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-xl border border-slate-100 bg-slate-50 p-3 text-sm",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "font-bold text-slate-900",
								children: n.title
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "text-xs text-slate-500",
								children: [
									n.sentByName,
									" · ",
									n.audience
								]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "mt-1 text-xs text-slate-600",
							children: n.message
						})]
					}, n.id))]
				})
			]
		})]
	});
};
// src/pages/AdminPortal.tsx
var AdminPortal = ({ onExitAdmin }) => {
	const { user, adminUser, setAdminUser, adminOtpToken, setAdminOtpToken, isAuthorizedAdmin, appUpdateConfig, logout, showToast } = useNBDC();
	const [tab, setTab] = import_react.useState("overview");
	const [loginEmail, setLoginEmail] = import_react.useState(AUTHORIZED_OWNER_EMAIL);
	const [loginPass, setLoginPass] = import_react.useState("");
	const [authError, setAuthError] = import_react.useState("");
	const [authLoading, setAuthLoading] = import_react.useState(false);
	const [smtpConfigured, setSmtpConfigured] = import_react.useState(null);
	const [otpRequested, setOtpRequested] = import_react.useState(false);
	const [otpInput, setOtpInput] = import_react.useState("");
	const [otpError, setOtpError] = import_react.useState("");
	const [donors, setDonors] = import_react.useState([]);
	const [donationUpdates, setDonationUpdates] = import_react.useState([]);
	const [bloodRequests, setBloodRequests] = import_react.useState([]);
	const [requestStatusFilter, setRequestStatusFilter] = import_react.useState("PENDING");
	const [logs, setLogs] = import_react.useState([]);
	const [visitorStats, setVisitorStats] = import_react.useState([]);
	const [adminAlerts, setAdminAlerts] = import_react.useState([]);
	const [devicesList, setDevicesList] = import_react.useState([]);
	const [editingDeviceId, setEditingDeviceId] = import_react.useState(null);
	const [deviceNameDraft, setDeviceNameDraft] = import_react.useState("");
	const [savingDeviceId, setSavingDeviceId] = import_react.useState(null);
	const [dataLoading, setDataLoading] = import_react.useState(false);
	const [updVersionCode, setUpdVersionCode] = import_react.useState(String(7));
	const [updVersionName, setUpdVersionName] = import_react.useState("1.2");
	const [updApkUrl, setUpdApkUrl] = import_react.useState(DEFAULT_APK_DOWNLOAD_URL);
	const [updForce, setUpdForce] = import_react.useState(true);
	const [updTitle, setUpdTitle] = import_react.useState("অ্যাপ আপডেট করুন");
	const [updMessage, setUpdMessage] = import_react.useState("নতুন ফিচার ও উন্নয়ন পেতে এখনই NBDC অ্যাপটি আপডেট করুন। আপডেট না করা পর্যন্ত অ্যাপ ব্যবহার করা যাবে না।");
	const [updSaving, setUpdSaving] = import_react.useState(false);
	const [searchText, setSearchText] = import_react.useState("");
	const [filterGroup, setFilterGroup] = import_react.useState("ALL");
	const [filterStatus, setFilterStatus] = import_react.useState("ALL");
	const [filterEligibility, setFilterEligibility] = import_react.useState("ALL");
	const [selectedDonor, setSelectedDonor] = import_react.useState(null);
	const [editFullName, setEditFullName] = import_react.useState("");
	const [editBloodGroup, setEditBloodGroup] = import_react.useState("O+");
	const [editAddress, setEditAddress] = import_react.useState("");
	const [editDob, setEditDob] = import_react.useState("");
	const [editLastDate, setEditLastDate] = import_react.useState("");
	const [editCount, setEditCount] = import_react.useState("");
	const [savingDonor, setSavingDonor] = import_react.useState(false);
	const [showManualDonorForm, setShowManualDonorForm] = import_react.useState(false);
	const [mName, setMName] = import_react.useState("");
	const [mGroup, setMGroup] = import_react.useState("O+");
	const [mMobile, setMMobile] = import_react.useState("");
	const [mAddress, setMAddress] = import_react.useState("");
	const [mLastDate, setMLastDate] = import_react.useState("");
	const [mCount, setMCount] = import_react.useState("0");
	const [displayNameDraft, setDisplayNameDraft] = import_react.useState("");
	const [passwordModalOpen, setPasswordModalOpen] = import_react.useState(false);
	const [currentAdminPass, setCurrentAdminPass] = import_react.useState("");
	const [newAdminPass, setNewAdminPass] = import_react.useState("");
	const [confirmAdminPass, setConfirmAdminPass] = import_react.useState("");
	const [passBusy, setPassBusy] = import_react.useState(false);
	const [passMessage, setPassMessage] = import_react.useState("");
	const [passError, setPassError] = import_react.useState("");
	import_react.useEffect(() => {
		fetch("/api/health").then((r) => r.json()).then((d) => {
			setSmtpConfigured(Boolean(d.integrations?.smtpConfigured));
		}).catch(() => setSmtpConfigured(false));
	}, []);
	import_react.useEffect(() => {
		if (adminUser?.displayName) setDisplayNameDraft(adminUser.displayName);
	}, [adminUser?.displayName]);
	import_react.useEffect(() => {
		if (adminUser?.devices) setDevicesList(adminUser.devices);
		else if (adminUser?.lastDeviceInfo) setDevicesList([adminUser.lastDeviceInfo]);
	}, [adminUser?.devices, adminUser?.lastDeviceInfo]);
	const hasHydratedUpdateConfigRef = import_react.useRef(false);
	import_react.useEffect(() => {
		if (appUpdateConfig && !hasHydratedUpdateConfigRef.current) {
			hasHydratedUpdateConfigRef.current = true;
			setUpdVersionCode(String(appUpdateConfig.latestVersionCode));
			setUpdVersionName(appUpdateConfig.latestVersionName);
			setUpdApkUrl(appUpdateConfig.apkUrl);
			setUpdForce(appUpdateConfig.forceUpdate);
			setUpdTitle(appUpdateConfig.title || "অ্যাপ আপডেট করুন");
			setUpdMessage(appUpdateConfig.message || "");
		}
	}, [appUpdateConfig]);
	const loadAllAdminData = async () => {
		setDataLoading(true);
		try {
			const [dList, uList, rList, vList, lList, alertsList, freshAdmin] = await Promise.all([
				fetchAllDonorsAdmin().catch(() => []),
				fetchPendingDonationUpdates().catch(() => []),
				fetchAllBloodRequestsAdmin().catch(() => []),
				fetchVisitorStats().catch(() => []),
				fetchAdminLogs().catch(() => []),
				fetchAdminNotifications().catch(() => []),
				adminUser ? fetchAdminProfile(adminUser.uid).catch(() => null) : Promise.resolve(null)
			]);
			setDonors(dList);
			setDonationUpdates(uList);
			setBloodRequests(rList);
			setVisitorStats(vList);
			setLogs(lList);
			setAdminAlerts(alertsList);
			if (freshAdmin) {
				setAdminUser(freshAdmin);
				setDevicesList(freshAdmin.devices?.length ? freshAdmin.devices : freshAdmin.lastDeviceInfo ? [freshAdmin.lastDeviceInfo] : []);
			}
			if (adminUser) {
				bootstrapOfficialNbdcContent({
					adminUid: adminUser.uid,
					adminName: adminUser.displayName
				}).catch(() => void 0);
				checkAndNotifyThreeMonthEligibleDonors({
					donors: dList,
					adminUid: adminUser.uid,
					adminName: adminUser.displayName
				}).then(async (newlyEligible) => {
					if (newlyEligible.length > 0) {
						const latestAlerts = await fetchAdminNotifications().catch(() => alertsList);
						setAdminAlerts(latestAlerts);
						showToast("৩ মাস পূর্ণ: রক্তদাতা প্রস্তুত!", `${newlyEligible.length} জন রক্তদাতার রক্তদানের ৩ মাস পূর্ণ হয়েছে। ডোনার ডিরেক্টরিতে সবার আগে দেখানো হচ্ছে।`);
					}
				}).catch(() => void 0);
			}
		} finally {
			setDataLoading(false);
		}
	};
	import_react.useEffect(() => {
		if (isAuthorizedAdmin && (smtpConfigured === false || adminOtpToken)) loadAllAdminData();
	}, [
		isAuthorizedAdmin,
		smtpConfigured,
		adminOtpToken
	]);
	const handleGoogleAdminLogin = async () => {
		setAuthError("");
		setAuthLoading(true);
		try {
			const provider = new GoogleAuthProvider();
			provider.setCustomParameters({ prompt: "select_account" });
			const res = await signInWithPopup(auth, provider);
			const deviceInfo = await collectClientDeviceInfoAsync();
			if (res.user.email?.toLowerCase() === "nesarabadblooddonorclub2017@gmail.com") {
				const admin = await upsertOwnerAdminOnLogin({
					uid: res.user.uid,
					email: res.user.email,
					deviceInfo
				});
				setAdminUser(admin);
				setDevicesList(admin.devices || [deviceInfo]);
				await writeAdminLog({
					adminId: admin.uid,
					adminDisplayName: admin.displayName,
					action: "ADMIN_LOGIN",
					targetId: admin.uid,
					details: "Google ভেরিফাইড সেশন লগইন",
					deviceInfo: deviceInfo.approximateSummary
				}).catch(() => void 0);
			} else await recordAdminDeviceLogin(res.user.uid, deviceInfo);
		} catch (err) {
			setAuthError(err instanceof Error ? err.message : "Google লগইন সম্পন্ন হয়নি।");
		} finally {
			setAuthLoading(false);
		}
	};
	const handleEmailPassAdminLogin = async (e) => {
		e.preventDefault();
		setAuthError("");
		setAuthLoading(true);
		try {
			const res = await signInWithEmailAndPassword(auth, loginEmail.trim(), loginPass);
			if (!res.user.emailVerified) {
				await sendEmailVerification(res.user).catch(() => void 0);
				setAuthError("নিরাপত্তার স্বার্থে আপনার ইমেইল একবার ভেরিফাই করা প্রয়োজন। আপনার Gmail ইনবক্সে ভেরিফিকেশন লিংক পাঠানো হয়েছে—লিংকে ক্লিক করে তারপর আবার লগইন করুন।");
				setAuthLoading(false);
				return;
			}
			const deviceInfo = await collectClientDeviceInfoAsync();
			if (res.user.email?.toLowerCase() === "nesarabadblooddonorclub2017@gmail.com") {
				const admin = await upsertOwnerAdminOnLogin({
					uid: res.user.uid,
					email: res.user.email,
					deviceInfo
				});
				setAdminUser(admin);
				setDevicesList(admin.devices || [deviceInfo]);
				await writeAdminLog({
					adminId: admin.uid,
					adminDisplayName: admin.displayName,
					action: "ADMIN_LOGIN",
					targetId: admin.uid,
					details: "Email/Password ভেরিফাইড লগইন",
					deviceInfo: deviceInfo.approximateSummary
				}).catch(() => void 0);
			} else await recordAdminDeviceLogin(res.user.uid, deviceInfo);
		} catch (err) {
			setAuthError(err instanceof Error ? err.message : "ইমেইল বা পাসওয়ার্ড সঠিক নয়।");
		} finally {
			setAuthLoading(false);
		}
	};
	const handleRequestEmailOtp = async () => {
		if (!user) return;
		setOtpError("");
		try {
			const idToken = await user.getIdToken();
			const resp = await fetch("/api/admin/send-email-otp", {
				method: "POST",
				headers: { Authorization: `Bearer ${idToken}` }
			});
			const data = await resp.json();
			if (!resp.ok || !data.ok) {
				setOtpError(data.error || "OTP পাঠানো সম্ভব হয়নি।");
				return;
			}
			setOtpRequested(true);
			showToast("OTP পাঠানো হয়েছে", data.message || "আপনার ইমেইল ইনবক্স দেখুন।");
		} catch {
			setOtpError("OTP সার্ভারে সংযোগ করা যায়নি।");
		}
	};
	const handleVerifyEmailOtp = async (e) => {
		e.preventDefault();
		if (!user) return;
		setOtpError("");
		try {
			const idToken = await user.getIdToken();
			const resp = await fetch("/api/admin/verify-email-otp", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${idToken}`
				},
				body: JSON.stringify({ otp: otpInput.trim() })
			});
			const data = await resp.json();
			if (!resp.ok || !data.ok || !data.otpSessionToken) {
				setOtpError(data.error || "OTP যাচাই ব্যর্থ।");
				return;
			}
			setAdminOtpToken(data.otpSessionToken);
			showToast("যাচাই সম্পন্ন", "অ্যাডমিন ড্যাশবোর্ড আনলক হয়েছে।");
		} catch {
			setOtpError("OTP যাচাই করা যায়নি।");
		}
	};
	if (!isAuthorizedAdmin || !adminUser) return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "min-h-screen bg-slate-50 flex items-center justify-center p-4 pt-safe pb-safe",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 space-y-6",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "text-center",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("img", {
							src: NBDC_LOGO_PATH,
							alt: "NBDC",
							className: "mx-auto h-14 w-14 rounded-full border border-slate-200 object-cover"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
							className: "mt-3 text-xl font-bold text-slate-900",
							children: "NBDC সুরক্ষিত অ্যাডমিন প্যানেল"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "mt-1 text-xs text-slate-600",
							children: "শুধুমাত্র অনুমোদিত ও ভেরিফাইড অ্যাডমিনিস্ট্রেটরদের জন্য সংরক্ষিত।"
						})
					]
				}),
				user && !isAuthorizedAdmin && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-900",
					children: [
						"বর্তমান অ্যাকাউন্ট (",
						user.email || user.uid,
						") অ্যাডমিন হিসেবে অনুমোদিত নয়। অনুগ্রহ করে অনুমোদিত অ্যাডমিন ইমেইল (",
						"nesarabadblooddonorclub2017@gmail.com",
						") দিয়ে লগইন করুন।"
					]
				}),
				authError && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-800",
					children: authError
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					disabled: authLoading,
					onClick: handleGoogleAdminLogin,
					className: "w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-red-800 cursor-pointer",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(ShieldCheck, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Google দিয়ে অ্যাডমিন লগইন করুন" })]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
					onSubmit: handleEmailPassAdminLogin,
					className: "space-y-3 pt-3 border-t border-slate-100",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs font-semibold text-slate-600",
							children: "অথবা ভেরিফাইড ইমেইল ও পাসওয়ার্ড দিয়ে লগইন করুন:"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "email",
							required: true,
							value: loginEmail,
							onChange: (e) => setLoginEmail(e.target.value),
							placeholder: "Admin Email",
							className: "w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(PasswordInput, {
							required: true,
							value: loginPass,
							onChange: (e) => setLoginPass(e.target.value),
							placeholder: "Password",
							className: "w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "submit",
							disabled: authLoading,
							className: "w-full min-h-[42px] rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer",
							children: "ইমেইল দিয়ে লগইন"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							disabled: authLoading,
							onClick: async () => {
								setAuthError("");
								const target = loginEmail.trim().toLowerCase();
								if (!target) {
									setAuthError("প্রথমে উপরের ঘরে আপনার অ্যাডমিন ইমেইল লিখুন।");
									return;
								}
								setAuthLoading(true);
								try {
									await sendPasswordResetEmail(auth, target);
									showToast("রিসেট লিংক পাঠানো হয়েছে", `${target} জিমেইলে পাসওয়ার্ড রিসেট লিংক/নির্দেশনা পাঠানো হয়েছে।`);
								} catch (err) {
									setAuthError(err instanceof Error ? err.message : "রিসেট ইমেইল পাঠানো যায়নি।");
								} finally {
									setAuthLoading(false);
								}
							},
							className: "w-full text-center text-xs font-semibold text-red-700 hover:underline pt-1 cursor-pointer",
							children: "পাসওয়ার্ড ভুলে গেছেন? জিমেইলে রিসেট লিংক পাঠান"
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between pt-2 text-xs",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: onExitAdmin,
						className: "font-semibold text-slate-600 hover:text-slate-900 cursor-pointer",
						children: "← পাবলিক অ্যাপে ফিরুন"
					}), user && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: logout,
						className: "font-semibold text-red-700 hover:underline cursor-pointer",
						children: "লগআউট"
					})]
				})
			]
		})
	});
	if (smtpConfigured && !adminOtpToken) return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "min-h-screen bg-slate-50 flex items-center justify-center p-4 pt-safe pb-safe",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 space-y-5",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "flex h-11 w-11 items-center justify-center rounded-xl bg-red-50 text-red-700",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(KeyRound, { className: "h-6 w-6" })
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "text-lg font-bold text-slate-900",
						children: "অ্যাডমিন ইমেইল OTP যাচাইকরণ"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs text-slate-600",
						children: adminUser.email
					})] })]
				}),
				otpError && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800",
					children: otpError
				}),
				!otpRequested ? /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: handleRequestEmailOtp,
					className: "w-full min-h-[44px] rounded-xl bg-red-700 text-sm font-bold text-white hover:bg-red-800 cursor-pointer",
					children: "ইমেইলে ৬ ডিজিটের OTP পাঠান"
				}) : /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
					onSubmit: handleVerifyEmailOtp,
					className: "space-y-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
						type: "text",
						required: true,
						maxLength: 6,
						value: otpInput,
						onChange: (e) => setOtpInput(e.target.value),
						placeholder: "৬ ডিজিটের কোড লিখুন",
						className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm tracking-widest tabular-nums"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "submit",
						className: "w-full min-h-[44px] rounded-xl bg-emerald-700 text-sm font-bold text-white hover:bg-emerald-800 cursor-pointer",
						children: "কোড যাচাই করে প্রবেশ করুন"
					})]
				})
			]
		})
	});
	const approvedDonors = donors.filter((d) => d.status === "APPROVED");
	const pendingDonors = donors.filter((d) => d.status === "PENDING");
	const rejectedDonors = donors.filter((d) => d.status === "REJECTED");
	const pendingRequestsCount = bloodRequests.filter((r) => r.status === "PENDING").length;
	const approvedRequestsCount = bloodRequests.filter((r) => r.status === "APPROVED").length;
	const fulfilledRequestsCount = bloodRequests.filter((r) => r.status === "FULFILLED").length;
	const rejectedRequestsCount = bloodRequests.filter((r) => r.status === "REJECTED").length;
	const todayKey = getLocalTodayDateKey();
	const monthPrefix = todayKey.slice(0, 7);
	const totalVisitors = visitorStats.reduce((s, v) => s + (v.count || 0), 0);
	const dailyVisitors = visitorStats.find((v) => v.date === todayKey)?.count || 0;
	const monthlyVisitors = visitorStats.filter((v) => v.date.startsWith(monthPrefix)).reduce((s, v) => s + (v.count || 0), 0);
	const visitorMap = new Map(visitorStats.map((v) => [v.date, v.count || 0]));
	const last14Days = Array.from({ length: 14 }, (_, idx) => {
		const d = /* @__PURE__ */ new Date();
		d.setDate(d.getDate() - (13 - idx));
		const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
		return {
			date: key,
			shortLabel: `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}`,
			count: visitorMap.get(key) ?? 0
		};
	});
	const maxDailyVisitorCount = Math.max(1, ...last14Days.map((d) => d.count));
	const requestStatusBreakdown = [
		{
			label: "অপেক্ষমাণ (Pending)",
			count: pendingRequestsCount,
			barClass: "bg-amber-500"
		},
		{
			label: "অনুমোদিত (Approved)",
			count: approvedRequestsCount,
			barClass: "bg-emerald-600"
		},
		{
			label: "সম্পন্ন (Fulfilled)",
			count: fulfilledRequestsCount,
			barClass: "bg-slate-800"
		},
		{
			label: "বাতিল (Rejected)",
			count: rejectedRequestsCount,
			barClass: "bg-red-700"
		}
	];
	const maxReqBreakdownCount = Math.max(1, ...requestStatusBreakdown.map((r) => r.count));
	const bloodGroupCounts = BLOOD_GROUPS.map((bg) => ({
		group: bg,
		count: approvedDonors.filter((d) => d.bloodGroup === bg).length
	}));
	const maxBgCount = Math.max(1, ...bloodGroupCounts.map((b) => b.count));
	const unreadAlerts = adminAlerts.filter((a) => !a.read);
	const filteredDonors = donors.filter((d) => {
		if (filterStatus !== "ALL" && d.status !== filterStatus) return false;
		if (filterGroup !== "ALL" && d.bloodGroup !== filterGroup) return false;
		const elig = getThreeMonthEligibility(d.lastDonationDate);
		if (filterEligibility === "ELIGIBLE" && !elig.threeMonthsPassed) return false;
		if (filterEligibility === "WAIT" && elig.threeMonthsPassed) return false;
		if (searchText.trim()) {
			const q = searchText.trim().toLowerCase();
			return d.fullName.toLowerCase().includes(q) || d.address.toLowerCase().includes(q) || d.mobile.includes(q) || d.donorCode.toLowerCase().includes(q) || d.bloodGroup.toLowerCase().includes(q);
		}
		return true;
	}).sort((a, b) => {
		const eligA = getThreeMonthEligibility(a.lastDonationDate);
		const eligB = getThreeMonthEligibility(b.lastDonationDate);
		if (eligA.threeMonthsPassed !== eligB.threeMonthsPassed) return eligA.threeMonthsPassed ? -1 : 1;
		const aApproved = a.status === "APPROVED" ? 1 : 0;
		const bApproved = b.status === "APPROVED" ? 1 : 0;
		if (aApproved !== bApproved) return bApproved - aApproved;
		if (eligA.threeMonthsPassed && eligB.threeMonthsPassed) {
			const aDays = eligA.daysSinceLast ?? 0;
			const bDays = eligB.daysSinceLast ?? 0;
			if (aDays !== bDays) return bDays - aDays;
		}
		return eligA.remainingDays - eligB.remainingDays;
	});
	const eligibleResultCount = filteredDonors.filter((d) => getThreeMonthEligibility(d.lastDonationDate).threeMonthsPassed).length;
	const hasPerm = (perm) => adminUser.role === "OWNER" || adminUser.email.toLowerCase() === "nesarabadblooddonorclub2017@gmail.com" || adminUser.permissions.includes(perm);
	const handlePublishFacebook = async (reqItem) => {
		if (!user) return;
		const shareText = formatBloodRequestShareText(reqItem);
		try {
			const idToken = await user.getIdToken();
			const data = await (await fetch("/api/facebook/publish-request", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${idToken}`,
					...adminOtpToken ? { "x-admin-otp-token": adminOtpToken } : {}
				},
				body: JSON.stringify({ message: shareText })
			})).json();
			if (data.ok && data.postId) {
				await adminUpdateBloodRequest({
					requestId: reqItem.id,
					requestCode: reqItem.requestCode,
					updates: {
						fbPublished: true,
						fbPostId: data.postId,
						status: "APPROVED"
					},
					adminUid: adminUser.uid,
					adminName: adminUser.displayName,
					action: "FACEBOOK_PUBLISH_SUCCESS"
				});
				await loadAllAdminData();
				showToast("ফেসবুকে প্রকাশিত", `পোস্ট আইডি: ${data.postId}`);
			} else {
				await navigator.clipboard?.writeText(shareText);
				showToast("কপি করা হয়েছে", data.message || data.error || "পোস্ট টেক্সট কপি করা হয়েছে — এখন অফিশিয়াল গ্রুপ বা পেজে পেস্ট করুন।");
			}
		} catch {
			await navigator.clipboard?.writeText(shareText);
			showToast("টেক্সট কপি হয়েছে", "অফিশিয়াল ফেসবুক গ্রুপ বা পেজে শেয়ার করুন।");
		}
	};
	const handleManualCreateDonor = async (e) => {
		e.preventDefault();
		if (!isValidBdMobile(mMobile)) {
			showToast("ত্রুটি", "সঠিক ১১ ডিজিটের মোবাইল নম্বর লিখুন (যেমন: 017XXXXXXXX)।");
			return;
		}
		try {
			await adminCreateDonor({
				fullName: mName,
				bloodGroup: mGroup,
				mobile: mMobile,
				address: mAddress,
				dateOfBirth: "",
				lastDonationDate: mLastDate,
				previousDonationsCount: Number(mCount) || 0,
				adminUid: adminUser.uid,
				adminName: adminUser.displayName
			});
			setMName("");
			setMMobile("");
			setMAddress("");
			setMLastDate("");
			setMCount("0");
			setShowManualDonorForm(false);
			await loadAllAdminData();
			showToast("সফল", "ম্যানুয়াল রক্তদাতা নিবন্ধিত ও অনুমোদিত হয়েছে।");
		} catch (err) {
			showToast("ত্রুটি", err instanceof Error ? err.message : "নিবন্ধন ব্যর্থ");
		}
	};
	const handleRequestStatusUpdate = async (req, newStatus) => {
		try {
			await adminUpdateBloodRequest({
				requestId: req.id,
				requestCode: req.requestCode,
				updates: { status: newStatus },
				adminUid: adminUser.uid,
				adminName: adminUser.displayName,
				action: `BLOOD_REQUEST_${newStatus}`
			});
			setBloodRequests((prev) => prev.map((item) => item.id === req.id ? {
				...item,
				status: newStatus,
				updatedAt: (/* @__PURE__ */ new Date()).toISOString()
			} : item));
			if (newStatus === "APPROVED") {
				await notifyBloodRequestApproved({
					request: req,
					adminUid: adminUser.uid,
					adminName: adminUser.displayName
				});
				showToast("অনুমোদিত হয়েছে", `${req.requestCode} আবেদনটি এপ্রুভ হয়েছে এবং আবেদনকারীর কাছে নোটিফিকেশন পাঠানো হয়েছে।`);
			} else if (newStatus === "FULFILLED") showToast("সম্পন্ন", `${req.requestCode} আবেদনটি সম্পন্ন হিসেবে চিহ্নিত হয়েছে।`);
			else if (newStatus === "REJECTED") showToast("বাতিল", `${req.requestCode} আবেদনটি বাতিল করা হয়েছে।`);
			loadAllAdminData();
		} catch (err) {
			showToast("ত্রুটি", err instanceof Error ? err.message : "আপডেট করা যায়নি");
		}
	};
	const currentDeviceId = getOrCreateAdminDeviceId();
	const filteredBloodRequests = requestStatusFilter === "ALL" ? bloodRequests : bloodRequests.filter((r) => r.status === requestStatusFilter);
	const tabs = [
		{
			id: "overview",
			label: "ওভারভিউ ও অ্যানালিটিক্স",
			visible: true
		},
		{
			id: "donors",
			label: "রক্তদাতা ডিরেক্টরি",
			visible: hasPerm("donors")
		},
		{
			id: "requests",
			label: pendingRequestsCount > 0 ? `রক্তের আবেদন (${pendingRequestsCount})` : "রক্তের আবেদন",
			visible: hasPerm("requests")
		},
		{
			id: "sliders",
			label: "হোম স্লাইডার",
			visible: hasPerm("gallery")
		},
		{
			id: "committee",
			label: "কমিটি",
			visible: hasPerm("committee")
		},
		{
			id: "activities",
			label: "কার্যক্রম ও গ্যালারি",
			visible: hasPerm("activities")
		},
		{
			id: "emergency",
			label: "জরুরি নম্বর",
			visible: hasPerm("emergency")
		},
		{
			id: "faqs",
			label: "প্রশ্নোত্তর ও ব্লগ",
			visible: hasPerm("activities")
		},
		{
			id: "notifications",
			label: "নোটিফিকেশন",
			visible: hasPerm("notifications")
		},
		{
			id: "logs",
			label: "অ্যাক্টিভিটি লগ",
			visible: hasPerm("logs")
		},
		{
			id: "devices",
			label: "বর্তমান ডিভাইস",
			visible: true
		},
		{
			id: "app-update",
			label: "অ্যাপ আপডেট",
			visible: true
		}
	];
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "min-h-screen bg-slate-50",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
				className: "sticky top-0 z-30 border-b border-slate-200 bg-white px-4 sm:px-6 header-safe pb-3.5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("img", {
							src: NBDC_LOGO_PATH,
							alt: "NBDC",
							className: "h-9 w-9 rounded-full border border-slate-200 object-cover"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
							className: "text-base font-bold text-slate-900",
							children: "NBDC অ্যাডমিন ড্যাশবোর্ড"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-xs text-slate-500",
							children: [
								adminUser.displayName,
								" · ",
								adminUser.role,
								" · v",
								"1.5"
							]
						})] })]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => {
									setPassError("");
									setPassMessage("");
									setPasswordModalOpen(true);
								},
								className: "inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(KeyRound, { className: "h-3.5 w-3.5 text-red-700" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "পাসওয়ার্ড / ফরগেট" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: loadAllAdminData,
								className: "rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer",
								children: dataLoading ? "রিফ্রেশ হচ্ছে..." : "তথ্য রিফ্রেশ"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: onExitAdmin,
								className: "rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer",
								children: "পাবলিক অ্যাপ"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: logout,
								className: "inline-flex items-center gap-1 rounded-xl bg-red-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-800 cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(LogOut, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "লগআউট" })]
							})
						]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "mx-auto max-w-7xl mt-3 flex gap-1.5 overflow-x-auto pb-1",
					children: tabs.filter((t) => t.visible).map((t) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => setTab(t.id),
						className: `rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition cursor-pointer ${tab === t.id ? "bg-red-700 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`,
						children: t.label
					}, t.id))
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("main", {
				className: "mx-auto max-w-7xl p-4 sm:p-6 space-y-6",
				children: [
					unreadAlerts.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-2xl border-2 border-emerald-500 bg-emerald-50 p-4 sm:p-5 space-y-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-700 text-white shrink-0",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(BellRing, { className: "h-5 w-5" })
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
									className: "text-sm sm:text-base font-bold text-emerald-950",
									children: [
										"৩ মাস পূর্ণ হওয়া রক্তদাতা নোটিফিকেশন (",
										unreadAlerts.length,
										"টি নতুন)"
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-emerald-800",
									children: "নিচের রক্তদাতাদের সর্বশেষ রক্তদানের ৩ মাস পূর্ণ হয়েছে এবং ডোনার সার্চে তারা সবার উপরে অবস্থান করছেন।"
								})] })]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => {
									setFilterEligibility("ELIGIBLE");
									setTab("donors");
								},
								className: "rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800 cursor-pointer",
								children: "সকল প্রস্তুত রক্তদাতা দেখুন"
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "space-y-2",
							children: unreadAlerts.slice(0, 5).map((alert) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-xl border border-emerald-200 bg-white p-3 flex flex-wrap items-center justify-between gap-3 text-xs",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "font-bold text-slate-900",
									children: alert.title
								}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-slate-600 mt-0.5",
									children: alert.message
								})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-2 shrink-0",
									children: [
										alert.mobile && /* @__PURE__ */ import_jsx_runtime.jsxs("a", {
											href: formatTelHref(alert.mobile),
											className: "inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-2.5 py-1 font-semibold text-white hover:bg-emerald-800",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(Phone, { className: "h-3 w-3" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "কল" })]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("button", {
											type: "button",
											onClick: () => {
												setSearchText(alert.mobile || alert.donorName);
												setFilterEligibility("ALL");
												setTab("donors");
											},
											className: "rounded-lg border border-emerald-300 px-2.5 py-1 font-semibold text-emerald-800 hover:bg-emerald-50 cursor-pointer",
											children: "খুঁজুন"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("button", {
											type: "button",
											onClick: async () => {
												try {
													await markAdminNotificationRead(alert.id);
													setAdminAlerts((prev) => prev.map((a) => a.id === alert.id ? {
														...a,
														read: true
													} : a));
												} catch (err) {
													showToast("ত্রুটি", err instanceof Error ? err.message : "আপডেট করা যায়নি");
												}
											},
											className: "rounded-lg bg-slate-100 px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-200 cursor-pointer",
											children: "পঠিত"
										})
									]
								})]
							}, alert.id))
						})]
					}),
					tab === "overview" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-6",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "grid grid-cols-2 md:grid-cols-4 gap-4",
								children: [
									{
										label: "মোট নিবন্ধিত রক্তদাতা",
										val: donors.length
									},
									{
										label: "অনুমোদিত রক্তদাতা",
										val: approvedDonors.length
									},
									{
										label: "অপেক্ষমাণ রক্তদাতা (Pending)",
										val: pendingDonors.length
									},
									{
										label: "প্রত্যাখ্যাত রক্তদাতা",
										val: rejectedDonors.length
									},
									{
										label: "মোট রক্তের আবেদন",
										val: bloodRequests.length
									},
									{
										label: "অনুমোদিত রক্তের আবেদন",
										val: approvedRequestsCount
									},
									{
										label: "অপেক্ষমাণ রক্তের আবেদন",
										val: pendingRequestsCount
									},
									{
										label: "আজকের / মাসিক / মোট ভিজিটর",
										val: `${dailyVisitors} / ${monthlyVisitors} / ${totalVisitors}`
									}
								].map((kpi) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "rounded-2xl border border-slate-200 bg-white p-5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-slate-500",
										children: kpi.label
									}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "mt-2 text-2xl font-bold text-slate-900 tabular-nums",
										children: kpi.val
									})]
								}, kpi.label))
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "rounded-2xl border border-slate-200 bg-white p-6",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex items-center justify-between gap-2",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
												className: "text-base font-bold text-slate-900 flex items-center gap-2",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(ChartColumn, { className: "h-5 w-5 text-emerald-700" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "গত ১৪ দিনের ইউনিক ভিজিটর প্রবণতা" })]
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
												className: "text-xs text-slate-500 tabular-nums",
												children: ["আজ: ", dailyVisitors]
											})]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "mt-6 flex items-end justify-between gap-1.5 h-44 pt-4 border-b border-slate-200",
											children: last14Days.map((day) => {
												const heightPct = Math.max(day.count > 0 ? 10 : 3, Math.round(day.count / maxDailyVisitorCount * 100));
												return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "flex-1 flex flex-col items-center justify-end h-full group",
													title: `${day.date}: ${day.count} জন`,
													children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
														className: "text-[10px] font-semibold text-slate-600 tabular-nums mb-1",
														children: day.count > 0 ? day.count : ""
													}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
														className: "w-full max-w-[20px] rounded-t-md bg-emerald-700 transition-all group-hover:bg-emerald-800",
														style: { height: `${heightPct}%` }
													})]
												}, day.date);
											})
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "mt-2 flex items-center justify-between gap-1 text-[10px] text-slate-500 font-mono tabular-nums",
											children: last14Days.map((day, i) => /* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "flex-1 text-center truncate",
												children: i % 2 === 0 || i === 13 ? day.shortLabel : ""
											}, day.date))
										})
									]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "rounded-2xl border border-slate-200 bg-white p-6",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
										className: "text-base font-bold text-slate-900 flex items-center gap-2",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Activity, { className: "h-5 w-5 text-red-700" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "রক্তের আবেদনের অবস্থাভিত্তিক বিশ্লেষণ" })]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "mt-5 space-y-4",
										children: requestStatusBreakdown.map((item) => {
											const pct = bloodRequests.length > 0 ? Math.round(item.count / bloodRequests.length * 100) : 0;
											return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "space-y-1.5",
												children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "flex items-center justify-between text-xs font-semibold text-slate-700",
													children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: item.label }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
														className: "font-mono tabular-nums",
														children: [
															item.count,
															" (",
															pct,
															"%)"
														]
													})]
												}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
													className: "h-3 w-full rounded-full bg-slate-100 overflow-hidden",
													children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
														className: `h-full rounded-full ${item.barClass}`,
														style: { width: `${item.count / maxReqBreakdownCount * 100}%` }
													})
												})]
											}, item.label);
										})
									})]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "rounded-2xl border border-slate-200 bg-white p-6",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
										className: "text-base font-bold text-slate-900 flex items-center gap-2",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(ChartColumn, { className: "h-5 w-5 text-red-700" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "অনুমোদিত রক্তদাতা গ্রুপভিত্তিক পরিসংখ্যান" })]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "mt-5 space-y-3",
										children: bloodGroupCounts.map((b) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex items-center gap-3 text-sm",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "w-10 font-bold text-slate-800",
													children: b.group
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("div", {
													className: "flex-1 h-3 rounded-full bg-slate-100 overflow-hidden",
													children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
														className: "h-full rounded-full bg-red-700",
														style: { width: `${b.count / maxBgCount * 100}%` }
													})
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "w-10 text-right font-mono font-semibold text-slate-700 tabular-nums",
													children: b.count
												})
											]
										}, b.group))
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "rounded-2xl border border-slate-200 bg-white p-6 space-y-4",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "flex items-center justify-between",
											children: /* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
												className: "text-base font-bold text-slate-900 flex items-center gap-2",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(Activity, { className: "h-5 w-5 text-emerald-700" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "অ্যাডমিন পরিচিতি ও সাম্প্রতিক কার্যক্রম" })]
											})
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
												type: "text",
												value: displayNameDraft,
												onChange: (e) => setDisplayNameDraft(e.target.value),
												placeholder: "অ্যাডমিনের প্রদর্শিত নাম",
												className: "flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
												type: "button",
												onClick: async () => {
													if (!displayNameDraft.trim()) return;
													try {
														await updateAdminDisplayName(adminUser.uid, displayNameDraft);
														setAdminUser({
															...adminUser,
															displayName: displayNameDraft.trim()
														});
														showToast("আপডেট হয়েছে", "অ্যাডমিন নাম সংরক্ষিত হয়েছে।");
													} catch (err) {
														showToast("ত্রুটি", err instanceof Error ? err.message : "নাম সংরক্ষণ হয়নি");
													}
												},
												className: "rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer",
												children: "নাম সেভ করুন"
											})]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "divide-y divide-slate-100",
											children: [logs.slice(0, 6).map((l) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "py-2.5 text-xs",
												children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
													className: "font-bold text-slate-900",
													children: [
														l.adminDisplayName,
														" · ",
														l.action
													]
												}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
													className: "text-slate-600",
													children: l.details
												})]
											}, l.id)), logs.length === 0 && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "py-4 text-xs text-slate-500",
												children: "এখনো কোনো কার্যক্রম লগ নেই।"
											})]
										})
									]
								})]
							})
						]
					}),
					tab === "donors" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-6",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-2xl border border-slate-200 bg-white p-6 space-y-4",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex flex-wrap items-center justify-between gap-3",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
											className: "text-lg font-bold text-slate-900",
											children: "রক্তদাতা ডিরেক্টরি ও স্মার্ট অনুসন্ধান (শুধুমাত্র অ্যাডমিন)"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "text-xs text-slate-500",
											children: "৩ মাসের বিরতি শুধুমাত্র প্রশাসনিক ট্র্যাকিং সূচক; চূড়ান্ত চিকিৎসাগত যোগ্যতা স্বাস্থ্যকর্মী দ্বারা যাচাইযোগ্য।"
										})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "button",
											onClick: () => setShowManualDonorForm(!showManualDonorForm),
											className: "inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 cursor-pointer",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(UserPlus, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "ম্যানুয়াল রক্তদাতা যুক্ত করুন" })]
										})]
									}),
									showManualDonorForm && /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
										onSubmit: handleManualCreateDonor,
										className: "rounded-xl border border-slate-200 bg-slate-50 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
												className: "block text-xs font-semibold text-slate-700 mb-1",
												children: "পূর্ণ নাম *"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
												type: "text",
												required: true,
												value: mName,
												onChange: (e) => setMName(e.target.value),
												placeholder: "পূর্ণ নাম লিখুন",
												className: "w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
											})] }),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
												className: "block text-xs font-semibold text-slate-700 mb-1",
												children: "রক্তের গ্রুপ *"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("select", {
												value: mGroup,
												onChange: (e) => setMGroup(e.target.value),
												className: "w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm",
												children: BLOOD_GROUPS.map((bg) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
													value: bg,
													children: bg
												}, bg))
											})] }),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
												className: "block text-xs font-semibold text-slate-700 mb-1",
												children: "মোবাইল নম্বর *"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
												type: "tel",
												inputMode: "tel",
												required: true,
												value: mMobile,
												onChange: (e) => setMMobile(e.target.value),
												placeholder: "01XXXXXXXXX",
												className: "w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm tabular-nums"
											})] }),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
												className: "block text-xs font-semibold text-slate-700 mb-1",
												children: "ঠিকানা / ইউনিয়ন *"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
												type: "text",
												required: true,
												value: mAddress,
												onChange: (e) => setMAddress(e.target.value),
												placeholder: "গ্রাম / ইউনিয়ন / নেছারাবাদ",
												className: "w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
											})] }),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
												/* @__PURE__ */ import_jsx_runtime.jsx("label", {
													className: "block text-xs font-semibold text-slate-700 mb-1",
													children: "সর্বশেষ রক্তদানের তারিখ"
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("input", {
													type: "date",
													value: mLastDate,
													onChange: (e) => setMLastDate(e.target.value),
													placeholder: "সর্বশেষ রক্তদানের তারিখ",
													"aria-label": "সর্বশেষ রক্তদানের তারিখ",
													className: "w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("p", {
													className: "mt-1 text-[11px] text-slate-500",
													children: "হিন্ট: সর্বশেষ রক্তদানের তারিখ (ঐচ্ছিক)"
												})
											] }),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
												className: "block text-xs font-semibold text-slate-700 mb-1",
												children: "মোট রক্তদান সংখ্যা"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
												type: "number",
												min: 0,
												value: mCount,
												onChange: (e) => setMCount(e.target.value),
												placeholder: "যেমন: 0 বা 3",
												className: "w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm tabular-nums"
											})] }),
											/* @__PURE__ */ import_jsx_runtime.jsx("button", {
												type: "submit",
												className: "sm:col-span-2 lg:col-span-3 rounded-xl bg-red-700 py-2.5 text-sm font-bold text-white hover:bg-red-800 cursor-pointer",
												children: "রক্তদাতা সংরক্ষণ ও অনুমোদন করুন"
											})
										]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "relative",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "h-4 w-4 text-slate-400 absolute left-3 top-3" }), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
													type: "text",
													value: searchText,
													onChange: (e) => setSearchText(e.target.value),
													placeholder: "নাম, ঠিকানা বা মোবাইল খুঁজুন...",
													className: "w-full rounded-xl border border-slate-300 pl-9 pr-3 py-2 text-sm"
												})]
											}),
											/* @__PURE__ */ import_jsx_runtime.jsxs("select", {
												value: filterGroup,
												onChange: (e) => setFilterGroup(e.target.value),
												className: "rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx("option", {
													value: "ALL",
													children: "সকল রক্তের গ্রুপ"
												}), BLOOD_GROUPS.map((bg) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
													value: bg,
													children: bg
												}, bg))]
											}),
											/* @__PURE__ */ import_jsx_runtime.jsxs("select", {
												value: filterStatus,
												onChange: (e) => setFilterStatus(e.target.value),
												className: "rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm",
												children: [
													/* @__PURE__ */ import_jsx_runtime.jsx("option", {
														value: "ALL",
														children: "সকল স্ট্যাটাস"
													}),
													/* @__PURE__ */ import_jsx_runtime.jsx("option", {
														value: "APPROVED",
														children: "APPROVED"
													}),
													/* @__PURE__ */ import_jsx_runtime.jsx("option", {
														value: "PENDING",
														children: "PENDING"
													}),
													/* @__PURE__ */ import_jsx_runtime.jsx("option", {
														value: "REJECTED",
														children: "REJECTED"
													}),
													/* @__PURE__ */ import_jsx_runtime.jsx("option", {
														value: "SUSPENDED",
														children: "SUSPENDED"
													})
												]
											}),
											/* @__PURE__ */ import_jsx_runtime.jsxs("select", {
												value: filterEligibility,
												onChange: (e) => setFilterEligibility(e.target.value),
												className: "rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm",
												children: [
													/* @__PURE__ */ import_jsx_runtime.jsx("option", {
														value: "ALL",
														children: "সকল ট্র্যাকিং অবস্থা"
													}),
													/* @__PURE__ */ import_jsx_runtime.jsx("option", {
														value: "ELIGIBLE",
														children: "৩+ মাস অতিক্রান্ত"
													}),
													/* @__PURE__ */ import_jsx_runtime.jsx("option", {
														value: "WAIT",
														children: "৩ মাস পূর্ণ হয়নি"
													})
												]
											})
										]
									})
								]
							}),
							donationUpdates.some((u) => u.status === "PENDING") && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-2xl border border-amber-200 bg-amber-50 p-5 space-y-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
									className: "text-sm font-bold text-amber-950",
									children: "অপেক্ষমাণ রক্তদানের ইতিহাস আপডেট অনুরোধসমূহ"
								}), donationUpdates.filter((u) => u.status === "PENDING").map((u) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "rounded-xl bg-white border border-amber-200 p-3.5 flex flex-wrap items-center justify-between gap-3 text-sm",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "font-bold text-slate-900",
										children: [
											u.donorName,
											" (",
											u.bloodGroup,
											") — ",
											u.donationDate
										]
									}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
										className: "text-xs text-slate-600",
										children: u.location
									})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex gap-2",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
											type: "button",
											onClick: async () => {
												try {
													await adminModerateDonationUpdate({
														request: u,
														decision: "APPROVED",
														adminUid: adminUser.uid,
														adminName: adminUser.displayName
													});
													await loadAllAdminData();
													showToast("অনুমোদিত", "রক্তদানের ইতিহাস আপডেট করা হয়েছে।");
												} catch (err) {
													showToast("ত্রুটি", err instanceof Error ? err.message : "অনুমোদন ব্যর্থ হয়েছে।");
												}
											},
											className: "rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer",
											children: "অনুমোদন"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
											type: "button",
											onClick: async () => {
												try {
													await adminModerateDonationUpdate({
														request: u,
														decision: "REJECTED",
														adminUid: adminUser.uid,
														adminName: adminUser.displayName
													});
													await loadAllAdminData();
													showToast("বাতিল", "রক্তদানের আপডেট অনুরোধ বাতিল করা হয়েছে।");
												} catch (err) {
													showToast("ত্রুটি", err instanceof Error ? err.message : "বাতিল করা যায়নি।");
												}
											},
											className: "rounded-lg bg-red-700 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer",
											children: "বাতিল"
										})]
									})]
								}, u.id))]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-900 flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
									"মোট পাওয়া গেছে: ",
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
										className: "tabular-nums",
										children: filteredDonors.length
									}),
									" জন · ৩+ মাস পূর্ণ / রক্তদানে প্রস্তুত:",
									" ",
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
										className: "tabular-nums text-emerald-700",
										children: eligibleResultCount
									}),
									" জন"
								] }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "font-semibold",
									children: "স্বয়ংক্রিয়ভাবে ৩+ মাস পূর্ণ হওয়া রক্তদাতারা তালিকার সবার উপরে প্রদর্শিত হচ্ছে"
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-3",
								children: [filteredDonors.map((d) => {
									const elig = getThreeMonthEligibility(d.lastDonationDate);
									return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: `rounded-2xl border bg-white p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 ${elig.threeMonthsPassed && d.status === "APPROVED" ? "border-emerald-300" : "border-slate-200"}`,
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "space-y-1",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "flex flex-wrap items-center gap-2 text-xs text-slate-500",
													children: [
														/* @__PURE__ */ import_jsx_runtime.jsx("span", {
															className: "font-bold text-red-700 text-sm",
															children: d.bloodGroup
														}),
														/* @__PURE__ */ import_jsx_runtime.jsx("span", {
															"aria-hidden": "true",
															children: "·"
														}),
														/* @__PURE__ */ import_jsx_runtime.jsx("span", {
															className: "font-mono",
															children: d.donorCode
														}),
														/* @__PURE__ */ import_jsx_runtime.jsx("span", {
															"aria-hidden": "true",
															children: "·"
														}),
														/* @__PURE__ */ import_jsx_runtime.jsx("span", {
															className: "font-semibold text-slate-700",
															children: d.status
														}),
														/* @__PURE__ */ import_jsx_runtime.jsx("span", {
															"aria-hidden": "true",
															children: "·"
														}),
														/* @__PURE__ */ import_jsx_runtime.jsx("span", {
															className: `rounded-md px-2 py-0.5 text-[11px] font-bold ${elig.threeMonthsPassed ? "bg-emerald-50 text-emerald-800 border border-emerald-200" : "bg-amber-50 text-amber-800 border border-amber-200"}`,
															children: elig.threeMonthsPassed ? elig.daysSinceLast !== null ? `৩ মাস পূর্ণ (${elig.daysSinceLast} দিন)` : "রক্তদানে প্রস্তুত" : `${elig.remainingDays} দিন বাকি`
														})
													]
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
													className: "text-base font-bold text-slate-900",
													children: d.fullName
												}),
												/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
													className: "text-sm text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-1",
													children: [
														/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "মোবাইল:" }),
														/* @__PURE__ */ import_jsx_runtime.jsxs("a", {
															href: formatTelHref(d.mobile),
															className: "inline-flex items-center gap-1 font-mono font-bold text-emerald-700 hover:underline tabular-nums",
															title: "কল করতে ক্লিক করুন",
															children: [/* @__PURE__ */ import_jsx_runtime.jsx(Phone, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: d.mobile })]
														}),
														/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["· ঠিকানা: ", d.address] })
													]
												}),
												/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
													className: "text-xs text-slate-500 tabular-nums",
													children: [
														"মোট দান: ",
														d.previousDonationsCount,
														" · সর্বশেষ: ",
														d.lastDonationDate || "নেই",
														" · ",
														elig.labelBn
													]
												})
											]
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
													type: "button",
													onClick: () => {
														setSelectedDonor(d);
														setEditFullName(d.fullName);
														setEditBloodGroup(d.bloodGroup);
														setEditAddress(d.address);
														setEditDob(d.dateOfBirth || "");
														setEditLastDate(d.lastDonationDate || "");
														setEditCount(String(d.previousDonationsCount));
													},
													className: "inline-flex items-center gap-1 rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer",
													children: [/* @__PURE__ */ import_jsx_runtime.jsx(PenLine, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "সম্পূর্ণ তথ্য ও এডিট" })]
												}),
												d.status !== "APPROVED" && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
													type: "button",
													onClick: async () => {
														try {
															await adminUpdateDonorStatus({
																donor: d,
																status: "APPROVED",
																adminUid: adminUser.uid,
																adminName: adminUser.displayName
															});
															await loadAllAdminData();
															showToast("অনুমোদিত", `${d.fullName}-এর অ্যাকাউন্ট অনুমোদিত হয়েছে।`);
														} catch (err) {
															showToast("ত্রুটি", err instanceof Error ? err.message : "আপডেট ব্যর্থ হয়েছে।");
														}
													},
													className: "inline-flex items-center gap-1 rounded-xl bg-emerald-700 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-800 cursor-pointer",
													children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: d.status === "SUSPENDED" || d.status === "REJECTED" ? "পুনরায় সক্রিয় করুন (Reactivate)" : "অনুমোদন (Approve)" })]
												}),
												d.status === "PENDING" && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
													type: "button",
													onClick: async () => {
														try {
															await adminUpdateDonorStatus({
																donor: d,
																status: "REJECTED",
																adminUid: adminUser.uid,
																adminName: adminUser.displayName
															});
															await loadAllAdminData();
															showToast("প্রত্যাখ্যাত", `${d.fullName}-এর আবেদন প্রত্যাখ্যান করা হয়েছে।`);
														} catch (err) {
															showToast("ত্রুটি", err instanceof Error ? err.message : "আপডেট ব্যর্থ হয়েছে।");
														}
													},
													className: "rounded-xl bg-red-700 px-3 py-2 text-xs font-semibold text-white hover:bg-red-800 cursor-pointer",
													children: "প্রত্যাখ্যান"
												}),
												d.status === "APPROVED" && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
													type: "button",
													onClick: async () => {
														try {
															await adminUpdateDonorStatus({
																donor: d,
																status: "SUSPENDED",
																adminUid: adminUser.uid,
																adminName: adminUser.displayName
															});
															await loadAllAdminData();
															showToast("স্থগিত", `${d.fullName}-এর অ্যাকাউন্ট স্থগিত করা হয়েছে।`);
														} catch (err) {
															showToast("ত্রুটি", err instanceof Error ? err.message : "আপডেট ব্যর্থ হয়েছে।");
														}
													},
													className: "rounded-xl border border-red-300 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 cursor-pointer",
													children: "স্থগিত (Suspend)"
												})
											]
										})]
									}, d.id);
								}), filteredDonors.length === 0 && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500",
									children: "কোনো রক্তদাতা পাওয়া যায়নি।"
								})]
							})
						]
					}),
					tab === "requests" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-white p-3",
								children: [
									{
										key: "PENDING",
										label: `পেন্ডিং (${pendingRequestsCount})`
									},
									{
										key: "APPROVED",
										label: `এপ্রুভড (${approvedRequestsCount})`
									},
									{
										key: "FULFILLED",
										label: `সম্পন্ন (${fulfilledRequestsCount})`
									},
									{
										key: "REJECTED",
										label: `বাতিল (${rejectedRequestsCount})`
									},
									{
										key: "ALL",
										label: `সকল (${bloodRequests.length})`
									}
								].map((st) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => setRequestStatusFilter(st.key),
									className: `rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${requestStatusFilter === st.key ? "bg-red-700 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`,
									children: st.label
								}, st.key))
							}),
							filteredBloodRequests.map((req) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-2xl border border-slate-200 bg-white p-6 space-y-4",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex flex-wrap items-start justify-between gap-3",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex flex-wrap items-center gap-2 text-xs text-slate-500 font-mono",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: req.requestCode }),
												/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: `rounded-md px-2 py-0.5 text-[11px] font-bold ${req.status === "APPROVED" ? "bg-emerald-50 text-emerald-800 border border-emerald-200" : req.status === "PENDING" ? "bg-amber-50 text-amber-800 border border-amber-200" : req.status === "FULFILLED" ? "bg-slate-100 text-slate-800 border border-slate-300" : "bg-red-50 text-red-800 border border-red-200"}`,
													children: req.status === "PENDING" ? "পেন্ডিং" : req.status === "APPROVED" ? "এপ্রুভড" : req.status === "FULFILLED" ? "সম্পন্ন" : "বাতিল"
												}),
												/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
													"তারিখ: ",
													req.donationDate,
													" (",
													req.donationTime,
													")"
												] })
											]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
											className: "mt-1.5 text-lg font-bold text-slate-900",
											children: [
												"রক্তের গ্রুপ: ",
												/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "text-red-700",
													children: req.bloodGroup
												}),
												" — ",
												req.patientProblem
											]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
											className: "mt-1 text-sm text-slate-600",
											children: [
												"পরিমাণ: ",
												req.bloodAmount,
												" · হিমোগ্লোবিন: ",
												req.hemoglobin || "নেই",
												" · স্থান: ",
												req.donationLocation
											]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
											className: "mt-1 text-sm font-semibold text-slate-900 tabular-nums flex items-center gap-1.5",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "যোগাযোগ:" }), /* @__PURE__ */ import_jsx_runtime.jsxs("a", {
												href: formatTelHref(req.contactNumber),
												className: "inline-flex items-center gap-1 font-mono font-bold text-emerald-700 hover:underline",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(Phone, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: req.contactNumber })]
											})]
										})
									] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex flex-wrap gap-2",
										children: [
											req.status !== "APPROVED" && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
												type: "button",
												onClick: () => handleRequestStatusUpdate(req, "APPROVED"),
												className: "rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800 cursor-pointer",
												children: "অনুমোদন (Approve)"
											}),
											req.status !== "FULFILLED" && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
												type: "button",
												onClick: () => handleRequestStatusUpdate(req, "FULFILLED"),
												className: "rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer",
												children: "সম্পন্ন"
											}),
											req.status !== "REJECTED" && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
												type: "button",
												onClick: () => handleRequestStatusUpdate(req, "REJECTED"),
												className: "rounded-xl border border-red-300 px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 cursor-pointer",
												children: "বাতিল"
											})
										]
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "button",
											onClick: () => handlePublishFacebook(req),
											className: "inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 cursor-pointer",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(Share2, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: req.fbPublished ? "ফেসবুকে প্রকাশিত হয়েছে" : "Facebook পেজে প্রকাশ / শেয়ার" })]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "button",
											onClick: async () => {
												try {
													await navigator.clipboard.writeText(formatBloodRequestShareText(req));
													showToast("কপি হয়েছে", "ফেসবুকে শেয়ারের বার্তা কপি করা হয়েছে।");
												} catch {
													showToast("ত্রুটি", "বার্তা কপি করা যায়নি, আবার চেষ্টা করুন।");
												}
											},
											className: "inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 cursor-pointer",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(ClipboardCopy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "বার্তা কপি করুন" })]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("a", {
											href: "https://www.facebook.com/share/g/1FGAdmvQPX/",
											target: "_blank",
											rel: "noopener noreferrer",
											className: "inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline ml-2",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(ExternalLink, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "NBDC গ্রুপ" })]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("a", {
											href: "https://www.facebook.com/share/1FnEY8yJ7Y/",
											target: "_blank",
											rel: "noopener noreferrer",
											className: "inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline ml-2",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(ExternalLink, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "NBDC পেজ" })]
										})
									]
								})]
							}, req.id)),
							filteredBloodRequests.length === 0 && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500",
								children: requestStatusFilter === "PENDING" ? "এই মুহূর্তে কোনো অপেক্ষমাণ (পেন্ডিং) রক্তের আবেদন নেই।" : "এই তালিকায় কোনো রক্তের আবেদন নেই।"
							})
						]
					}),
					(tab === "sliders" || tab === "committee" || tab === "activities" || tab === "emergency" || tab === "faqs" || tab === "notifications") && /* @__PURE__ */ import_jsx_runtime.jsx(AdminContentManagers, { tab }),
					tab === "logs" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-2xl border border-slate-200 bg-white p-6",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
							className: "text-lg font-bold text-slate-900 flex items-center gap-2 mb-4",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(History, { className: "h-5 w-5 text-red-700" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "অ্যাডমিন অ্যাক্টিভিটি অডিট লগ (অপরিবর্তনীয়)" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ import_jsx_runtime.jsxs("table", {
								className: "w-full text-left text-xs",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("thead", { children: /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
									className: "border-b border-slate-200 text-slate-500",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("th", {
											className: "py-2.5 pr-4",
											children: "সময়"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("th", {
											className: "py-2.5 pr-4",
											children: "অ্যাডমিন নাম"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("th", {
											className: "py-2.5 pr-4",
											children: "কার্যক্রম"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("th", {
											className: "py-2.5 pr-4",
											children: "রেকর্ড আইডি"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("th", {
											className: "py-2.5",
											children: "বিস্তারিত"
										})
									]
								}) }), /* @__PURE__ */ import_jsx_runtime.jsx("tbody", {
									className: "divide-y divide-slate-100",
									children: logs.map((l) => /* @__PURE__ */ import_jsx_runtime.jsxs("tr", { children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("td", {
											className: "py-2.5 pr-4 font-mono tabular-nums text-slate-600 whitespace-nowrap",
											children: new Date(l.timestamp).toLocaleString("bn-BD")
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("td", {
											className: "py-2.5 pr-4 font-semibold text-slate-900",
											children: l.adminDisplayName
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("td", {
											className: "py-2.5 pr-4 font-mono text-red-700",
											children: l.action
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("td", {
											className: "py-2.5 pr-4 font-mono text-slate-500",
											children: l.targetId
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("td", {
											className: "py-2.5 text-slate-700",
											children: l.details
										})
									] }, l.id))
								})]
							})
						})]
					}),
					tab === "devices" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "rounded-2xl border border-slate-200 bg-white p-6",
							children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h2", {
									className: "text-lg font-bold text-slate-900 flex items-center gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Smartphone, { className: "h-5 w-5 text-red-700" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "বর্তমান ডিভাইসসমূহ (Admin Devices)" })]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "mt-1 text-xs text-slate-600",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: adminUser.email }), " জিমেইল দিয়ে লগইন করা সকল ডিভাইস ও ফোনের মডেল এখানে দেখাবে। যেকোনো ডিভাইসের নাম আপনি কাস্টমাইজ করে সেভ করতে পারবেন।"]
								})] }), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: loadAllAdminData,
									className: "rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer",
									children: "রিফ্রেশ করুন"
								})]
							})
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-3",
							children: [devicesList.map((dev, idx) => {
								const devKey = dev.deviceId || `dev_${idx}`;
								const isCurrent = dev.deviceId === currentDeviceId;
								const isEditing = editingDeviceId === devKey;
								const displayLabel = dev.customName?.trim() || dev.model || dev.deviceType || "Unknown Device";
								const isPending = dev.approved === false;
								return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: `rounded-2xl border bg-white p-5 space-y-3 ${isPending ? "border-amber-400 bg-amber-50/40" : isCurrent ? "border-emerald-400" : "border-slate-200"}`,
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex flex-wrap items-start justify-between gap-3",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex items-start gap-3",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
												className: `flex h-10 w-10 items-center justify-center rounded-xl shrink-0 ${isPending ? "bg-amber-100 text-amber-800" : "bg-red-50 text-red-700"}`,
												children: /* @__PURE__ */ import_jsx_runtime.jsx(Smartphone, { className: "h-5 w-5" })
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "space-y-1",
												children: [
													/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
														className: "flex flex-wrap items-center gap-2",
														children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
															className: "text-base font-bold text-slate-900",
															children: displayLabel
														}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
															className: "rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-800",
															children: isCurrent ? "এই ডিভাইস · সক্রিয়" : "সক্রিয়"
														})]
													}),
													/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
														className: "text-xs text-slate-600",
														children: [
															"ফোনের মডেল: ",
															/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: dev.model || "অজানা মডেল" }),
															" · ",
															dev.os,
															" · ",
															dev.browser,
															dev.screenSize ? ` · ${dev.screenSize}` : ""
														]
													}),
													/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
														className: "text-[11px] text-slate-500",
														children: [
															"লগইন সময়:",
															" ",
															new Date(dev.lastSeenTime || dev.loginTime).toLocaleString("bn-BD")
														]
													})
												]
											})]
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [!isEditing && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
												type: "button",
												onClick: () => {
													setEditingDeviceId(devKey);
													setDeviceNameDraft(dev.customName || dev.model || "");
												},
												className: "inline-flex items-center gap-1 rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(PenLine, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "নাম পরিবর্তন করুন" })]
											}), !isCurrent && dev.deviceId && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
												type: "button",
												onClick: async () => {
													try {
														const updated = await removeAdminDevice(adminUser.uid, dev.deviceId);
														setDevicesList(updated);
														setAdminUser({
															...adminUser,
															devices: updated
														});
														showToast("মুছে ফেলা হয়েছে", "ডিভাইসটি তালিকা থেকে সরানো হয়েছে।");
													} catch (err) {
														showToast("ত্রুটি", err instanceof Error ? err.message : "ব্যর্থ হয়েছে");
													}
												},
												className: "inline-flex items-center gap-1 rounded-xl border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100 cursor-pointer",
												title: "তালিকা থেকে সরান",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: isPending ? "বাতিল" : "সরান" })]
											})]
										})]
									}), isEditing && /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
										onSubmit: async (e) => {
											e.preventDefault();
											if (!dev.deviceId) return;
											setSavingDeviceId(devKey);
											try {
												const updated = await renameAdminDevice(adminUser.uid, dev.deviceId, deviceNameDraft);
												setDevicesList(updated);
												setAdminUser({
													...adminUser,
													devices: updated
												});
												setEditingDeviceId(null);
												showToast("সংরক্ষিত হয়েছে", "ডিভাইসের কাস্টম নাম আপডেট হয়েছে।");
											} catch (err) {
												showToast("ত্রুটি", err instanceof Error ? err.message : "নাম সেভ হয়নি");
											} finally {
												setSavingDeviceId(null);
											}
										},
										className: "flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("input", {
												type: "text",
												required: true,
												value: deviceNameDraft,
												onChange: (e) => setDeviceNameDraft(e.target.value),
												placeholder: "যেমন: জিহাদ ভাইয়ের ফোন / সভাপতির মোবাইল",
												className: "flex-1 min-w-[200px] rounded-xl border border-slate-300 px-3 py-2 text-sm"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
												type: "submit",
												disabled: savingDeviceId === devKey,
												className: "inline-flex items-center gap-1 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-60 cursor-pointer",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: savingDeviceId === devKey ? "সেভ হচ্ছে..." : "নাম সেভ করুন" })]
											}),
											/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
												type: "button",
												onClick: () => setEditingDeviceId(null),
												className: "inline-flex items-center gap-1 rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "বাতিল" })]
											})
										]
									})]
								}, devKey);
							}), devicesList.length === 0 && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500",
								children: "এখনো কোনো লগইন করা ডিভাইস তথ্য পাওয়া যায়নি।"
							})]
						})]
					}),
					tab === "app-update" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-5 max-w-2xl",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-start gap-3",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-700",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(CircleArrowUp, { className: "h-5 w-5" })
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
										className: "text-lg font-bold text-slate-900",
										children: "অ্যাপ ফোর্স আপডেট কন্ট্রোল"
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
										className: "text-xs text-slate-600 mt-0.5 leading-relaxed",
										children: [
											"নতুন APK তৈরি করার পর এখান থেকে ভার্সন কোড বাড়িয়ে প্রকাশ করলেই সকল ইউজারের হোম স্ক্রিনে ",
											/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "“অ্যাপ আপডেট করুন”" }),
											" ভেসে উঠবে এবং আপডেট না করা পর্যন্ত তারা অন্য কিছু করতে পারবে না।"
										]
									})] })]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: `rounded-full px-3 py-1 text-xs font-bold border ${appUpdateConfig && appUpdateConfig.latestVersionCode > 6 ? "border-red-200 bg-red-50 text-red-700" : "border-emerald-200 bg-emerald-50 text-emerald-700"}`,
									children: appUpdateConfig && appUpdateConfig.latestVersionCode > 6 ? `আপডেট চালু (v${appUpdateConfig.latestVersionName})` : `বর্তমান v1.5 (Code 6)`
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
								onSubmit: async (e) => {
									e.preventDefault();
									const parsedCode = Number(updVersionCode);
									if (!Number.isFinite(parsedCode) || parsedCode < 1) {
										showToast("ত্রুটি", "সঠিক ভার্সন কোড সংখ্যা দিন।");
										return;
									}
									setUpdSaving(true);
									try {
										await saveAppUpdateConfig({
											latestVersionCode: parsedCode,
											latestVersionName: updVersionName.trim() || String(parsedCode),
											apkUrl: updApkUrl.trim() || "https://github.com/zihadbro33-maker/nbdc---blood---donor---club/releases/download/nbdc-latest/NBDC-Blood-Donor-Club.apk",
											forceUpdate: updForce,
											title: updTitle.trim() || "অ্যাপ আপডেট করুন",
											message: updMessage.trim()
										}, {
											adminId: adminUser.uid,
											adminName: adminUser.displayName
										});
										showToast("সংরক্ষিত হয়েছে", parsedCode > 6 ? `সকল ইউজারের জন্য v${updVersionName} আপডেট নোটিশ চালু হয়েছে।` : "আপডেট নোটিশ বন্ধ রাখা হয়েছে।");
									} catch (err) {
										showToast("ত্রুটি", err instanceof Error ? err.message : "আপডেট তথ্য সেভ করা যায়নি।");
									} finally {
										setUpdSaving(false);
									}
								},
								className: "space-y-4",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "space-y-1",
											children: [
												/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
													className: "block text-xs font-semibold text-slate-700",
													children: [
														"নতুন ভার্সন কোড (বর্তমান: ",
														6,
														")"
													]
												}),
												/* @__PURE__ */ import_jsx_runtime.jsx("input", {
													type: "number",
													min: 1,
													required: true,
													value: updVersionCode,
													onChange: (e) => setUpdVersionCode(e.target.value),
													className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
												}),
												/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
													className: "text-[11px] text-slate-500",
													children: [
														"বর্তমানের (",
														6,
														") চেয়ে বড় সংখ্যা দিলেই ইউজারদের স্ক্রিন লক হয়ে আপডেট চাইবে।"
													]
												})
											]
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
												className: "block text-xs font-semibold text-slate-700",
												children: "নতুন ভার্সন নাম (যেমন: 1.2)"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
												type: "text",
												required: true,
												value: updVersionName,
												onChange: (e) => setUpdVersionName(e.target.value),
												placeholder: "1.2",
												className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
											})]
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "space-y-1",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("label", {
												className: "block text-xs font-semibold text-slate-700",
												children: "APK ডাউনলোড লিংক"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("input", {
												type: "url",
												required: true,
												value: updApkUrl,
												onChange: (e) => setUpdApkUrl(e.target.value),
												placeholder: "https://github.com/zihadbro33-maker/nbdc---blood---donor---club/releases/download/nbdc-latest/NBDC-Blood-Donor-Club.apk",
												className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "text-[11px] text-slate-500",
												children: "ডিফল্টভাবে আপনার GitHub Releases-এর সরাসরি APK লিংক বসানো আছে।"
											})
										]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
											className: "block text-xs font-semibold text-slate-700",
											children: "শিরোনাম"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
											type: "text",
											required: true,
											value: updTitle,
											onChange: (e) => setUpdTitle(e.target.value),
											className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "space-y-1",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
											className: "block text-xs font-semibold text-slate-700",
											children: "ইউজারদের জন্য আপডেট বার্তা"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("textarea", {
											rows: 3,
											value: updMessage,
											onChange: (e) => setUpdMessage(e.target.value),
											placeholder: "নতুন ভার্সনে কী কী পরিবর্তন এসেছে লিখুন...",
											className: "w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
										className: "flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3 cursor-pointer",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
											type: "checkbox",
											checked: updForce,
											onChange: (e) => setUpdForce(e.target.checked),
											className: "mt-0.5 h-4 w-4 rounded accent-red-700"
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "text-xs text-amber-950 leading-relaxed",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: "বাধ্যতামূলক আপডেট (Force Update):" }), " চালু রাখলে আপডেট না করা পর্যন্ত ইউজাররা অ্যাপের ভেতরে অন্য কোনো কাজ করতে পারবে না।"]
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex flex-wrap items-center gap-3 pt-1",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
											type: "submit",
											disabled: updSaving,
											className: "inline-flex items-center gap-2 rounded-xl bg-red-700 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-800 disabled:opacity-60 cursor-pointer",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleArrowUp, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: updSaving ? "সেভ হচ্ছে..." : "আপডেট প্রকাশ করুন" })]
										}), appUpdateConfig && appUpdateConfig.latestVersionCode > 6 && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
											type: "button",
											disabled: updSaving,
											onClick: async () => {
												setUpdSaving(true);
												try {
													await saveAppUpdateConfig({
														latestVersionCode: 6,
														latestVersionName: "1.5",
														apkUrl: updApkUrl.trim() || "https://github.com/zihadbro33-maker/nbdc---blood---donor---club/releases/download/nbdc-latest/NBDC-Blood-Donor-Club.apk",
														forceUpdate: false,
														title: "অ্যাপ আপডেট করুন",
														message: updMessage.trim()
													}, {
														adminId: adminUser.uid,
														adminName: adminUser.displayName
													});
													showToast("বন্ধ করা হয়েছে", "ফোর্স আপডেট নোটিশ বন্ধ করা হয়েছে।");
												} catch (err) {
													showToast("ত্রুটি", err instanceof Error ? err.message : "বন্ধ করা যায়নি।");
												} finally {
													setUpdSaving(false);
												}
											},
											className: "rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer",
											children: "আপডেট নোটিশ বন্ধ করুন"
										})]
									})
								]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx(AppQrCard, { editable: true })]
					})
				]
			}),
			selectedDonor && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "w-full max-w-2xl rounded-2xl bg-white p-6 space-y-5 my-8",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-start justify-between gap-3 border-b border-slate-100 pb-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
								className: "text-lg font-bold text-slate-900",
								children: "রক্তদাতার সম্পূর্ণ প্রোফাইল ও সম্পাদনা"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
								className: "text-xs text-slate-500 font-mono",
								children: [
									"কোড: ",
									selectedDonor.donorCode,
									" · স্ট্যাটাস: ",
									selectedDonor.status,
									" · নিবন্ধন:",
									" ",
									new Date(selectedDonor.createdAt).toLocaleString("bn-BD")
								]
							})] }), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setSelectedDonor(null),
								className: "rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-600 cursor-pointer",
								children: "বন্ধ করুন"
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-slate-500",
										children: "যাচাইকৃত মোবাইল নম্বর:"
									}),
									" ",
									/* @__PURE__ */ import_jsx_runtime.jsxs("a", {
										href: formatTelHref(selectedDonor.mobile),
										className: "inline-flex items-center gap-1 font-mono font-bold text-emerald-700 hover:underline",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Phone, { className: "h-3 w-3" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: selectedDonor.mobile })]
									})
								] }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-slate-500",
										children: "নিবন্ধনের ধরন:"
									}),
									" ",
									/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
										className: "text-slate-900",
										children: selectedDonor.registeredBy
									})
								] }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "sm:col-span-2",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-slate-500",
											children: "সম্মতি অবস্থা:"
										}),
										" ",
										/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
											className: "text-emerald-700",
											children: selectedDonor.consentAccepted ? "গৃহীত (Verified Consent)" : "অগৃহীত"
										})
									]
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs font-semibold text-slate-700 mb-1",
									children: "পূর্ণ নাম"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "text",
									value: editFullName,
									onChange: (e) => setEditFullName(e.target.value),
									className: "w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
								})] }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs font-semibold text-slate-700 mb-1",
									children: "রক্তের গ্রুপ"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("select", {
									value: editBloodGroup,
									onChange: (e) => setEditBloodGroup(e.target.value),
									className: "w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm",
									children: BLOOD_GROUPS.map((bg) => /* @__PURE__ */ import_jsx_runtime.jsx("option", {
										value: bg,
										children: bg
									}, bg))
								})] }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "sm:col-span-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
										className: "block text-xs font-semibold text-slate-700 mb-1",
										children: "বর্তমান ঠিকানা"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "text",
										value: editAddress,
										onChange: (e) => setEditAddress(e.target.value),
										className: "w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs font-semibold text-slate-700 mb-1",
									children: "জন্ম তারিখ (ঐচ্ছিক)"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "date",
									value: editDob,
									onChange: (e) => setEditDob(e.target.value),
									className: "w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
								})] }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "block text-xs font-semibold text-slate-700 mb-1",
									children: "মোট রক্তদানের সংখ্যা"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "number",
									min: 0,
									max: 200,
									value: editCount,
									onChange: (e) => setEditCount(e.target.value),
									className: "w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
								})] }),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "sm:col-span-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
										className: "block text-xs font-semibold text-slate-700 mb-1",
										children: "সর্বশেষ রক্তদানের তারিখ"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "date",
										value: editLastDate,
										onChange: (e) => setEditLastDate(e.target.value),
										className: "w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
									})]
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex justify-end gap-2 pt-2 border-t border-slate-100",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setSelectedDonor(null),
								className: "rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 cursor-pointer",
								children: "বাতিল"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								disabled: savingDonor || !editFullName.trim() || !editAddress.trim(),
								onClick: async () => {
									setSavingDonor(true);
									try {
										await adminUpdateDonorDetails({
											donor: selectedDonor,
											updates: {
												fullName: editFullName.trim(),
												bloodGroup: editBloodGroup,
												address: editAddress.trim(),
												dateOfBirth: editDob,
												lastDonationDate: editLastDate,
												previousDonationsCount: Number(editCount) || 0
											},
											adminUid: adminUser.uid,
											adminName: adminUser.displayName,
											actionLabel: "DONOR_PROFILE_EDITED"
										});
										setSelectedDonor(null);
										await loadAllAdminData();
										showToast("আপডেট সম্পন্ন", "রক্তদাতার তথ্য ও অডিট লগ সংরক্ষিত হয়েছে।");
									} catch (err) {
										showToast("ত্রুটি", err instanceof Error ? err.message : "আপডেট ব্যর্থ");
									} finally {
										setSavingDonor(false);
									}
								},
								className: "rounded-xl bg-red-700 px-4 py-2 text-xs font-semibold text-white hover:bg-red-800 disabled:opacity-60 cursor-pointer",
								children: savingDonor ? "সংরক্ষণ হচ্ছে..." : "পরিবর্তন সংরক্ষণ করুন"
							})]
						})
					]
				})
			}),
			passwordModalOpen && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "w-full max-w-md rounded-2xl bg-white p-6 space-y-5 max-h-[90vh] overflow-y-auto",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-between border-b border-slate-100 pb-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
								className: "text-base font-bold text-slate-900",
								children: "অ্যাডমিন পাসওয়ার্ড ও ফরগেট সেটিংস"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-slate-500",
								children: adminUser.email
							})] }), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setPasswordModalOpen(false),
								className: "text-xs font-semibold text-slate-500 hover:text-slate-900 cursor-pointer",
								children: "বন্ধ করুন"
							})]
						}),
						passError && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800",
							children: passError
						}),
						passMessage && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900",
							children: passMessage
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs font-bold text-slate-900",
									children: "জিমেইলে ফরগেট পাসওয়ার্ড কোড/লিংক পাঠান"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-xs text-slate-600 leading-relaxed",
									children: [
										"বাটনে চাপ দিলে আপনার জিমেইল (",
										/* @__PURE__ */ import_jsx_runtime.jsx("strong", { children: adminUser.email }),
										")-এ Firebase থেকে রিসেট লিংক পাঠানো হবে। চাইলে সরাসরি Firebase Console থেকেও পাসওয়ার্ড পরিবর্তন করতে পারবেন।"
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									disabled: passBusy,
									onClick: async () => {
										setPassError("");
										setPassMessage("");
										setPassBusy(true);
										try {
											await sendPasswordResetEmail(auth, adminUser.email);
											setPassMessage(`পাসওয়ার্ড রিসেট লিংক সফলভাবে ${adminUser.email} ইনবক্সে পাঠানো হয়েছে।`);
											await writeAdminLog({
												adminId: adminUser.uid,
												adminDisplayName: adminUser.displayName,
												action: "ADMIN_PASSWORD_RESET_EMAIL",
												targetId: adminUser.uid,
												details: "অ্যাডমিন প্যানেল থেকে জিমেইলে পাসওয়ার্ড রিসেট লিংক পাঠানো হয়েছে"
											}).catch(() => void 0);
										} catch (err) {
											setPassError(err instanceof Error ? err.message : "রিসেট ইমেইল পাঠানো যায়নি।");
										} finally {
											setPassBusy(false);
										}
									},
									className: "w-full min-h-[40px] rounded-xl bg-red-700 px-3.5 py-2 text-xs font-bold text-white hover:bg-red-800 disabled:opacity-60 cursor-pointer",
									children: passBusy ? "পাঠানো হচ্ছে..." : "জিমেইলে রিসেট লিংক পাঠান"
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
							onSubmit: async (e) => {
								e.preventDefault();
								setPassError("");
								setPassMessage("");
								if (newAdminPass.length < 6) {
									setPassError("নতুন পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।");
									return;
								}
								if (newAdminPass !== confirmAdminPass) {
									setPassError("নতুন পাসওয়ার্ড দুটি মেলেনি।");
									return;
								}
								if (!auth.currentUser) return;
								setPassBusy(true);
								try {
									if (currentAdminPass && auth.currentUser.email) {
										const cred = EmailAuthProvider.credential(auth.currentUser.email, currentAdminPass);
										await reauthenticateWithCredential(auth.currentUser, cred);
									}
									await updatePassword(auth.currentUser, newAdminPass);
									setCurrentAdminPass("");
									setNewAdminPass("");
									setConfirmAdminPass("");
									setPassMessage("অ্যাডমিন পাসওয়ার্ড সফলভাবে পরিবর্তিত হয়েছে।");
									await writeAdminLog({
										adminId: adminUser.uid,
										adminDisplayName: adminUser.displayName,
										action: "ADMIN_PASSWORD_CHANGED",
										targetId: adminUser.uid,
										details: "অ্যাডমিন প্যানেল থেকে পাসওয়ার্ড পরিবর্তন করা হয়েছে"
									}).catch(() => void 0);
								} catch (err) {
									const msg = err instanceof Error ? err.message : String(err);
									if (msg.includes("auth/requires-recent-login")) setPassError("নিরাপত্তার স্বার্থে বর্তমান পাসওয়ার্ড দিন অথবা জিমেইলে রিসেট লিংক পাঠান।");
									else setPassError(`পাসওয়ার্ড পরিবর্তন করা যায়নি: ${msg}`);
								} finally {
									setPassBusy(false);
								}
							},
							className: "space-y-3 border-t border-slate-100 pt-4",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs font-bold text-slate-900",
									children: "সরাসরি নতুন পাসওয়ার্ড সেট/পরিবর্তন করুন"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(PasswordInput, {
									value: currentAdminPass,
									onChange: (e) => setCurrentAdminPass(e.target.value),
									placeholder: "বর্তমান পাসওয়ার্ড (প্রযোজ্য ক্ষেত্রে)",
									className: "w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(PasswordInput, {
									required: true,
									minLength: 6,
									value: newAdminPass,
									onChange: (e) => setNewAdminPass(e.target.value),
									placeholder: "নতুন পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)",
									className: "w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(PasswordInput, {
									required: true,
									minLength: 6,
									value: confirmAdminPass,
									onChange: (e) => setConfirmAdminPass(e.target.value),
									placeholder: "নতুন পাসওয়ার্ড পুনরায় লিখুন",
									className: "w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "submit",
									disabled: passBusy,
									className: "w-full min-h-[40px] rounded-xl border border-slate-300 bg-slate-900 px-3.5 py-2 text-xs font-bold text-white hover:bg-slate-800 disabled:opacity-60 cursor-pointer",
									children: passBusy ? "আপডেট হচ্ছে..." : "নতুন পাসওয়ার্ড সংরক্ষণ করুন"
								})
							]
						})
					]
				})
			})
		]
	});
};
export { AdminPortal };
