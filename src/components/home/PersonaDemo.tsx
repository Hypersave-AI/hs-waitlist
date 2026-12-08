"use client"

import { useId, useState } from "react"
import { AnimatePresence, MotionConfig, motion } from "framer-motion"
import { FileText, History, Lock, ShieldCheck, Undo2, UserRound } from "lucide-react"
import { cn } from "../../lib/utils"

/*
 * The hero's one interactive moment: the same question, asked by two people,
 * gets two different, permission-correct answers. A revoke button shows that
 * access changes take effect on the next answer. Illustrative data only.
 */

type Source = { system: string; title: string }
type Answer = {
    body: React.ReactNode
    sources: Source[]
    note?: { icon: "history" | "lock"; text: string }
}

const QUESTION = "What discount did we agree with Acme for the renewal?"

const PEOPLE = [
    { id: "priya", name: "Priya Shah", role: "Sales lead", can: ["CRM", "Finance approvals", "Email"] },
    { id: "tom", name: "Tom Reed", role: "Support engineer", can: ["Support tickets", "Product docs"] },
] as const

function answerFor(person: (typeof PEOPLE)[number]["id"], revoked: boolean): Answer {
    if (person === "tom") {
        return {
            body: (
                <>
                    Nothing you&apos;re permitted to see covers Acme&apos;s pricing. Acme&apos;s renewal date is{" "}
                    <strong className="font-semibold text-zinc-950">1 Feb 2027</strong>.
                </>
            ),
            sources: [{ system: "Support", title: "Ticket #4821 · Acme renewal date" }],
            note: { icon: "lock", text: "Restricted sources aren't quoted or hinted at." },
        }
    }
    if (revoked) {
        return {
            body: (
                <>
                    The renewal deal proposes <strong className="font-semibold text-zinc-950">18% off list</strong> for
                    two years. You no longer have access to a Finance approval for it.
                </>
            ),
            sources: [{ system: "CRM", title: "Acme · Renewal 2027 deal" }],
            note: { icon: "history", text: "Replaces the 15% offer in the 3 Sep draft." },
        }
    }
    return {
        body: (
            <>
                Acme renews at <strong className="font-semibold text-zinc-950">18% off list</strong> for two years,
                approved by Finance on 12 Nov.
            </>
        ),
        sources: [
            { system: "CRM", title: "Acme · Renewal 2027 deal" },
            { system: "Finance", title: "Approval FIN-2291 · 12 Nov" },
        ],
        note: { icon: "history", text: "Replaces the 15% offer in the 3 Sep draft." },
    }
}

