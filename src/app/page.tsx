import {
    ArrowRight,
    ArrowUpRight,
    Check,
    FileText,
    KeyRound,
    Layers3,
    Lock,
    MapPin,
    ScrollText,
    Sparkles,
} from "lucide-react"
import { HeroConsole } from "../components/home/HeroConsole"
import { ConnectStrip } from "../components/home/ConnectStrip"
import { DevTabs } from "../components/home/DevTabs"

const SIGNUP = "https://platform.hypersave.io/signup"
const DOCS = "https://docs.hypersave.io"
const TALK = "mailto:sales@hypersave.io?subject=Hypersave%20for%20our%20company"
const DEPLOY = "mailto:sales@hypersave.io?subject=Hypersave%20Deploy"

/* ------------------------------------------------------------------ primitives */

const W = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
    <div className={`mx-auto w-full max-w-[1200px] px-6 md:px-8 ${className}`}>{children}</div>
)

function Cta({
    href,
    children,
    kind = "primary",
    size = "md",
}: {
    href: string
    children: React.ReactNode
    kind?: "primary" | "ghost"
    size?: "md" | "lg"
}) {
    const external = href.startsWith("http")
    const base =
        "group inline-flex items-center justify-center gap-2 font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
    const sizes = size === "lg" ? "h-12 px-6 text-[15px]" : "h-10 px-4 text-[14px]"
    const kinds =
        kind === "primary"
            ? "bg-white text-black hover:bg-zinc-200 shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_8px_30px_-6px_rgba(45,212,191,0.45)]"
            : "border border-white/15 bg-white/[0.03] text-zinc-100 hover:border-white/25 hover:bg-white/[0.07]"
    return (
        <a
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={`${base} ${sizes} ${kinds}`}
        >
            {children}
            {kind === "primary" && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
        </a>
    )
}

function Label({ children }: { children: React.ReactNode }) {
    return (
        <p className="inline-flex items-center gap-2 font-mono text-[11.5px] uppercase tracking-[0.18em] text-teal-300">
            <span className="h-px w-5 bg-teal-400/60" />
            {children}
        </p>
    )
}

function H2({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    return (
        <h2
            className={`text-gradient mt-5 text-balance text-[2.4rem] font-semibold leading-[1.02] tracking-[-0.04em] md:text-[3.6rem] ${className}`}
        >
            {children}
        </h2>
    )
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
    return (
        <div
            className={`edge-light group relative overflow-hidden border border-white/[0.08] bg-gradient-to-b from-white/[0.04] to-white/[0.01] transition-colors hover:border-white/[0.14] ${className}`}
        >
            {children}
        </div>
    )
}

function CardText({ k, title, body }: { k: string; title: string; body: string }) {
    return (
        <div className="relative z-10 p-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">{k}</p>
            <h3 className="mt-3 text-[20px] font-semibold tracking-[-0.02em] text-white">{title}</h3>
            <p className="mt-2 max-w-md text-[14.5px] leading-relaxed text-zinc-400">{body}</p>
        </div>
    )
}

/* ------------------------------------------------------------------ content */

const AUDIT = [
    ["ask", "priya", "2 sources cited"],
    ["save", "crm-sync", "14 items"],
    ["legal_hold", "acme-dispute", "set"],
    ["subject_access", "j.doe", "export ready"],
    ["ask", "tom", "1 source cited"],
    ["forget", "mem_8f2", "removed"],
    ["retention_policy", "support", "updated"],
    ["export", "admin", "audit log"],
]

const OFFERS = [
    {
        name: "Platform",
        who: "For developers and product teams",
        price: "$0",
        unit: "to start",
        items: ["Free: 2M memory tokens, 10,000 recalls a month", "Pro $15 and Scale $199 a month", "API, TypeScript SDK and MCP server", "Enterprise volumes and terms"],
        cta: { label: "Start for free", href: SIGNUP },
        featured: false,
    },
    {
        name: "Hypersave Deploy",
        who: "We set it up with you in about three weeks",
        price: "Fixed fee",
        unit: "",
        items: ["Connect your systems and map permissions", "Load history, set retention and legal hold", "Wire memory into the AI tools you use", "Signed leak-test report at handover"],
        cta: { label: "Plan a deployment", href: DEPLOY },
        featured: true,
    },
    {
        name: "Managed Memory",
        who: "We run it with you, every month",
        price: "Monthly",
        unit: "",
        items: ["Connector health and permission reconciliation", "A monthly leak audit", "Governance pack: what your AIs read and wrote", "Joiner and leaver handovers"],
        cta: { label: "Talk to us", href: TALK },
        featured: false,
    },
]

const CONTROLS = [
    { icon: MapPin, title: "Stored in Stockholm", body: "AWS eu-north-1, with 14-day point-in-time recovery and encrypted hourly backups." },
    { icon: Lock, title: "Encrypted", body: "TLS in transit. Database storage encrypted with AWS KMS; backups encrypted at rest." },
    { icon: Layers3, title: "Isolated", body: "Every memory is scoped to its account and namespace, enforced in the write path and tested every release." },
    { icon: KeyRound, title: "Access control", body: "Roles for owners, admins, members and viewers. API keys stored only as hashes, scopable to namespaces." },
    { icon: Sparkles, title: "No training", body: "Answers come from Azure OpenAI's EU data zone; embeddings from Google Vertex AI in the US. Neither trains on your data." },
    { icon: ScrollText, title: "On the record", body: "Audit log with export, data export, retention policies, legal hold and subject-access requests." },
]

const NEXT = [
    "Hosted MCP endpoint for ChatGPT, Claude and Copilot",
    "Microsoft 365, SharePoint and Teams with permission sync",
    "Google Drive",
    "Permissions in the SDK and MCP server",
    "Workspace console",
    "Python SDK",
    "Open benchmarks for quality and leaks",
]

const FAQ = [
    {
        q: "Won't the AI vendors build this themselves?",
        a: "Each vendor's memory lives inside its own product. In December 2026 a group of AI companies agreed to make files and skills portable between agents while letting memories stay private inside each one. Your company uses several AIs at once, so its memory, and the permissions, retention and deletion around it, has to sit outside any one of them.",
    },
    {
        q: "Where is our data stored and processed?",
        a: "Everything you save is stored on AWS in Stockholm (eu-north-1). Answers are written by models in Azure OpenAI's EU data zone. Search embeddings are created on Google Vertex AI in the US, and scanned documents and a fallback model run on Vertex AI's global endpoint, so that processing happens outside the EU. All providers are under enterprise terms that don't use your data for training.",
    },
    {
        q: "How is this different from a vector database or RAG?",
        a: "A vector store returns similar text. Hypersave extracts facts, tracks which one is current, filters by who is asking, cites its sources and keeps an audit trail, so you don't build those layers yourself.",
    },
    {
        q: "What happens to data we delete?",
        a: "A hard delete removes it from the live database straight away, and it stops appearing in answers. Copies inside our encrypted backups age out within 180 days.",
    },
    {
        q: "What does it cost?",
        a: "The platform starts free with 2M memory tokens and 10,000 recalls a month. Pro is $15 a month, Scale $199, and Enterprise is priced to your volume. Deploy and Managed Memory are quoted per company.",
    },
    {
        q: "What is a leak-test report?",
        a: "At the end of a Deploy we test that people can't retrieve what they aren't allowed to see, including straight after access is revoked, and hand you the signed results.",
    },
]

/* ------------------------------------------------------------------ page */

export default function Home() {
    return (
        <main className="home-dark relative overflow-hidden bg-[#07080a] text-zinc-300">
            {/* ============================== HERO ============================== */}
            <section className="relative pt-36 md:pt-44">
                <div className="line-grid-dark mask-fade-y pointer-events-none absolute inset-x-0 top-0 h-[900px]" />
                <div className="pointer-events-none absolute left-1/2 top-[-260px] h-[720px] w-[1100px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(45,212,191,0.20),transparent)]" />

                <W className="relative text-center">
                    <a
                        href="#product"
                        className="hs-rise inline-flex items-center gap-2 border border-white/10 bg-white/[0.04] py-1 pl-1 pr-3 text-[12.5px] text-zinc-300 transition-colors hover:border-white/20"
                    >
                        <span className="bg-teal-400/15 px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-teal-300">New</span>
                        Permission-aware company memory
                        <ArrowRight className="h-3.5 w-3.5 text-zinc-500" />
                    </a>

                    <h1
                        className="hs-rise text-gradient mx-auto mt-8 max-w-[15ch] text-balance text-[3.1rem] font-semibold leading-[0.98] tracking-[-0.05em] sm:text-[4.4rem] md:text-[5.6rem]"
                        style={{ animationDelay: "80ms" }}
                    >
                        Memory for every AI at work.
                    </h1>

                    <p
                        className="hs-rise mx-auto mt-7 max-w-[40rem] text-balance text-[17px] leading-relaxed text-zinc-400 md:text-[19px]"
                        style={{ animationDelay: "160ms" }}
                    >
                        One shared memory for Claude, Copilot, Cursor and your own agents. Each person&apos;s AI recalls only
                        what they&apos;re allowed to see, cites its sources, and forgets on command.
                    </p>

                    <div className="hs-rise mt-10 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "240ms" }}>
                        <Cta href={SIGNUP} size="lg">
                            Start for free
                        </Cta>
                        <Cta href={TALK} size="lg" kind="ghost">
                            Talk to us
                        </Cta>
                    </div>
                    <p className="hs-rise mt-5 font-mono text-[12px] text-zinc-500" style={{ animationDelay: "300ms" }}>
                        Free plan · 2M tokens a month · Stored in the EU
                    </p>
                </W>

                {/* product shot */}
                <W className="relative mt-16 md:mt-20">
                    <div className="pointer-events-none absolute inset-x-[10%] top-10 h-[70%] bg-teal-400/20 blur-[120px]" />
                    <div className="hs-tilt-in relative" style={{ animationDelay: "200ms" }}>
                        <HeroConsole />
                    </div>
                </W>
            </section>

            {/* ============================== WORKS WITH ============================== */}
            <W className="py-20 md:py-24">
                <ConnectStrip />
            </W>

            {/* ============================== STATEMENT ============================== */}
            <W className="pb-20 md:pb-28">
                <p className="max-w-[60rem] text-balance text-[1.75rem] font-medium leading-[1.2] tracking-[-0.03em] text-white md:text-[2.6rem]">
                    Every AI at work wants to remember everything.{" "}
                    <span className="text-zinc-500">
                        Hypersave decides who it remembers it for: recall that follows your permissions, answers that cite
                        their sources, and deletion that actually deletes, in one memory every model can use.
                    </span>
                </p>
            </W>

            {/* ============================== PRODUCT BENTO ============================== */}
            <section id="product" className="scroll-mt-24 pb-20 md:pb-28">
                <W>
                    <Label>Product</Label>
                    <H2>Governance, built into memory.</H2>

                    <div className="mt-14 grid gap-4 md:grid-cols-6">
                        {/* 1. permission-aware recall */}
                        <Card className="md:col-span-4">
                            <CardText
                                k="01 · Permission-aware recall"
                                title="Same question. Different people. Correct answers."
                                body="Recall runs as the person asking. Items keep the access rules of their source, and revoking access changes the very next answer."
                            />
                            <div className="relative grid grid-cols-2 gap-3 px-7 pb-7">
                                {[
                                    { who: "Priya · Sales", rows: [true, true, true, false] },
                                    { who: "Tom · Support", rows: [false, false, true, false] },
                                ].map((col) => (
                                    <div key={col.who} className="border border-white/[0.08] bg-black/30 p-3">
                                        <p className="mb-2.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-zinc-500">{col.who}</p>
                                        {["Renewal 2027 deal", "Approval FIN-2291", "Ticket #4821", "Salary bands 2027"].map((d, i) => (
                                            <div
                                                key={d}
                                                className={`mb-1.5 flex items-center justify-between gap-2 border px-2.5 py-1.5 text-[11.5px] last:mb-0 ${
                                                    col.rows[i] ? "border-white/10 text-zinc-200" : "border-white/[0.04] text-zinc-600"
                                                }`}
                                            >
                                                {col.rows[i] ? (
                                                    <span>{d}</span>
                                                ) : (
                                                    <span>
                                                        <span aria-hidden className="select-none blur-[3px]">Restricted item</span>
                                                        <span className="sr-only">Restricted</span>
                                                    </span>
                                                )}
                                                {col.rows[i] ? (
                                                    <Check className="h-3 w-3 text-teal-300" strokeWidth={2.5} />
                                                ) : (
                                                    <Lock className="h-3 w-3" />
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        </Card>

                        {/* 2. time-aware */}
                        <Card className="md:col-span-2">
                            <CardText k="02 · Always current" title="Knows what's true now." body="New facts supersede old ones and the history is kept." />
                            <div className="relative px-7 pb-7">
                                {[
                                    { d: "3 Sep", t: "15% offered", old: true },
                                    { d: "28 Oct", t: "16% counter", old: true },
                                    { d: "12 Nov", t: "18% approved", old: false },
                                ].map((e) => (
                                    <div key={e.d} className="relative mb-3 flex items-center gap-4 last:mb-0">
                                        <span
                                            className={`relative z-10 h-2.5 w-2.5 shrink-0 border ${e.old ? "border-white/25 bg-[#0b0c0f]" : "border-teal-300 bg-teal-400 shadow-[0_0_14px_rgba(45,212,191,0.8)]"}`}
                                        />
                                        <span className="w-12 font-mono text-[11px] text-zinc-500">{e.d}</span>
                                        <span className={`text-[13px] ${e.old ? "text-zinc-600 line-through decoration-zinc-700" : "font-medium text-white"}`}>{e.t}</span>
                                        {!e.old && <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.12em] text-teal-300">current</span>}
                                    </div>
                                ))}
                            </div>
                        </Card>

                        {/* 3. cited */}
                        <Card className="md:col-span-2">
                            <CardText k="03 · Cited answers" title="Every answer shows its work." body="Answers list the documents they came from, so people can check before they act." />
                            <div className="px-7 pb-7">
                                <div className="border border-white/[0.08] bg-black/30 p-3.5 text-[13px] leading-relaxed text-zinc-300">
                                    Acme renews at 18% off list
                                    <sup className="ml-0.5 bg-teal-400/15 px-1 font-mono text-[10px] text-teal-300">1</sup>, approved by Finance
                                    <sup className="ml-0.5 bg-teal-400/15 px-1 font-mono text-[10px] text-teal-300">2</sup>.
                                    <div className="mt-3 flex flex-wrap gap-1.5">
                                        {["CRM · Renewal 2027", "Finance · FIN-2291"].map((s, i) => (
                                            <span key={s} className="flex items-center gap-1.5 border border-white/10 px-2 py-1 text-[11px] text-zinc-400">
                                                <span className="font-mono text-teal-300">{i + 1}</span>
                                                <FileText className="h-3 w-3" />
                                                {s}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </Card>

                        {/* 4. forget */}
                        <Card className="md:col-span-2">
                            <CardText k="04 · Lawful memory" title="Forgets on command." body="Forget, export, retention, legal hold and subject-access requests, built in." />
                            <div className="px-7 pb-7">
                                <div className="border border-white/[0.08] bg-black/40 p-3.5 font-mono text-[11.5px] leading-[1.8]">
                                    <p className="truncate text-zinc-500">
                                        <span className="text-sky-300">DELETE</span> /v1/forget/memories/mem_8f2
                                    </p>
                                    <p className="text-teal-300">✓ removed from the live database</p>
                                    <p className="text-teal-300">✓ excluded from future answers</p>
                                    <p className="text-zinc-600">✓ audit entry written</p>
                                </div>
                            </div>
                        </Card>

                        {/* 5. EU */}
                        <Card className="md:col-span-2">
                            <CardText k="05 · Stored in the EU" title="Your memory lives in Stockholm." body="AWS eu-north-1, with point-in-time recovery and encrypted backups." />
                            <div className="relative mx-7 mb-7 h-[118px] overflow-hidden border border-white/[0.08] bg-black/30">
                                <div className="dot-grid absolute inset-0" />
                                <div className="absolute left-[30%] top-[42%]">
                                    <span className="hs-ping absolute inline-flex h-3 w-3 bg-teal-400" />
                                    <span className="relative inline-flex h-3 w-3 bg-teal-300 shadow-[0_0_16px_rgba(45,212,191,0.9)]" />
                                </div>
                                <span className="absolute left-[30%] top-[42%] ml-6 mt-[-1px] font-mono text-[10.5px] text-zinc-300">eu-north-1 · Stockholm</span>
                            </div>
                        </Card>

                        {/* 6. audit */}
                        <Card className="md:col-span-6">
                            <div className="grid md:grid-cols-[0.9fr_1.1fr]">
                                <CardText
                                    k="06 · Audit log"
                                    title="A record your reviewers can actually read."
                                    body="Reads, writes and governance actions are recorded for your account, with an export for review. When someone asks what an AI saw, you have the answer."
                                />
                                <div className="relative m-7 mt-0 h-[180px] overflow-hidden border border-white/[0.08] bg-black/40 md:mt-7">
                                    <div className="hs-ticker">
                                        {[...AUDIT, ...AUDIT].map(([a, who, d], i) => (
                                            <div key={i} className="grid grid-cols-[140px_110px_1fr] border-b border-white/[0.05] px-4 py-2 font-mono text-[11.5px]">
                                                <span className={a === "ask" ? "text-teal-300" : a === "forget" ? "text-rose-300" : "text-sky-300"}>{a}</span>
                                                <span className="text-zinc-400">{who}</span>
                                                <span className="text-zinc-600">{d}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#0d0e11] to-transparent" />
                                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#0d0e11] to-transparent" />
                                </div>
                            </div>
                        </Card>
                    </div>
                </W>
            </section>

            {/* ============================== DEVELOPERS ============================== */}
            <section id="developers" className="relative scroll-mt-24 border-y border-white/[0.06] py-20 md:py-28">
                <div className="pointer-events-none absolute right-[-200px] top-1/2 h-[600px] w-[600px] -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(45,212,191,0.12),transparent)]" />
                <W className="relative grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
                    <div>
                        <Label>Developers</Label>
                        <H2>Two calls. That&apos;s the integration.</H2>
                        <p className="mt-6 max-w-md text-[17px] leading-relaxed text-zinc-400">
                            Save with one call, ask with another. Supersession, citations and deletion are handled for you. Asking
                            as a specific person, with their permissions, is on the REST API today.
                        </p>
                        <ul className="mt-8 space-y-2.5 text-[14px]">
                            {[
                                ["REST API", "live"],
                                ["TypeScript SDK", "npm i hypersave"],
                                ["MCP server", "13 tools"],
                                ["Python SDK", "coming"],
                            ].map(([k, v]) => (
                                <li key={k} className="flex max-w-md items-center justify-between border-b border-white/[0.07] pb-2.5">
                                    <span className="text-zinc-200">{k}</span>
                                    <span className="font-mono text-[12px] text-zinc-500">{v}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-9 flex flex-wrap gap-3">
                            <Cta href={SIGNUP}>Get your API key</Cta>
                            <Cta href={DOCS} kind="ghost">
                                Read the docs
                            </Cta>
                        </div>
                    </div>
                    <DevTabs />
                </W>
            </section>

            {/* ============================== WAYS TO BUY ============================== */}
            <section className="py-20 md:py-28">
                <W>
                    <div className="text-center">
                        <Label>Pricing</Label>
                        <H2 className="mx-auto max-w-3xl">Start free. Scale with help.</H2>
                    </div>
                    <div className="mt-14 grid gap-4 lg:grid-cols-3">
                        {OFFERS.map((o) => (
                            <div
                                key={o.name}
                                className={`edge-light relative flex flex-col border p-8 ${
                                    o.featured
                                        ? "border-teal-400/40 bg-gradient-to-b from-teal-400/[0.10] to-transparent shadow-[0_0_80px_-20px_rgba(45,212,191,0.35)]"
                                        : "border-white/[0.08] bg-white/[0.02]"
                                }`}
                            >
                                <h3 className="text-[15px] font-semibold text-white">{o.name}</h3>
                                <p className="mt-1 text-[13.5px] text-zinc-500">{o.who}</p>
                                <p className="mt-7 text-[2.4rem] font-semibold tracking-[-0.04em] text-white">
                                    {o.price}
                                    {o.unit && <span className="ml-2 text-[15px] font-normal tracking-normal text-zinc-500">{o.unit}</span>}
                                </p>
                                <ul className="mt-7 flex-1 space-y-3">
                                    {o.items.map((it) => (
                                        <li key={it} className="flex gap-3 text-[14px] leading-snug text-zinc-300">
                                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-300" strokeWidth={2.2} />
                                            {it}
                                        </li>
                                    ))}
                                </ul>
                                <div className="mt-9">
                                    <Cta href={o.cta.href} kind={o.featured ? "primary" : "ghost"}>
                                        {o.cta.label}
                                    </Cta>
                                </div>
                            </div>
                        ))}
                    </div>
                    <p className="mt-6 text-center text-[13px] text-zinc-500">
                        Full plan details on the{" "}
                        <a href="/pricing" className="text-zinc-300 underline decoration-white/20 underline-offset-4 hover:decoration-white">
                            pricing page
                        </a>
                        .
                    </p>
                </W>
            </section>

            {/* ============================== SECURITY ============================== */}
            <section id="security" className="scroll-mt-24 border-t border-white/[0.06] py-20 md:py-28">
                <W>
                    <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                        <div>
                            <Label>Security</Label>
                            <H2>Ready for your security review.</H2>
                            <p className="mt-6 max-w-sm text-[16px] leading-relaxed text-zinc-400">
                                Plain answers about where your data lives, who can reach it and how it&apos;s removed.
                            </p>
                            <a href="/security" className="mt-8 inline-flex items-center gap-1.5 text-[14px] font-medium text-teal-300 hover:text-teal-200">
                                Read the security overview <ArrowUpRight className="h-4 w-4" />
                            </a>
                        </div>
                        <div className="grid gap-px border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2">
                            {CONTROLS.map((c) => (
                                <div key={c.title} className="bg-[#07080a] p-6">
                                    <c.icon className="h-5 w-5 text-teal-300" strokeWidth={1.6} />
                                    <h3 className="mt-4 text-[15.5px] font-semibold text-white">{c.title}</h3>
                                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-zinc-400">{c.body}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </W>
            </section>

            {/* ============================== NEXT ============================== */}
            <section className="border-t border-white/[0.06] py-20">
                <W className="flex flex-col gap-6 md:flex-row md:items-center md:gap-12">
                    <p className="shrink-0 font-mono text-[11.5px] uppercase tracking-[0.18em] text-zinc-500">Shipping next</p>
                    <ul className="flex flex-wrap gap-2">
                        {NEXT.map((n) => (
                            <li key={n} className="border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 text-[13px] text-zinc-400">
                                {n}
                            </li>
                        ))}
                    </ul>
                </W>
            </section>

            {/* ============================== FAQ ============================== */}
            <section className="border-t border-white/[0.06] py-20 md:py-28">
                <W className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                    <div>
                        <Label>FAQ</Label>
                        <H2>Questions, answered.</H2>
                        <p className="mt-6 text-[15px] text-zinc-500">
                            Something else?{" "}
                            <a href="mailto:sales@hypersave.io" className="text-zinc-200 underline decoration-white/20 underline-offset-4 hover:decoration-white">
                                sales@hypersave.io
                            </a>
                        </p>
                    </div>
                    <div className="border-t border-white/[0.08]">
                        {FAQ.map((f) => (
                            <details key={f.q} className="group border-b border-white/[0.08]">
                                <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-6 py-5 text-[16px] font-medium text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 [&::-webkit-details-marker]:hidden">
                                    {f.q}
                                    <span aria-hidden className="text-xl text-zinc-500 transition-transform duration-200 group-open:rotate-45">
                                        +
                                    </span>
                                </summary>
                                <p className="max-w-2xl pb-6 text-[15px] leading-relaxed text-zinc-400">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </W>
            </section>

            {/* ============================== FINAL CTA ============================== */}
            <section className="relative overflow-hidden border-t border-white/[0.06] py-32 md:py-44">
                <div className="line-grid-dark mask-fade-y pointer-events-none absolute inset-0" />
                <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[900px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(45,212,191,0.22),transparent)]" />
                <W className="relative text-center">
                    <h2 className="text-gradient mx-auto max-w-[16ch] text-balance text-[2.8rem] font-semibold leading-[1] tracking-[-0.05em] md:text-[4.8rem]">
                        Give every AI a memory you control.
                    </h2>
                    <p className="mx-auto mt-6 max-w-lg text-[17px] text-zinc-400">Start free in minutes, or let us set it up across your company.</p>
                    <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                        <Cta href={SIGNUP} size="lg">
                            Start for free
                        </Cta>
                        <Cta href={TALK} size="lg" kind="ghost">
                            Talk to us
                        </Cta>
                    </div>
                </W>
            </section>
        </main>
    )
}
