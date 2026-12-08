"use client"

import { useId, useState } from "react"
import { AnimatePresence, MotionConfig, motion } from "framer-motion"
import {
    Activity,
    Archive,
    Check,
    FileText,
    History,
    Lock,
    MessageSquareText,
    Plug,
    Search,
    ShieldCheck,
    Undo2,
    Users,
} from "lucide-react"
import { cn } from "../../lib/utils"

/*
 * Hero product shot: a mock of the Hypersave console. The same question, asked
 * as two different people, returns two permission-correct, cited answers.
 * "Revoke Finance access" changes Priya's answer on the next ask.
 * Illustrative data only; labelled as such in the window chrome.
 */

type PersonId = "priya" | "tom"

const PEOPLE: { id: PersonId; name: string; role: string; initials: string; hue: string }[] = [
    { id: "priya", name: "Priya Shah", role: "Sales", initials: "PS", hue: "from-teal-400 to-emerald-500" },
    { id: "tom", name: "Tom Reed", role: "Support", initials: "TR", hue: "from-sky-400 to-indigo-500" },
]

const QUESTION = "What discount did we agree with Acme for the renewal?"

type Source = { id: string; system: string; title: string; groups: string[] }

const SOURCES: Source[] = [
    { id: "crm", system: "CRM", title: "Acme · Renewal 2027 deal", groups: ["sales"] },
    { id: "fin", system: "Finance", title: "Approval FIN-2291", groups: ["sales-finance"] },
    { id: "tkt", system: "Support", title: "Ticket #4821", groups: ["everyone"] },
    { id: "hr", system: "HR", title: "Salary bands 2027", groups: ["hr"] },
]

function canSee(person: PersonId, src: Source, revoked: boolean) {
    if (src.groups.includes("everyone")) return true
    if (person === "priya") {
        if (src.id === "crm") return true
        if (src.id === "fin") return !revoked
    }
    return false
}

function answer(person: PersonId, revoked: boolean) {
    if (person === "tom") {
        return {
            text: (
                <>
                    Nothing you can access covers Acme&apos;s pricing. Their renewal date is{" "}
                    <span className="whitespace-nowrap">
                        <span className="font-medium text-white">1 Feb 2027</span>
                        <Cite n={1} />.
                    </span>
                </>
            ),
            cites: ["tkt"],
            note: { icon: Lock, text: "Restricted sources aren't quoted or hinted at" },
        }
    }
    if (revoked) {
        return {
            text: (
                <>
                    The renewal deal proposes <span className="font-medium text-white">18% off list</span> for{" "}
                    <span className="whitespace-nowrap">
                        two years
                        <Cite n={1} />.
                    </span>
                </>
            ),
            cites: ["crm"],
            note: { icon: History, text: "Replaces the 15% offer from 3 Sep" },
        }
    }
    return {
        text: (
            <>
                Acme renews at <span className="font-medium text-white">18% off list</span> for{" "}
                <span className="whitespace-nowrap">
                    two years
                    <Cite n={1} />,
                </span>{" "}
                approved by Finance on{" "}
                <span className="whitespace-nowrap">
                    12 Nov
                    <Cite n={2} />.
                </span>
            </>
        ),
        cites: ["crm", "fin"],
        note: { icon: History, text: "Replaces the 15% offer from 3 Sep" },
    }
}

function Cite({ n }: { n: number }) {
    return (
        <sup className="ml-0.5 inline-flex h-4 min-w-4 items-center justify-center bg-teal-400/15 px-1 font-mono text-[10px] font-medium text-teal-300">
            {n}
        </sup>
    )
}

const NAV = [
    { icon: MessageSquareText, label: "Ask", active: true },
    { icon: Search, label: "Memories" },
    { icon: Users, label: "People & access" },
    { icon: Activity, label: "Audit log" },
    { icon: Archive, label: "Retention" },
    { icon: Plug, label: "Connectors" },
]