export function PersonaDemo() {
    const [active, setActive] = useState<(typeof PEOPLE)[number]["id"]>("priya")
    const [revoked, setRevoked] = useState(false)
    const baseId = useId()
    const person = PEOPLE.find((p) => p.id === active)!
    const answer = answerFor(active, revoked)
    const visible = person.id === "priya" && revoked ? person.can.filter((c) => c !== "Finance approvals") : person.can

    const onKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return
        e.preventDefault()
        const i = PEOPLE.findIndex((p) => p.id === active)
        const next = PEOPLE[(i + (e.key === "ArrowRight" ? 1 : PEOPLE.length - 1)) % PEOPLE.length]
        setActive(next.id)
        document.getElementById(`${baseId}-tab-${next.id}`)?.focus()
    }

    return (
        <MotionConfig reducedMotion="user">
            <div className="relative border border-zinc-200 bg-white shadow-[0_24px_60px_-28px_rgba(9,9,11,0.28)]">
                {/* window bar */}
                <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-50 px-4 py-2.5">
                    <span className="font-mono text-[11px] text-zinc-500">northwind · company memory</span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                        Illustrative example
                    </span>
                </div>

                {/* question */}
                <div className="border-b border-zinc-200 px-5 py-4">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-zinc-400">Same question</p>
                    <p className="mt-1.5 text-[15px] font-medium leading-snug text-zinc-950">&ldquo;{QUESTION}&rdquo;</p>
                </div>

                {/* who is asking */}
                <div
                    role="tablist"
                    aria-label="Who is asking"
                    onKeyDown={onKey}
                    className="grid grid-cols-2 border-b border-zinc-200"
                >
                    {PEOPLE.map((p) => {
                        const selected = p.id === active
                        return (
                            <button
                                key={p.id}
                                id={`${baseId}-tab-${p.id}`}
                                role="tab"
                                type="button"
                                aria-selected={selected}
                                aria-controls={`${baseId}-panel`}
                                tabIndex={selected ? 0 : -1}
                                onClick={() => setActive(p.id)}
                                className={cn(
                                    "relative flex min-h-[56px] items-center gap-3 px-5 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent",
                                    selected ? "bg-white" : "bg-zinc-50/70 hover:bg-zinc-50",
                                    p.id === "tom" && "border-l border-zinc-200",
                                )}
                            >
                                <span
                                    className={cn(
                                        "flex h-8 w-8 shrink-0 items-center justify-center border",
                                        selected ? "border-accent/40 bg-accent-soft text-accent" : "border-zinc-200 text-zinc-400",
                                    )}
                                >
                                    <UserRound className="h-4 w-4" strokeWidth={1.7} />
                                </span>
                                <span className="min-w-0">
                                    <span className={cn("block text-[13.5px] font-semibold", selected ? "text-zinc-950" : "text-zinc-500")}>
                                        {p.name}
                                    </span>
                                    <span className="block text-[12px] text-zinc-400">{p.role}</span>
                                </span>
                                {selected && (
                                    <motion.span layoutId={`${baseId}-bar`} className="absolute inset-x-0 bottom-0 h-[2px] bg-accent" />
                                )}
                            </button>
                        )
                    })}
                </div>

                {/* answer */}
                <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${active}`} aria-live="polite" className="px-5 pb-5 pt-4">
                    <div className="flex items-center gap-2">
                        <ShieldCheck className="h-3.5 w-3.5 text-accent" strokeWidth={2} />
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-zinc-500">
                            Answer for {person.name.split(" ")[0]}
                        </span>
                    </div>

                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                            key={`${active}-${revoked}`}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <p className="mt-3 min-h-[3.25rem] text-[15px] leading-relaxed text-zinc-700">{answer.body}</p>

                            <ul className="mt-4 space-y-1.5" aria-label="Sources">
                                {answer.sources.map((s, i) => (
                                    <li key={s.title} className="flex items-center gap-2.5 border border-zinc-200 bg-zinc-50 px-3 py-2">
                                        <span className="font-mono text-[10.5px] text-accent">[{i + 1}]</span>
                                        <FileText className="h-3.5 w-3.5 shrink-0 text-zinc-400" strokeWidth={1.7} />
                                        <span className="truncate text-[12.5px] text-zinc-600">
                                            <span className="font-medium text-zinc-800">{s.system}</span> · {s.title}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            {answer.note && (
                                <p className="mt-3 flex items-center gap-2 text-[12px] text-zinc-500">
                                    {answer.note.icon === "history" ? (
                                        <History className="h-3.5 w-3.5 text-zinc-400" strokeWidth={1.8} />
                                    ) : (
                                        <Lock className="h-3.5 w-3.5 text-zinc-400" strokeWidth={1.8} />
                                    )}
                                    {answer.note.text}
                                </p>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* access + revoke */}
                <div className="flex flex-col gap-3 border-t border-zinc-200 bg-zinc-50 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[12px] text-zinc-500">
                        <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-zinc-400">Can see </span>
                        {visible.join(" · ")}
                    </p>
                    {active === "priya" ? (
                        <button
                            type="button"
                            onClick={() => setRevoked((r) => !r)}
                            aria-pressed={revoked}
                            className="inline-flex min-h-[36px] items-center justify-center gap-1.5 border border-zinc-300 bg-white px-3 text-[12.5px] font-medium text-zinc-800 transition-colors hover:border-zinc-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                            {revoked ? (
                                <>
                                    <Undo2 className="h-3.5 w-3.5" strokeWidth={2} /> Restore access
                                </>
                            ) : (
                                <>
                                    <Lock className="h-3.5 w-3.5" strokeWidth={2} /> Revoke Finance access
                                </>
                            )}
                        </button>
                    ) : (
                        <span className="font-mono text-[11px] text-zinc-400">Switch to Priya to try a revoke</span>
                    )}
                </div>

                {/* audit line */}
                <div className="border-t border-zinc-200 px-5 py-2.5 font-mono text-[11px] text-zinc-400">
                    audit · ask · {person.id} · {answer.sources.length} source{answer.sources.length === 1 ? "" : "s"} cited
                    {revoked && <span className="text-accent"> · access.revoked finance → priya</span>}
                </div>
            </div>
        </MotionConfig>
    )
}
