import { i as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-BwnlZwWw.mjs";
import { a as fetchLatest, d as uploadArticleImage, n as deleteArticle, o as fetchViews, s as formatRelative, t as createArticle } from "./time-nrEp98Ti.mjs";
import { a as cn, t as CATEGORIES } from "./utils-Drr_FRLk.mjs";
import { a as require_jsx_runtime, i as useQueryClient, n as useQuery, o as require_react, t as useMutation } from "../_libs/react+tanstack__react-query.mjs";
import { _ as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as Bar, c as Legend, i as CartesianGrid, n as YAxis, o as ResponsiveContainer, r as XAxis, s as Tooltip, t as BarChart } from "../_libs/recharts+[...].mjs";
import { _ as ChartColumn, a as ShieldCheck, d as LogOut, f as LoaderCircle, h as Eye, i as SquarePen, n as Upload, p as ListChecks, r as Trash2 } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-r5IkzYNz.js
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
function AdminPage() {
	const { session, isAdmin, loading } = useAdminAuth();
	const navigate = useNavigate();
	const queryClient = useNavigateGuard(loading, session, isAdmin);
	const [tab, setTab] = (0, import_react.useState)("publish");
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid min-h-screen place-items-center bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-8 animate-spin text-primary" })
	});
	if (!session || !isAdmin) return null;
	async function signOut() {
		await supabase.auth.signOut();
		navigate({
			to: "/auth",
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
function useNavigateGuard(loading, session, isAdmin) {
	const navigate = useNavigate();
	const queryClient = useQueryClient();
	(0, import_react.useEffect)(() => {
		if (!loading && (!session || !isAdmin)) navigate({
			to: "/auth",
			replace: true
		});
	}, [
		loading,
		session,
		isAdmin,
		navigate
	]);
	return queryClient;
}
function TabButton({ active, onClick, icon, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		onClick,
		className: cn("inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-colors", active ? "bg-primary text-primary-foreground" : "bg-card text-foreground hover:bg-accent"),
		children: [icon, children]
	});
}
var EMPTY = {
	title: "",
	excerpt: "",
	content: "",
	image_url: null,
	category: "politics",
	region: "world",
	is_trending: false,
	is_featured: false
};
function PublishForm({ queryClient }) {
	const [form, setForm] = (0, import_react.useState)(EMPTY);
	const [file, setFile] = (0, import_react.useState)(null);
	const [preview, setPreview] = (0, import_react.useState)(null);
	const mutation = useMutation({
		mutationFn: async () => {
			let imageUrl = form.image_url;
			if (file) imageUrl = await uploadArticleImage(file);
			return createArticle({
				...form,
				image_url: imageUrl
			});
		},
		onSuccess: () => {
			toast.success("Story published — the clock starts now.");
			setForm(EMPTY);
			setFile(null);
			setPreview(null);
			queryClient.invalidateQueries({ queryKey: ["articles"] });
		},
		onError: (e) => toast.error(e instanceof Error ? e.message : "Failed to publish")
	});
	function onFile(f) {
		setFile(f);
		setPreview(f ? URL.createObjectURL(f) : null);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: (e) => {
			e.preventDefault();
			if (!form.title.trim() || !form.content.trim()) {
				toast.error("Title and full story are required.");
				return;
			}
			mutation.mutate();
		},
		className: "grid gap-6 lg:grid-cols-[1fr_320px]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4 rounded-xl border border-border bg-card p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Headline",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: form.title,
						onChange: (e) => setForm({
							...form,
							title: e.target.value
						}),
						placeholder: "Breaking: …",
						className: "w-full rounded-md border border-input bg-background px-3 py-2.5 font-display text-lg font-bold focus:border-primary focus:outline-none"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Summary (excerpt)",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: form.excerpt,
						onChange: (e) => setForm({
							...form,
							excerpt: e.target.value
						}),
						rows: 2,
						placeholder: "A one or two sentence summary shown in listings.",
						className: "w-full resize-y rounded-md border border-input bg-background px-3 py-2.5 focus:border-primary focus:outline-none"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Full story",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: form.content,
						onChange: (e) => setForm({
							...form,
							content: e.target.value
						}),
						rows: 12,
						placeholder: "Write the full explanation of the news here. Leave a blank line between paragraphs.",
						className: "w-full resize-y rounded-md border border-input bg-background px-3 py-2.5 leading-relaxed focus:border-primary focus:outline-none"
					})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4 rounded-xl border border-border bg-card p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Topic image",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-input py-6 text-center hover:border-primary",
							children: [preview ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: preview,
								alt: "preview",
								className: "h-32 w-full rounded object-cover"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-6 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-muted-foreground",
								children: "Click to upload image"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "file",
								accept: "image/*",
								className: "hidden",
								onChange: (e) => onFile(e.target.files?.[0] ?? null)
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Category",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: form.category,
							onChange: (e) => setForm({
								...form,
								category: e.target.value
							}),
							className: "w-full rounded-md border border-input bg-background px-3 py-2.5 focus:border-primary focus:outline-none",
							children: CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: c.slug,
								children: c.label
							}, c.slug))
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Region",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: form.region,
							onChange: (e) => setForm({
								...form,
								region: e.target.value
							}),
							className: "w-full rounded-md border border-input bg-background px-3 py-2.5 focus:border-primary focus:outline-none",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "africa",
								children: "Africa"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "world",
								children: "World"
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-2 text-sm font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: form.is_trending,
							onChange: (e) => setForm({
								...form,
								is_trending: e.target.checked
							}),
							className: "size-4 accent-[var(--color-primary)]"
						}), "Mark as Trending"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-2 text-sm font-semibold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: form.is_featured,
							onChange: (e) => setForm({
								...form,
								is_featured: e.target.checked
							}),
							className: "size-4 accent-[var(--color-primary)]"
						}), "Feature on Home hero"]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "submit",
				disabled: mutation.isPending,
				className: "flex w-full items-center justify-center gap-2 rounded-md bg-primary py-3 font-bold text-primary-foreground hover:bg-primary/90 disabled:opacity-60",
				children: [mutation.isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SquarePen, { className: "size-4" }), "Publish Story"]
			})]
		})]
	});
}
function Field({ label, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
		className: "mb-1.5 block text-xs font-bold uppercase tracking-wide text-muted-foreground",
		children: label
	}), children] });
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
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { className: "px-4 py-3" })
				] })
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: articles.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
				className: "border-t border-border",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "px-4 py-3 font-semibold",
						children: a.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
						className: "px-4 py-3 capitalize text-muted-foreground",
						children: [
							a.category,
							" · ",
							a.region
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
						className: "px-4 py-3 text-muted-foreground",
						children: formatRelative(a.published_at)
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
var CHART_COLORS = {
	politics: "var(--color-chart-1)",
	business: "var(--color-chart-2)",
	technology: "var(--color-chart-3)",
	sports: "var(--color-chart-4)"
};
function Traffic() {
	const { data: views = [], isLoading } = useQuery({
		queryKey: ["views", 7],
		queryFn: () => fetchViews(7)
	});
	const { data: articles = [] } = useQuery({
		queryKey: ["articles", "latest"],
		queryFn: () => fetchLatest(100)
	});
	const startOfToday = (0, import_react.useMemo)(() => {
		const d = /* @__PURE__ */ new Date();
		d.setHours(0, 0, 0, 0);
		return d.getTime();
	}, []);
	const todayViews = views.filter((v) => new Date(v.viewed_at).getTime() >= startOfToday);
	const totalsByCategory = (0, import_react.useMemo)(() => {
		const map = {
			politics: 0,
			business: 0,
			technology: 0,
			sports: 0
		};
		for (const v of todayViews) map[v.category]++;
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
			for (const c of CATEGORIES) row[c.slug] = 0;
			for (const v of views) {
				const k = new Date(v.viewed_at);
				k.setHours(0, 0, 0, 0);
				if (k.toDateString() === day.key) row[v.category] = (row[v.category] || 0) + 1;
			}
			return row;
		});
	}, [views]);
	const perArticleToday = (0, import_react.useMemo)(() => {
		const counts = /* @__PURE__ */ new Map();
		for (const v of todayViews) counts.set(v.article_id, (counts.get(v.article_id) ?? 0) + 1);
		return articles.map((a) => ({
			...a,
			views: counts.get(a.id) ?? 0
		})).sort((x, y) => y.views - x.views).slice(0, 10);
	}, [todayViews, articles]);
	if (isLoading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-muted-foreground",
		children: "Loading traffic…"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: "Total views today",
					value: todayViews.length,
					highlight: true
				}), CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					label: `${c.label} today`,
					value: totalsByCategory[c.slug]
				}, c.slug))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-border bg-card p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mb-4 font-display text-lg font-black",
					children: "Views by category (last 7 days)"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-72 w-full",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
						width: "100%",
						height: "100%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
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
								CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
									dataKey: c.slug,
									name: c.label,
									fill: CHART_COLORS[c.slug],
									radius: [
										3,
										3,
										0,
										0
									]
								}, c.slug))
							]
						})
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "overflow-hidden rounded-xl border border-border bg-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "border-b border-border px-5 py-4 font-display text-lg font-black",
					children: "Most-read stories today"
				}), perArticleToday.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "px-5 py-6 text-muted-foreground",
					children: "No views recorded today yet."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", {
					className: "w-full text-sm",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: perArticleToday.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-t border-border first:border-t-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-3 font-semibold",
								children: a.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-3 capitalize text-muted-foreground",
								children: a.category
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "px-5 py-3 text-right",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 font-bold text-primary",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "size-4" }),
										" ",
										a.views
									]
								})
							})
						]
					}, a.id)) })
				})]
			})
		]
	});
}
function StatCard({ label, value, highlight }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("rounded-xl border p-5", highlight ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: cn("text-xs font-bold uppercase tracking-wide", highlight ? "text-primary-foreground/80" : "text-muted-foreground"),
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 font-display text-3xl font-black",
			children: value
		})]
	});
}
//#endregion
export { AdminPage as component };