export function HeroConsole() {
    const [person, setPerson] = useState<PersonId>("priya")
    const [revoked, setRevoked] = useState(false)
    const baseId = useId()
    const a = answer(person, revoked)
    const who = PEOPLE.find((p) => p.id === person)!

    const onKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return
        e.preventDefault()
        const next: PersonId = person === "priya" ? "tom" : "priya"
        setPerson(next)
        document.getElementById(`${baseId}-${next}`)?.focus()
    }

    return (
        <MotionConfig reducedMotion="user">
            <div className="relative overflow-hidden border border-white/10 bg-[#0b0c0f]/95 shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_40px_120px_-20px_rgba(20,184,166,0.25)] backdrop-blur">
                {/* window chrome */}
                <div className="flex items-center gap-3 border-b border-white/[0.07] bg-white/[0.02] px-4 py-2.5">
                    <div className="flex gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    </div>
                    <div className="mx-auto font-mono text-[11px] text-zinc-500">northwind · company memory</div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">Illustrative</span>
                </div>

                <div className="grid min-h-[460px] md:grid-cols-[190px_1fr] lg:grid-cols-[190px_1fr_270px]">
                    {/* sidebar */}
                    <aside className="hidden border-r border-white/[0.07] p-3 md:block" aria-hidden>
                        <div className="mb-4 flex items-center gap-2 px-2 py-1.5">
                            <span className="flex h-6 w-6 items-center justify-center bg-gradient-to-br from-teal-400 to-teal-600 text-[11px] font-bold text-black">
                                N
                            </span>
                            <span className="text-[13px] font-medium text-zinc-200">Northwind</span>
                        </div>
                        <ul className="space-y-0.5">
                            {NAV.map((n) => (
                                <li
                                    key={n.label}
                                    className={cn(
                                        "flex items-center gap-2.5 px-2 py-1.5 text-[12.5px]",
                                        n.active ? "bg-white/[0.06] text-white" : "text-zinc-500",
                                    )}
                                >
                                    <n.icon className="h-3.5 w-3.5" strokeWidth={1.8} />
                                    {n.label}
                                </li>
                            ))}
                        </ul>
                        <div className="mt-8 border border-white/[0.07] p-2.5 font-mono text-[10.5px] leading-relaxed text-zinc-500">
                            <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-teal-400" />
                            Stored in eu-north-1
                        </div>
                    </aside>

                    {/* main: ask */}
                    <section className="flex flex-col p-5 md:p-6">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <p className="text-[13px] text-zinc-500">Asking as</p>
                            <div
                                role="tablist"
                                aria-label="Who is asking"
                                onKeyDown={onKey}
                                className="flex border border-white/10 bg-white/[0.03] p-0.5"
                            >
                                {PEOPLE.map((p) => {
                                    const sel = p.id === person
                                    return (
                                        <button
                                            key={p.id}
                                            id={`${baseId}-${p.id}`}
                                            role="tab"
                                            type="button"
                                            aria-selected={sel}
                                            aria-controls={`${baseId}-panel`}
                                            tabIndex={sel ? 0 : -1}
                                            onClick={() => setPerson(p.id)}
                                            className={cn(
                                                "relative flex min-h-[36px] items-center gap-2 px-3 text-[12.5px] transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-400",
                                                sel ? "text-white" : "text-zinc-500 hover:text-zinc-300",
                                            )}
                                        >
                                            {sel && (
                                                <motion.span
                                                    layoutId={`${baseId}-pill`}
                                                    className="absolute inset-0 bg-white/[0.08]"
                                                    transition={{ type: "spring", stiffness: 500, damping: 40 }}
                                                />
                                            )}
                                            <span
                                                className={cn(
                                                    "relative flex h-5 w-5 items-center justify-center rounded-full bg-gradient-to-br text-[9px] font-bold text-black",
                                                    p.hue,
                                                )}
                                            >
                                                {p.initials}
                                            </span>
                                            <span className="relative">
                                                {p.name.split(" ")[0]} <span className="text-zinc-500">· {p.role}</span>
                                            </span>
                                        </button>
                                    )
                                })}
                            </div>
                        </div>

                        {/* question */}
                        <div className="mt-6 flex justify-end">
                            <p className="max-w-[85%] border border-white/10 bg-white/[0.05] px-4 py-2.5 text-[14px] text-zinc-100">
                                {QUESTION}
                            </p>
                        </div>

                        {/* answer */}
                        <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-${person}`} aria-live="polite" className="mt-5">
                            <div className="flex items-center gap-2">
                                <span className="flex h-5 w-5 items-center justify-center bg-teal-400/15">
                                    <ShieldCheck className="h-3 w-3 text-teal-300" strokeWidth={2.2} />
                                </span>
                                <span className="text-[12px] text-zinc-500">
                                    Answer for <span className="text-zinc-300">{who.name}</span>
                                </span>
                            </div>
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.div
                                    key={`${person}-${revoked}`}
                                    initial={{ opacity: 0, y: 6, filter: "blur(4px)" }}
                                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                    exit={{ opacity: 0, y: -4, filter: "blur(4px)" }}
                                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                                >
                                    <p className="mt-3 text-[15.5px] leading-relaxed text-zinc-300">{a.text}</p>
                                    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Sources">
                                        {a.cites.map((id, i) => {
                                            const s = SOURCES.find((x) => x.id === id)!
                                            return (
                                                <li
                                                    key={id}
                                                    className="flex items-center gap-2 border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[12px] text-zinc-400"
                                                >
                                                    <span className="font-mono text-[10px] text-teal-300">{i + 1}</span>
                                                    <FileText className="h-3.5 w-3.5 text-zinc-500" strokeWidth={1.7} />
                                                    <span className="text-zinc-200">{s.system}</span> {s.title}
                                                </li>
                                            )
                                        })}
                                    </ul>
                                    <p className="mt-3 flex items-center gap-1.5 text-[12px] text-zinc-500">
                                        <a.note.icon className="h-3.5 w-3.5" strokeWidth={1.8} />
                                        {a.note.text}
                                    </p>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        <div className="mt-auto pt-6">
                            <div className="flex items-center gap-2 border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-[13px] text-zinc-600">
                                <MessageSquareText className="h-4 w-4" strokeWidth={1.7} />
                                Ask anything your company knows…
                            </div>
                        </div>
                    </section>

                    {/* right: access */}
                    <aside className="border-t border-white/[0.07] p-5 lg:border-l lg:border-t-0">
                        <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-zinc-500">
                            What {who.name.split(" ")[0]} can see
                        </p>
                        <ul className="mt-3 space-y-1.5">
                            {SOURCES.map((s) => {
                                const ok = canSee(person, s, revoked)
                                return (
                                    <li
                                        key={s.id}
                                        className={cn(
                                            "flex items-center justify-between gap-3 border px-3 py-2 text-[12px] transition-colors duration-300",
                                            ok ? "border-white/10 bg-white/[0.03] text-zinc-300" : "border-white/[0.05] text-zinc-600",
                                        )}
                                    >
                                        {ok ? (
                                            <span className="truncate">
                                                <span className="text-zinc-100">{s.system}</span> · {s.title}
                                            </span>
                                        ) : (
                                            <span className="truncate">
                                                <span aria-hidden className="select-none blur-[3px]">Restricted document</span>
                                                <span className="sr-only">Restricted</span>
                                            </span>
                                        )}
                                        {ok ? (
                                            <Check className="h-3.5 w-3.5 shrink-0 text-teal-300" strokeWidth={2.2} />
                                        ) : (
                                            <Lock className="h-3.5 w-3.5 shrink-0 text-zinc-600" strokeWidth={2} />
                                        )}
                                    </li>
                                )
                            })}
                        </ul>

                        {person === "priya" ? (
                            <button
                                type="button"
                                onClick={() => setRevoked((r) => !r)}
                                aria-pressed={revoked}
                                className="mt-4 inline-flex min-h-[38px] w-full items-center justify-center gap-2 border border-white/15 bg-white/[0.04] text-[12.5px] font-medium text-zinc-100 transition-colors hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
                            >
                                {revoked ? (
                                    <>
                                        <Undo2 className="h-3.5 w-3.5" /> Restore Finance access
                                    </>
                                ) : (
                                    <>
                                        <Lock className="h-3.5 w-3.5" /> Revoke Finance access
                                    </>
                                )}
                            </button>
                        ) : (
                            <p className="mt-4 text-center text-[11.5px] text-zinc-600">Switch to Priya to try a revoke</p>
                        )}

                        <div className="mt-5 border-t border-white/[0.07] pt-4 font-mono text-[10.5px] leading-[1.9] text-zinc-500">
                            <p>
                                <span className="text-teal-300">ask</span> · {person} · {a.cites.length} source
                                {a.cites.length === 1 ? "" : "s"}
                            </p>
                            <p>
                                <span className="text-zinc-400">save</span> · crm-sync · 14 items
                            </p>
                            <p>
                                <span className="text-zinc-400">legal_hold</span> · acme-dispute
                            </p>
                        </div>
                    </aside>
                </div>
            </div>
        </MotionConfig>
    )
}
