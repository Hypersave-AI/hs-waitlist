import {
    ArrowRight,
    ArrowUpRight,
    CheckCircle2,
    Clock3,
    Database,
    FileSearch,
    Globe2,
    KeyRound,
    Layers3,
    Lock,
    MapPin,
    ScrollText,
    ShieldCheck,
    Sparkles,
    Trash2,
    Users,
} from "lucide-react"
import { Container, Section, Button, LiveDot } from "../components/site/ui"
import { PersonaDemo } from "../components/home/PersonaDemo"
import { ConnectStrip } from "../components/home/ConnectStrip"
import { DevTabs } from "../components/home/DevTabs"

const SIGNUP = "https://platform.hypersave.io/signup"
const DOCS = "https://docs.hypersave.io"
const TALK = "mailto:sales@hypersave.io?subject=Hypersave%20for%20our%20company"
const DEPLOY = "mailto:sales@hypersave.io?subject=Hypersave%20Deploy"

/* ------------------------------------------------------------------ helpers */

function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
    return (
        <p className={`flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] ${dark ? "text-zinc-400" : "text-zinc-500"}`}>
            <span className="h-1.5 w-1.5 bg-accent" />
            {children}
        </p>
    )
}

function Heading({ children, dark = false, className = "" }: { children: React.ReactNode; dark?: boolean; className?: string }) {
    return (
        <h2
            className={`mt-5 max-w-3xl text-balance font-display text-[2.1rem] leading-[1.04] md:text-[3rem] ${dark ? "text-white" : "text-zinc-950"} ${className}`}
        >
            {children}
        </h2>
    )
}

