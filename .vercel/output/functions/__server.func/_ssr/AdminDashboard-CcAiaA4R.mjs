import { i as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-BwnlZwWw.mjs";
import { i as cn, t as CATEGORIES } from "./utils-DOZGl9Qy.mjs";
import { a as require_react, i as useQueryClient, n as useQuery, o as require_jsx_runtime, t as useMutation } from "../_libs/react+tanstack__react-query.mjs";
import { a as deleteArticle, c as fetchLatest, g as uploadMedia, h as setTrending, i as createArticle, l as fetchPageViews, t as MediaFrame, u as formatRelative } from "./media-frame-DZ12oPcI.mjs";
import { _ as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as CartesianGrid, c as Legend, i as Line, n as YAxis, o as ResponsiveContainer, r as XAxis, s as Tooltip, t as LineChart } from "../_libs/recharts+[...].mjs";
import { S as ArrowDown, _ as Eye, a as Trash2, b as ArrowUp, f as LogOut, g as Flame, h as Image, i as Type, m as ListChecks, n as Video, o as SquarePen, p as LoaderCircle, r as Upload, s as ShieldCheck, t as X, y as ChartColumn } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/AdminDashboard-CcAiaA4R.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Tracks the current session and whether the user holds the admin role. */
function useAdminAuth() {
	const [session, setSession] = (0, import_react.useState)(null);
	const [isAdmin, setIsAdmin] = (0, import_react.useState)(false);
	const [loading, setLoading] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		let active = true;
		async function resolveRole(s) {
			if (!s) {
				if (active) {
					setIsAdmin(false);
					setLoading(false);
				}
				return;
			}
			const { data } = await supabase.from("user_roles").select("role").eq("user_id", s.user.id).eq("role", "admin").maybeSingle();
			if (active) {
				setIsAdmin(!!data);
				setLoading(false);
			}
		}
		const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
			setSession(s);
			setLoading(true);
			setTimeout(() => resolveRole(s), 0);
		});
		supabase.auth.getSession().then(({ data }) => {
			setSession(data.session);
			resolveRole(data.session);
		});
		return () => {
			active = false;
			sub.subscription.unsubscribe();
		};
	}, []);
	return {
		session,
		isAdmin,
		loading
	};
}
function AdminDashboardPage() {
	const { session, isAdmin, loading } = useAdminAuth();
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid min-h-screen place-items-center bg-ink",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-8 animate-spin text-primary" })
	});
	if (!session || !isAdmin) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoginGate, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dashboard, {});
}
function LoginGate() {
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		fetch("/api/public/setup-admin", { method: "POST" }).catch(() => {});
	}, []);
	async function handleSubmit(e) {
		e.preventDefault();
		setSubmitting(true);
		try {
			const { data, error } = await supabase.auth.signInWithPassword({
				email,
				password
			});
			if (error) throw error;
			const { data: role } = await supabase.from("user_roles").select("role").eq("user_id", data.user.id).eq("role", "admin").maybeSingle();
			if (!role) {
				await supabase.auth.signOut();
				throw new Error("This account is not an administrator.");
			}
			toast.success("Welcome back, editor.");
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Login failed");
		} finally {
			setSubmitting(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen flex-col items-center justify-center bg-ink px-4 text-ink-foreground",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md rounded-xl border border-white/10 bg-white/5 p-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid size-11 place-items-center rounded-lg bg-primary text-primary-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-6" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl font-black leading-none",
					children: "Newsroom Login"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-ink-foreground/60",
					children: "Administrator access only"
				})] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "mt-7 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "mb-1 block text-xs font-bold uppercase tracking-wide text-ink-foreground/70",
						children: "Email"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "email",
						required: true,
						value: email,
						onChange: (e) => setEmail(e.target.value),
						placeholder: "you@example.com",
						className: "w-full rounded-md border border-white/15 bg-ink/40 px-3 py-2.5 text-ink-foreground placeholder:text-ink-foreground/40 focus:border-primary focus:outline-none"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "mb-1 block text-xs font-bold uppercase tracking-wide text-ink-foreground/70",
						children: "Password"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "password",
						required: true,
						value: password,
						onChange: (e) => setPassword(e.target.value),
						placeholder: "••••••••",
						className: "w-full rounded-md border border-white/15 bg-ink/40 px-3 py-2.5 text-ink-foreground placeholder:text-ink-foreground/40 focus:border-primary focus:outline-none"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "submit",
						disabled: submitting,
						className: "flex w-full items-center justify-center gap-2 rounded-md bg-primary py-2.5 font-bold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60",
						children: [submitting && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }), "Sign In"]
					})
				]
			})]
		})
	});
}
function Dashboard() {
	const navigate = useNavigate();
	const queryClient = useQueryClient();
	const [tab, setTab] = (0, import_react.useState)("publish");
	async function signOut() {
		await queryClient.cancelQueries();
		queryClient.clear();
		await supabase.auth.signOut();
		navigate({
			to: "/",
			replace: true
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-muted/40",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "bg-ink text-ink-foreground",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-6xl items-center justify-between px-4 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid size-9 place-items-center rounded-md bg-primary text-primary-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-lg font-black",
						children: "The Insider"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ml-2 text-xs uppercase tracking-widest text-ink-foreground/60",
						children: "Newsroom"
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					onClick: signOut,
					className: "inline-flex items-center gap-2 rounded-md border border-white/15 px-3 py-1.5 text-sm font-semibold hover:bg-white/10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "size-4" }), " Sign Out"]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-4 py-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mb-6 flex gap-2 overflow-x-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, {
							active: tab === "publish",
							onClick: () => setTab("publish"),
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquarePen, { className: "size-4" }),
							children: "Publish News"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, {
							active: tab === "manage",
							onClick: () => setTab("manage"),
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListChecks, { className: "size-4" }),
							children: "Manage Stories"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabButton, {
							active: tab === "traffic",
							onClick: () => setTab("traffic"),
							icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, { className: "size-4" }),
							children: "Traffic"
						})
					]
				}),
				tab === "publish" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublishForm, { queryClient }),
				tab === "manage" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ManageStories, { queryClient }),
				tab === "traffic" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Traffic, {})
			]
		})]
	});
}
function TabButton({ active, onClick, icon, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		onClick,
		className: cn("inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-colors", active ? "bg-primary text-primary-foreground" : "bg-card text-foreground hover:bg-accent"),
		children: [icon, children]
	});
}
function uid() {
	return crypto.randomUUID();
}
function defaultBlocks() {
	return [
		{
			id: uid(),
			type: "media",
			kind: "image",
			url: "",
			uploading: false
		},
		{
			id: uid(),
			type: "text",
			text: ""
		},
		{
			id: uid(),
			type: "media",
			kind: "image",
			url: "",
			uploading: false
		},
		{
			id: uid(),
			type: "text",
			text: ""
		},
		{
			id: uid(),
			type: "media",
			kind: "image",
			url: "",
			uploading: false
		},
		{
			id: uid(),
			type: "text",
			text: ""
		}
	];
}
var DRAFT_KEY = "insider:publish-draft";
function loadDraft() {
	if (typeof window === "undefined") return null;
	try {
		const raw = window.localStorage.getItem(DRAFT_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (!parsed || !Array.isArray(parsed.blocks)) return null;
		parsed.blocks = parsed.blocks.map((b) => b.type === "media" ? {
			...b,
			uploading: false
		} : b);
		return parsed;
	} catch {
		return null;
	}
}
function PublishForm({ queryClient }) {
	const saved = typeof window !== "undefined" ? loadDraft() : null;
	const [title, setTitle] = (0, import_react.useState)(saved?.title ?? "");
	const [excerpt, setExcerpt] = (0, import_react.useState)(saved?.excerpt ?? "");
	const [category, setCategory] = (0, import_react.useState)(saved?.category ?? "politics");
	const [isTrending, setIsTrending] = (0, import_react.useState)(saved?.isTrending ?? false);
	const [isFeatured, setIsFeatured] = (0, import_react.useState)(saved?.isFeatured ?? false);
	const [blocks, setBlocks] = (0, import_react.useState)(saved?.blocks ?? defaultBlocks());
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		const draft = {
			title,
			excerpt,
			category,
			isTrending,
			isFeatured,
			blocks
		};
		try {
			window.localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
		} catch {}
	}, [
		title,
		excerpt,
		category,
		isTrending,
		isFeatured,
		blocks
	]);
	function clearDraft() {
		if (typeof window !== "undefined") window.localStorage.removeItem(DRAFT_KEY);
		setTitle("");
		setExcerpt("");
		setCategory("politics");
		setIsTrending(false);
		setIsFeatured(false);
		setBlocks(defaultBlocks());
	}
	const mutation = useMutation({
		mutationFn: async () => {
			const clean = blocks.map((b) => {
				if (b.type === "text") return b.text.trim() ? {
					type: "text",
					text: b.text.trim()
				} : null;
				return b.url ? {
					type: "media",
					kind: b.kind,
					url: b.url
				} : null;
			}).filter((b) => b !== null);
			return createArticle({
				title: title.trim(),
				excerpt: excerpt.trim(),
				category,
				is_trending: isTrending,
				is_featured: isFeatured,
				blocks: clean
			});
		},
		onSuccess: () => {
			toast.success("Story published — the clock starts now.");
			clearDraft();
			queryClient.invalidateQueries({ queryKey: ["articles"] });
		},
		onError: (e) => toast.error(e instanceof Error ? e.message : "Failed to publish")
	});
	function updateBlock(id, patch) {
		setBlocks((prev) => prev.map((b) => b.id === id ? {
			...b,
			...patch
		} : b));
	}
	function removeBlock(id) {
		setBlocks((prev) => prev.filter((b) => b.id !== id));
	}
	function move(id, dir) {
		setBlocks((prev) => {
			const i = prev.findIndex((b) => b.id === id);
			const j = i + dir;
			if (i < 0 || j < 0 || j >= prev.length) return prev;
			const next = [...prev];
			[next[i], next[j]] = [next[j], next[i]];
			return next;
		});
	}
	function addMedia() {
		setBlocks((prev) => [...prev, {
			id: uid(),
			type: "media",
			kind: "image",
			url: "",
			uploading: false
		}]);
	}
	function addText() {
		setBlocks((prev) => [...prev, {
			id: uid(),
			type: "text",
			text: ""
		}]);
	}
	async function onFile(id, file) {
		if (!file) return;
		updateBlock(id, { uploading: true });
		try {
			const media = await uploadMedia(file);
			updateBlock(id, {
				kind: media.kind,
				url: media.url,
				uploading: false
			});
		} catch (err) {
			updateBlock(id, { uploading: false });
			toast.error(err instanceof Error ? err.message : "Upload failed");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: (e) => {
			e.preventDefault();
			if (!title.trim()) {
				toast.error("A headline is required.");
				return;
			}
			if (blocks.some((b) => b.type === "media" && b.uploading)) {
				toast.error("Please wait for uploads to finish.");
				return;
			}
			mutation.mutate();
		},
		className: "grid gap-6 lg:grid-cols-[1fr_300px]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-border bg-card p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Headline (shown bold)",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: title,
						onChange: (e) => setTitle(e.target.value),
						placeholder: "Breaking: …",
						className: "w-full rounded-md border border-input bg-background px-3 py-2.5 font-display text-xl font-black focus:border-primary focus:outline-none"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Summary (excerpt shown in listings)",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: excerpt,
						onChange: (e) => setExcerpt(e.target.value),
						rows: 2,
						placeholder: "A one or two sentence summary.",
						className: "w-full resize-y rounded-md border border-input bg-background px-3 py-2.5 focus:border-primary focus:outline-none"
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg font-black",
						children: "Story builder"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: addMedia,
							className: "inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-sm font-semibold hover:bg-accent",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "size-4" }), " Add image / video"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: addText,
							className: "inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-sm font-semibold hover:bg-accent",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Type, { className: "size-4" }), " Add text"]
						})]
					})]
				}), blocks.map((b, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-border bg-card p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-muted-foreground",
							children: b.type === "media" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "size-3.5" }), " Image / Video block"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Type, { className: "size-3.5" }), " Story text block"] })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBtn, {
									onClick: () => move(b.id, -1),
									disabled: idx === 0,
									title: "Move up",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { className: "size-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBtn, {
									onClick: () => move(b.id, 1),
									disabled: idx === blocks.length - 1,
									title: "Move down",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { className: "size-4" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconBtn, {
									onClick: () => removeBlock(b.id),
									title: "Remove",
									danger: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
								})
							]
						})]
					}), b.type === "media" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: b.uploading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex h-40 items-center justify-center rounded-lg border-2 border-dashed border-input",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-6 animate-spin text-primary" })
					}) : b.url ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MediaFrame, {
							src: b.url,
							kind: b.kind,
							className: "h-48 w-full rounded-lg",
							badge: "sm",
							controls: true
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-primary hover:underline",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-3.5" }),
								" Replace",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "file",
									accept: "image/*,video/*",
									className: "hidden",
									onChange: (e) => onFile(b.id, e.target.files?.[0] ?? null)
								})
							]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-input py-8 text-center hover:border-primary",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-6 text-muted-foreground" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-muted-foreground",
								children: "Click to upload an image or video"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "file",
								accept: "image/*,video/*",
								className: "hidden",
								onChange: (e) => onFile(b.id, e.target.files?.[0] ?? null)
							})
						]
					}) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: b.text,
						onChange: (e) => updateBlock(b.id, { text: e.target.value }),
						rows: 6,
						placeholder: "Write the full news illustration / explanation here…",
						className: "w-full resize-y rounded-md border border-input bg-background px-3 py-2.5 leading-relaxed focus:border-primary focus:outline-none"
					})]
				}, b.id))]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 rounded-xl border border-border bg-card p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Category",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: category,
								onChange: (e) => setCategory(e.target.value),
								className: "w-full rounded-md border border-input bg-background px-3 py-2.5 focus:border-primary focus:outline-none",
								children: CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: c.slug,
									children: c.label
								}, c.slug))
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2 text-sm font-semibold",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									checked: isTrending,
									onChange: (e) => setIsTrending(e.target.checked),
									className: "size-4 accent-[var(--color-gold)]"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "size-4 text-gold" }),
								" Mark as Trending"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-center gap-2 text-sm font-semibold",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								checked: isFeatured,
								onChange: (e) => setIsFeatured(e.target.checked),
								className: "size-4 accent-[var(--color-primary)]"
							}), "Feature on Home hero"]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "submit",
					disabled: mutation.isPending,
					className: "flex w-full items-center justify-center gap-2 rounded-md bg-primary py-3 font-bold text-primary-foreground hover:bg-primary/90 disabled:opacity-60",
					children: [mutation.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquarePen, { className: "size-4" }), "Publish Story"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-center text-xs text-muted-foreground",
					children: "Your draft is saved automatically — it stays here even if you leave or open another tab."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						if (window.confirm("Delete everything you've written in this draft?")) {
							clearDraft();
							toast.success("Draft cleared.");
						}
					},
					className: "flex w-full items-center justify-center gap-2 rounded-md border border-border py-2.5 text-sm font-semibold text-muted-foreground hover:bg-accent",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" }), " Clear draft"]
				})
			]
		})]
	});
}
function IconBtn({ children, onClick, disabled, title, danger }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		disabled,
		title,
		className: cn("grid size-7 place-items-center rounded-md hover:bg-accent disabled:opacity-30", danger && "text-destructive hover:bg-destructive/10"),
		children
	});
}
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-3 last:mb-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
			className: "mb-1.5 block text-xs font-bold uppercase tracking-wide text-muted-foreground",
			children: label
		}), children]
	});
}
function ManageStories({ queryClient }) {
	const { data: articles = [], isLoading } = useQuery({
		queryKey: ["articles", "latest"],
		queryFn: () => fetchLatest(100)
	});
	const del = useMutation({
		mutationFn: (id) => deleteArticle(id),
		onSuccess: () => {
			toast.success("Story deleted.");
			queryClient.invalidateQueries({ queryKey: ["articles"] });
		},
		onError: () => toast.error("Could not delete story.")
	});
	const trend = useMutation({
		mutationFn: ({ id, value }) => setTrending(id, value),
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["articles"] });
		},
		onError: () => toast.error("Could not update trending.")
	});
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-muted-foreground",
		children: "Loading stories…"
	});
	if (articles.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-muted-foreground",
		children: "No stories published yet."
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "overflow-hidden rounded-xl border border-border bg-card",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
			className: "w-full text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
				className: "bg-muted/60 text-left text-xs uppercase tracking-wide text-muted-foreground",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-4 py-3",
						children: "Headline"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-4 py-3",
						children: "Category"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-4 py-3",
						children: "Published"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-4 py-3",
						children: "Trending"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "px-4 py-3" })
				] })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: articles.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
				className: "border-t border-border",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "px-4 py-3 font-semibold",
						children: a.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "px-4 py-3 capitalize text-muted-foreground",
						children: a.category
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "px-4 py-3 text-muted-foreground",
						children: formatRelative(a.published_at)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "px-4 py-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							onClick: () => trend.mutate({
								id: a.id,
								value: !a.is_trending
							}),
							className: cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold transition-colors", a.is_trending ? "bg-gold text-gold-foreground" : "bg-muted text-muted-foreground hover:bg-accent"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flame, { className: "size-3" }),
								" ",
								a.is_trending ? "Trending" : "Set trending"
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "px-4 py-3 text-right",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => {
								if (confirm("Delete this story?")) del.mutate(a.id);
							},
							className: "inline-flex items-center gap-1 rounded-md px-2 py-1 text-destructive hover:bg-destructive/10",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
						})
					})
				]
			}, a.id)) })]
		})
	});
}
var TRAFFIC_PAGES = [
	{
		key: "home",
		label: "Home",
		color: "var(--color-chart-5)"
	},
	{
		key: "politics",
		label: "Politics",
		color: "var(--color-chart-1)"
	},
	{
		key: "business",
		label: "Business",
		color: "var(--color-chart-2)"
	},
	{
		key: "technology",
		label: "Technology",
		color: "var(--color-chart-3)"
	},
	{
		key: "sports",
		label: "Sports",
		color: "var(--color-chart-4)"
	}
];
function Traffic() {
	const { data: views = [], isLoading } = useQuery({
		queryKey: ["page-views", 7],
		queryFn: () => fetchPageViews(7)
	});
	const startOfToday = (0, import_react.useMemo)(() => {
		const d = /* @__PURE__ */ new Date();
		d.setHours(0, 0, 0, 0);
		return d.getTime();
	}, []);
	const todayViews = views.filter((v) => new Date(v.viewed_at).getTime() >= startOfToday);
	const totalsToday = (0, import_react.useMemo)(() => {
		const map = {};
		for (const p of TRAFFIC_PAGES) map[p.key] = 0;
		for (const v of todayViews) if (v.page in map) map[v.page]++;
		return map;
	}, [todayViews]);
	const chartData = (0, import_react.useMemo)(() => {
		const days = [];
		for (let i = 6; i >= 0; i--) {
			const d = /* @__PURE__ */ new Date();
			d.setDate(d.getDate() - i);
			d.setHours(0, 0, 0, 0);
			days.push({
				label: d.toLocaleDateString(void 0, { weekday: "short" }),
				key: d.toDateString()
			});
		}
		return days.map((day) => {
			const row = { day: day.label };
			for (const p of TRAFFIC_PAGES) row[p.key] = 0;
			for (const v of views) {
				const k = new Date(v.viewed_at);
				k.setHours(0, 0, 0, 0);
				if (k.toDateString() === day.key && v.page in row) row[v.page] = row[v.page] + 1;
			}
			return row;
		});
	}, [views]);
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-muted-foreground",
		children: "Loading traffic…"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-5",
				children: TRAFFIC_PAGES.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: `${p.label} today`,
					value: totalsToday[p.key],
					accent: p.color
				}, p.key))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-border bg-card p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "mb-1 font-display text-lg font-black",
						children: "Daily viewers by section"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-4 text-sm text-muted-foreground",
						children: "Number of people viewing each section, and the trend over the last 7 days."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-80 w-full",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
							width: "100%",
							height: "100%",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
								data: chartData,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
										strokeDasharray: "3 3",
										stroke: "var(--color-border)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
										dataKey: "day",
										stroke: "var(--color-muted-foreground)",
										fontSize: 12
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
										stroke: "var(--color-muted-foreground)",
										fontSize: 12,
										allowDecimals: false
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: {
										background: "var(--color-card)",
										border: "1px solid var(--color-border)",
										borderRadius: 8,
										color: "var(--color-foreground)"
									} }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {}),
									TRAFFIC_PAGES.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
										type: "monotone",
										dataKey: p.key,
										name: p.label,
										stroke: p.color,
										strokeWidth: 2.5,
										dot: { r: 3 },
										activeDot: { r: 5 }
									}, p.key))
								]
							})
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-border bg-card p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-display text-lg font-black",
					children: "Total views today"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 inline-flex items-center gap-2 font-display text-4xl font-black text-primary",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-7" }),
						" ",
						todayViews.length
					]
				})]
			})
		]
	});
}
function StatCard({ label, value, accent }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-border bg-card p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "size-2.5 rounded-full",
				style: { background: accent }
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-bold uppercase tracking-wide text-muted-foreground",
				children: label
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 font-display text-3xl font-black",
			children: value
		})]
	});
}
//#endregion
export { AdminDashboardPage as component };