function Lead({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
    return <p className={`mt-5 max-w-2xl text-[17px] leading-relaxed ${dark ? "text-zinc-400" : "text-zinc-500"}`}>{children}</p>
}

const Serif = ({ children }: { children: React.ReactNode }) => <span className="accent-serif">{children}</span>

/* ------------------------------------------------------------------ content */

const PROBLEMS = [
    {
        n: "01",
        title: "Scattered",
        body: "Context saved in one assistant is invisible to the next. People repeat themselves, and agents start from zero.",
    },
    {
        n: "02",
        title: "Overshared",
        body: "An assistant that remembers everything can repeat it to anyone. Deal terms, salary bands and HR notes don't belong in every answer.",
    },
    {
        n: "03",
        title: "Unaccountable",
        body: "No source behind an answer, no record of who saw what, and no clean way to delete it when an employee or customer asks.",
    },
]

const ACL_ROWS = [
    { doc: "Acme · Renewal 2027 deal", who: ["Sales"] },
    { doc: "Approval FIN-2291", who: ["Sales", "Finance"] },
    { doc: "Ticket #4821", who: ["Everyone"] },
    { doc: "Salary bands 2027", who: ["HR"] },
]

const LAWFUL = ["Forget on command", "Export", "Retention policies", "Legal hold", "Subject-access requests"]

const STEPS = [
    {
        n: "01",
        title: "Connect",
        body: "Save documents, messages and records over the API, MCP or a connector. Each item carries who is allowed to see it.",
    },
    {
        n: "02",
        title: "Govern",
        body: "Set roles, retention and legal holds, and map people to the identities your systems already use.",
    },
    {
        n: "03",
        title: "Recall",
        body: "Any AI asks as a specific person. Hypersave filters by permission, checks which facts are current, and answers with citations.",
    },
]

const TRACE = [
    ["identity resolved", "priya · sales"],
    ["permission filter", "visible sources only"],
    ["search + fusion", "facts · graph · keyword"],
    ["time check", "newest fact wins"],
    ["answer verified", "2 citations"],
    ["audit written", "account log"],
]

const OFFERS = [
    {
        name: "Platform",
        who: "For developers and product teams",
        price: "From $0",
        unit: "/ month",
        items: [
            "Free: 2M memory tokens, 10,000 recalls a month",
            "Pro $15 and Scale $199 a month",
            "API, TypeScript SDK and MCP server",
            "Enterprise volumes and terms",
        ],
        cta: { label: "See pricing", href: "/pricing" },
        featured: false,
    },
    {
        name: "Hypersave Deploy",
        who: "A fixed-scope setup, about three weeks",
        price: "Fixed fee",
        unit: "",
        items: [
            "Connect your systems and map permissions",
            "Load history, set retention and legal hold",
            "Wire memory into the AI tools you use",
            "Signed leak-test report at handover",
        ],
        cta: { label: "Plan a deployment", href: DEPLOY },
        featured: true,
    },
    {
        name: "Managed Memory",
        who: "We run it with you, every month",
        price: "Monthly",
        unit: "",
        items: [
            "Connector health and permission reconciliation",
            "A monthly leak audit",
            "Governance pack: what your AIs read and wrote",
            "Joiner and leaver handovers",
        ],
        cta: { label: "Talk to us", href: TALK },
        featured: false,
    },
]

const CONTROLS = [
    {
        icon: MapPin,
        title: "Where your data lives",
        body: "AWS in Stockholm (eu-north-1), with 14-day point-in-time recovery and encrypted backups every hour.",
    },
    {
        icon: Lock,
        title: "Encryption",
        body: "TLS in transit. Database storage encrypted with AWS KMS, and backups encrypted at rest.",
    },
    {
        icon: Layers3,
        title: "Isolation",
        body: "Every memory is scoped to its account and namespace, enforced in the database write path and tested on every release.",
    },
    {
        icon: KeyRound,
        title: "Access",
        body: "Role-based access for owners, admins, members and viewers. API keys are stored only as hashes and can be limited to namespaces.",
    },
    {
        icon: Sparkles,
        title: "Model use",
        body: "Answers come from Azure OpenAI in its EU data zone. Search embeddings are created on Google Vertex AI in the US, and scanned documents use its global endpoint. All providers are under enterprise terms that don't train on your data.",
    },
    {
        icon: ScrollText,
        title: "Records",
        body: "An audit log with export, full data export, retention policies, legal hold and subject-access requests.",
    },
]

const NEXT = [
    { title: "Hosted MCP endpoint", body: "Connect ChatGPT, Claude and Copilot in a few clicks, with nothing to install." },
    { title: "Microsoft 365, SharePoint and Teams", body: "Connectors that sync each document's permissions along with its content." },
    { title: "Google Drive", body: "The same permission sync for Google Workspace." },
    { title: "Workspace console", body: "Compare permission-correct answers side by side, review the audit log and run the forget flow." },
    { title: "Permissions in the SDK and MCP", body: "Ask-as-a-person with permissions, in the TypeScript SDK and MCP server, not only over REST." },
    { title: "Python SDK", body: "A typed Python client on PyPI, matching the TypeScript SDK." },
    { title: "Open benchmarks", body: "A public harness for answer quality and permission leaks, with every run published." },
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
        q: "Do you train models on our data?",
        a: "No. Hypersave doesn't train models, and our model providers' enterprise terms don't allow your data to be used for training.",
    },
    {
        q: "How is this different from a vector database or RAG?",
        a: "A vector store returns similar text. Hypersave extracts facts, tracks which one is current, filters by who is asking, cites its sources and keeps an audit trail, so you don't have to build those layers yourself.",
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
        <main className="bg-white">
            {/* ============================ HERO ============================ */}
            <section className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40">
                <div className="hairline-grid mask-fade-b pointer-events-none absolute inset-0 opacity-60" />
                <Container className="relative grid items-center gap-14 lg:grid-cols-[1.04fr_1fr] lg:gap-16">
                    <div>
                        <p className="hs-rise inline-flex items-center gap-2 border border-zinc-200 bg-white px-3 py-1.5 text-[12px] font-medium text-zinc-600">
                            <LiveDot /> Governed memory for AI at work
                        </p>
                        <h1
                            className="hs-rise mt-7 text-balance font-display text-[2.75rem] leading-[1.0] text-zinc-950 sm:text-[3.4rem] md:text-[4.1rem]"
                            style={{ animationDelay: "60ms" }}
                        >
                            Company memory for every AI. <Serif>Governed</Serif> by you.
                        </h1>
                        <p
                            className="hs-rise mt-6 max-w-xl text-[18px] leading-relaxed text-zinc-500"
                            style={{ animationDelay: "120ms" }}
                        >
                            Hypersave is the memory layer your AI tools and agents share. Each person&apos;s AI recalls only
                            what they&apos;re allowed to see, cites its sources, and forgets on command.
                        </p>
                        <div className="hs-rise mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "180ms" }}>
                            <Button href={SIGNUP} size="lg" arrow>
                                Get your API key
                            </Button>
                            <Button href={TALK} size="lg" variant="ghost">
                                Talk to us
                            </Button>
                        </div>
                        <ul
                            className="hs-rise mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-zinc-500"
                            style={{ animationDelay: "240ms" }}
                        >
                            <li className="flex items-center gap-2">
                                <Globe2 className="h-4 w-4 text-accent" strokeWidth={1.7} /> Stored in the EU
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircle2 className="h-4 w-4 text-accent" strokeWidth={1.7} /> Free tier, 2M tokens a month
                            </li>
                            <li className="flex items-center gap-2">
                                <ShieldCheck className="h-4 w-4 text-accent" strokeWidth={1.7} /> No training on your data
                            </li>
                        </ul>
                    </div>
                    <div className="hs-rise" style={{ animationDelay: "160ms" }}>
                        <PersonaDemo />
                    </div>
                </Container>
            </section>

            <ConnectStrip />

            {/* ============================ PROBLEM ============================ */}
            <Section>
                <Container>
                    <Eyebrow>The problem</Eyebrow>
                    <Heading>
                        Every AI keeps its own memory. <Serif>Nobody</Serif> governs it.
                    </Heading>
                    <Lead>
                        Your teams use several assistants at once. Each remembers in its own silo, and none of them knows who
                        is allowed to know what.
                    </Lead>
                    <div className="mt-14 grid border-t border-zinc-200 md:grid-cols-3">
                        {PROBLEMS.map((p, i) => (
                            <div key={p.n} className={`py-8 md:px-8 ${i > 0 ? "border-t border-zinc-200 md:border-l md:border-t-0" : "md:pl-0"}`}>
                                <span className="font-mono text-[12px] text-accent">{p.n}</span>
                                <h3 className="mt-3 text-xl font-semibold text-zinc-950">{p.title}</h3>
                                <p className="mt-2.5 text-[15px] leading-relaxed text-zinc-500">{p.body}</p>
                            </div>
                        ))}
                    </div>
                    <blockquote className="mt-6 border-l-2 border-accent bg-zinc-50 px-6 py-5 text-[15px] leading-relaxed text-zinc-600">
                        In December 2026 a group of AI companies signed a letter making files and skills portable between
                        agents, while letting memories stay private inside each one.
                    </blockquote>
                </Container>
            </Section>

            {/* ============================ PRODUCT BENTO ============================ */}
            <Section id="product" className="border-t border-zinc-200 bg-zinc-50/60">
                <Container>
                    <Eyebrow>The product</Eyebrow>
                    <Heading>
                        Memory your <Serif>security team</Serif> can sign off.
                    </Heading>
                    <Lead>
                        Everything your AI tools remember about the company passes through one layer, with the controls built
                        in rather than bolted on.
                    </Lead>

                    <div className="mt-14 grid gap-px border border-zinc-200 bg-zinc-200 md:grid-cols-6">
                        {/* Permission-aware recall */}
                        <div className="bg-white p-7 md:col-span-4 md:p-9">
                            <div className="flex items-center gap-2.5 text-accent">
                                <Users className="h-5 w-5" strokeWidth={1.7} />
                                <span className="font-mono text-[11px] uppercase tracking-[0.14em]">Permission-aware recall</span>
                            </div>
                            <h3 className="mt-4 text-2xl font-semibold text-zinc-950">Answers only from what the asker may see.</h3>
                            <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-zinc-500">
                                Recall runs as the person asking. Items keep the access rules of their source, and revoking
                                access takes effect on the next answer.
                            </p>
                            <div className="mt-7 border border-zinc-200">
                                <div className="grid grid-cols-[1fr_auto] border-b border-zinc-200 bg-zinc-50 px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-zinc-400">
                                    <span>Item</span>
                                    <span>Visible to</span>
                                </div>
                                {ACL_ROWS.map((r) => (
                                    <div key={r.doc} className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-zinc-100 px-4 py-2.5 last:border-b-0">
                                        <span className="truncate text-[13px] text-zinc-700">{r.doc}</span>
                                        <span className="flex gap-1.5">
                                            {r.who.map((w) => (
                                                <span key={w} className="border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10.5px] text-zinc-600">
                                                    {w}
                                                </span>
                                            ))}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Cited answers */}
                        <div className="bg-white p-7 md:col-span-2 md:p-9">
                            <div className="flex items-center gap-2.5 text-accent">
                                <FileSearch className="h-5 w-5" strokeWidth={1.7} />
                                <span className="font-mono text-[11px] uppercase tracking-[0.14em]">Cited answers</span>
                            </div>
                            <h3 className="mt-4 text-xl font-semibold text-zinc-950">Check it before you act on it.</h3>
                            <p className="mt-3 text-[15px] leading-relaxed text-zinc-500">
                                Answers list the documents they came from, so people can check them before acting.
                            </p>
                            <div className="mt-6 border border-zinc-200 bg-zinc-50 p-4 text-[13px] leading-relaxed text-zinc-700">
                                Acme renews at 18% off list
                                <span className="ml-1 font-mono text-[11px] text-accent">[1]</span>, approved by Finance
                                <span className="ml-1 font-mono text-[11px] text-accent">[2]</span>.
                            </div>
                        </div>

                        {/* Time-aware facts */}
                        <div className="bg-white p-7 md:col-span-2 md:p-9">
                            <div className="flex items-center gap-2.5 text-accent">
                                <Clock3 className="h-5 w-5" strokeWidth={1.7} />
                                <span className="font-mono text-[11px] uppercase tracking-[0.14em]">Time-aware facts</span>
                            </div>
                            <h3 className="mt-4 text-xl font-semibold text-zinc-950">Knows what&apos;s true now.</h3>
                            <p className="mt-3 text-[15px] leading-relaxed text-zinc-500">
                                New facts supersede old ones and the history is kept, so you can ask what was true then.
                            </p>
                            <ol className="mt-6 space-y-2 font-mono text-[12px]">
                                <li className="flex items-center justify-between border border-zinc-200 px-3 py-2 text-zinc-400 line-through decoration-zinc-300">
                                    <span>15% offered</span>
                                    <span>3 Sep</span>
                                </li>
                                <li className="flex items-center justify-between border border-accent/40 bg-accent-soft px-3 py-2 text-zinc-800">
                                    <span>18% approved</span>
                                    <span className="text-accent">current</span>
                                </li>
                            </ol>
                        </div>

                        {/* Lawful memory */}
                        <div className="bg-white p-7 md:col-span-2 md:p-9">
                            <div className="flex items-center gap-2.5 text-accent">
                                <Trash2 className="h-5 w-5" strokeWidth={1.7} />
                                <span className="font-mono text-[11px] uppercase tracking-[0.14em]">Lawful memory</span>
                            </div>
                            <h3 className="mt-4 text-xl font-semibold text-zinc-950">Forgets when it should.</h3>
                            <p className="mt-3 text-[15px] leading-relaxed text-zinc-500">
                                The data-protection tools your legal team asks for, built into the memory itself.
                            </p>
                            <ul className="mt-6 flex flex-wrap gap-1.5">
                                {LAWFUL.map((l) => (
                                    <li key={l} className="border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[12px] text-zinc-600">
                                        {l}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Audit log */}
                        <div className="bg-white p-7 md:col-span-2 md:p-9">
                            <div className="flex items-center gap-2.5 text-accent">
                                <ScrollText className="h-5 w-5" strokeWidth={1.7} />
                                <span className="font-mono text-[11px] uppercase tracking-[0.14em]">Audit log</span>
                            </div>
                            <h3 className="mt-4 text-xl font-semibold text-zinc-950">A record your reviewers can read.</h3>
                            <p className="mt-3 text-[15px] leading-relaxed text-zinc-500">
                                Reads, writes and governance actions are recorded for your account, with an export for review.
                            </p>
                            <div className="mt-6 space-y-1 border border-zinc-200 bg-zinc-50 p-3 font-mono text-[11px] text-zinc-500">
                                <p>ask · priya · 2 sources</p>
                                <p>save · crm-sync · 14 items</p>
                                <p className="text-accent">legal_hold · acme-dispute</p>
                            </div>
                        </div>

                        {/* EU hosting */}
                        <div className="flex flex-col justify-between gap-6 bg-zinc-950 p-7 text-white md:col-span-6 md:flex-row md:items-center md:p-9">
                            <div className="flex items-start gap-4">
                                <Database className="mt-1 h-5 w-5 shrink-0 text-accent-bright" strokeWidth={1.7} />
                                <div>
                                    <h3 className="text-xl font-semibold">Stored in the EU, under terms that don&apos;t train on your data.</h3>
                                    <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-zinc-400">
                                        Your memories are stored on AWS in Stockholm. Answers are written in Azure OpenAI&apos;s EU
                                        data zone; search embeddings are created on Google Vertex AI in the US.
                                    </p>
                                </div>
                            </div>
                            <span className="shrink-0 border border-white/15 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-zinc-300">
                                eu-north-1 · Stockholm
                            </span>
                        </div>
                    </div>
                </Container>
            </Section>

            {/* ============================ HOW IT WORKS ============================ */}
            <Section className="border-t border-zinc-200">
                <Container className="grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
                    <div>
                        <Eyebrow>How it works</Eyebrow>
                        <Heading>
                            From question to cited answer, <Serif>in one call</Serif>.
                        </Heading>
                        <ol className="mt-12 space-y-0 border-t border-zinc-200">
                            {STEPS.map((s) => (
                                <li key={s.n} className="grid grid-cols-[3rem_1fr] gap-2 border-b border-zinc-200 py-6">
                                    <span className="font-mono text-[12px] text-accent">{s.n}</span>
                                    <div>
                                        <h3 className="text-lg font-semibold text-zinc-950">{s.title}</h3>
                                        <p className="mt-1.5 text-[15px] leading-relaxed text-zinc-500">{s.body}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </div>
                    <div className="lg:pt-24">
                        <div className="border border-zinc-800 bg-[#0c0d10] font-mono text-[12.5px] shadow-[0_24px_60px_-30px_rgba(9,9,11,0.5)]">
                            <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3">
                                <span className="text-zinc-300">
                                    <span className="text-accent-bright">POST</span> /v1/ask
                                </span>
                                <span className="text-[10.5px] uppercase tracking-[0.14em] text-zinc-500">Illustrative trace</span>
                            </div>
                            <div className="border-b border-white/[0.08] px-5 py-3 text-zinc-400">
                                asker <span className="text-zinc-200">priya@northwind</span>
                                <br />
                                query <span className="text-zinc-200">&quot;What did we agree with Acme?&quot;</span>
                            </div>
                            <ul className="px-5 py-4">
                                {TRACE.map(([step, detail]) => (
                                    <li key={step} className="flex items-center justify-between gap-4 py-1.5">
                                        <span className="flex items-center gap-2.5 text-zinc-200">
                                            <CheckCircle2 className="h-3.5 w-3.5 text-accent-bright" strokeWidth={2} />
                                            {step}
                                        </span>
                                        <span className="truncate text-zinc-500">{detail}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="border-t border-white/[0.08] px-5 py-4 text-[13px] leading-relaxed text-zinc-300">
                                Acme renews at 18% off list for two years, approved by Finance on 12 Nov.{" "}
                                <span className="text-accent-bright">[1] [2]</span>
                            </div>
                        </div>
                    </div>
                </Container>
            </Section>

            {/* ============================ DEVELOPERS ============================ */}
            <Section className="border-t border-zinc-200 bg-zinc-50/60">
                <Container className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
                    <div>
                        <Eyebrow>For developers</Eyebrow>
                        <Heading>
                            Two calls to start. <Serif>No</Serif> permission plumbing.
                        </Heading>
                        <Lead>
                            Save with one call, ask with another. Supersession, citations and deletion are handled for you.
                            Asking as a specific person, with their permissions, is on the REST API today; the SDK and MCP
                            server get it next.
                        </Lead>
                        <ul className="mt-8 grid gap-3 text-[14px] text-zinc-600 sm:grid-cols-2">
                            {[
                                ["REST API", "Live"],
                                ["TypeScript SDK", "npm"],
                                ["MCP server", "13 tools"],
                                ["Python SDK", "Coming"],
                            ].map(([k, v]) => (
                                <li key={k} className="flex items-center justify-between border border-zinc-200 bg-white px-4 py-3">
                                    <span className="font-medium text-zinc-900">{k}</span>
                                    <span className="font-mono text-[11.5px] text-zinc-500">{v}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-9 flex flex-wrap gap-3">
                            <Button href={SIGNUP} arrow>
                                Get your API key
                            </Button>
                            <Button href={DOCS} variant="ghost">
                                Read the docs
                            </Button>
                        </div>
                    </div>
                    <DevTabs />
                </Container>
            </Section>

            {/* ============================ WAYS TO BUY ============================ */}
            <Section className="border-t border-zinc-200">
                <Container>
                    <Eyebrow>Ways to work with us</Eyebrow>
                    <Heading>
                        Start self-serve, or let us <Serif>set it up</Serif> for you.
                    </Heading>
                    <div className="mt-14 grid gap-px border border-zinc-200 bg-zinc-200 lg:grid-cols-3">
                        {OFFERS.map((o) => (
                            <div key={o.name} className={`flex flex-col p-8 md:p-9 ${o.featured ? "bg-zinc-950 text-white" : "bg-white"}`}>
                                <h3 className={`font-mono text-[11px] font-normal uppercase tracking-[0.14em] ${o.featured ? "text-accent-bright" : "text-accent"}`}>
                                    {o.name}
                                </h3>
                                <p className={`mt-2 text-[14px] ${o.featured ? "text-zinc-400" : "text-zinc-500"}`}>{o.who}</p>
                                <p className="mt-6 font-display text-3xl">
                                    {o.price}
                                    {o.unit && <span className={`ml-1 text-base font-normal ${o.featured ? "text-zinc-400" : "text-zinc-400"}`}>{o.unit}</span>}
                                </p>
                                <ul className="mt-6 flex-1 space-y-3">
                                    {o.items.map((it) => (
                                        <li key={it} className={`flex gap-3 text-[14px] leading-snug ${o.featured ? "text-zinc-300" : "text-zinc-600"}`}>
                                            <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${o.featured ? "text-accent-bright" : "text-accent"}`} strokeWidth={1.8} />
                                            {it}
                                        </li>
                                    ))}
                                </ul>
                                <a
                                    href={o.cta.href}
                                    className={`mt-8 inline-flex min-h-[44px] items-center justify-center gap-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                                        o.featured ? "bg-white text-zinc-950 hover:bg-zinc-200" : "border border-zinc-300 text-zinc-900 hover:border-zinc-400 hover:bg-zinc-50"
                                    }`}
                                >
                                    {o.cta.label} <ArrowRight className="h-4 w-4" />
                                </a>
                            </div>
                        ))}
                    </div>
                </Container>
            </Section>

            {/* ============================ SECURITY ============================ */}
            <section id="security" className="relative overflow-hidden bg-zinc-950 py-20 text-white md:py-28">
                <div className="grain pointer-events-none absolute inset-0 opacity-[0.06]" />
                <div className="pointer-events-none absolute -right-40 top-0 h-[28rem] w-[28rem] bg-accent/20 blur-[140px]" />
                <Container className="relative">
                    <Eyebrow dark>Security and data protection</Eyebrow>
                    <Heading dark>
                        Plain answers for your <Serif>security review</Serif>.
                    </Heading>
                    <Lead dark>What we do with your data, where it lives, and how you control it.</Lead>
                    <div className="mt-14 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
                        {CONTROLS.map((c) => (
                            <div key={c.title} className="bg-zinc-950 p-7">
                                <c.icon className="h-5 w-5 text-accent-bright" strokeWidth={1.6} />
                                <h3 className="mt-4 text-[17px] font-semibold">{c.title}</h3>
                                <p className="mt-2 text-[14.5px] leading-relaxed text-zinc-400">{c.body}</p>
                            </div>
                        ))}
                    </div>
                    <a
                        href="/security"
                        className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-accent-bright hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-bright"
                    >
                        Read the security overview <ArrowUpRight className="h-4 w-4" />
                    </a>
                </Container>
            </section>

            {/* ============================ ROADMAP ============================ */}
            <Section className="border-b border-zinc-200">
                <Container>
                    <Eyebrow>What we&apos;re building next</Eyebrow>
                    <Heading>
                        Live today means live. <Serif>Everything else</Serif> is marked.
                    </Heading>
                    <Lead>Everything above works now. These are the next pieces, in the open.</Lead>
                    <div className="mt-14 grid gap-px border border-zinc-200 bg-zinc-200 sm:grid-cols-2 lg:grid-cols-3">
                        {NEXT.map((n) => (
                            <div key={n.title} className="bg-white p-7">
                                <span className="inline-block border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-zinc-500">
                                    Coming
                                </span>
                                <h3 className="mt-4 text-[17px] font-semibold text-zinc-950">{n.title}</h3>
                                <p className="mt-2 text-[14.5px] leading-relaxed text-zinc-500">{n.body}</p>
                            </div>
                        ))}
                    </div>
                </Container>
            </Section>

            {/* ============================ FAQ ============================ */}
            <Section>
                <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                    <div>
                        <Eyebrow>Questions</Eyebrow>
                        <Heading>
                            The questions we <Serif>always</Serif> get.
                        </Heading>
                        <p className="mt-5 text-[15px] leading-relaxed text-zinc-500">
                            Something else? Write to{" "}
                            <a href="mailto:sales@hypersave.io" className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900">
                                sales@hypersave.io
                            </a>
                            .
                        </p>
                    </div>
                    <div className="border-t border-zinc-200">
                        {FAQ.map((f) => (
                            <details key={f.q} className="group border-b border-zinc-200">
                                <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-6 py-5 text-[16px] font-medium text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
                                    {f.q}
                                    <span aria-hidden className="font-mono text-lg text-zinc-400 transition-transform duration-200 group-open:rotate-45">
                                        +
                                    </span>
                                </summary>
                                <p className="max-w-2xl pb-6 text-[15px] leading-relaxed text-zinc-500">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </Container>
            </Section>

            {/* ============================ FINAL CTA ============================ */}
            <Container className="pb-24">
                <div className="relative overflow-hidden border border-zinc-200 bg-accent-soft px-6 py-20 text-center md:py-24">
                    <div className="hairline-grid mask-radial pointer-events-none absolute inset-0 opacity-70" />
                    <div className="relative">
                        <h2 className="mx-auto max-w-3xl text-balance font-display text-[2.2rem] leading-[1.04] text-zinc-950 md:text-[3.2rem]">
                            Give every AI at work a memory <Serif>you control</Serif>.
                        </h2>
                        <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-zinc-500">
                            Start on the free tier today, or talk to us about setting it up across your company.
                        </p>
                        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                            <Button href={SIGNUP} size="lg" arrow>
                                Get your API key
                            </Button>
                            <Button href={TALK} size="lg" variant="ghost">
                                Talk to us
                            </Button>
                        </div>
                    </div>
                </div>
            </Container>
        </main>
    )
}
