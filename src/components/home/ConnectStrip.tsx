"use client"

import { Claude, Cursor, GithubCopilot, OpenAI } from "@lobehub/icons"
import { Braces } from "lucide-react"

/* Only what works today is shown as live; ChatGPT needs the hosted MCP endpoint, which is coming. */
const ITEMS = [
    { name: "Claude", via: "MCP", icon: <Claude.Color size={20} /> },
    { name: "GitHub Copilot", via: "MCP", icon: <GithubCopilot size={20} /> },
    { name: "Cursor", via: "MCP", icon: <Cursor size={20} /> },
    { name: "Your own agents", via: "REST · SDK", icon: <Braces className="h-5 w-5 text-zinc-700" strokeWidth={1.6} /> },
    { name: "ChatGPT", via: "Coming", icon: <OpenAI size={20} />, soon: true },
]

export function ConnectStrip() {
    return (
        <section aria-labelledby="works-with" className="border-y border-zinc-200 bg-zinc-50/60">
            <h2 id="works-with" className="sr-only">Works with</h2>
            <ul className="mx-auto grid max-w-[1140px] grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
                {ITEMS.map((it, i) => (
                    <li
                        key={it.name}
                        className={[
                            "flex items-center gap-3 px-6 py-5 md:px-8",
                            i > 0 ? "lg:border-l lg:border-zinc-200" : "",
                            it.soon ? "opacity-60" : "",
                        ].join(" ")}
                    >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-zinc-200 bg-white">
                            {it.icon}
                        </span>
                        <span className="min-w-0">
                            <span className="block truncate text-[13.5px] font-medium text-zinc-900">{it.name}</span>
                            <span className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-zinc-400">{it.via}</span>
                        </span>
                    </li>
                ))}
            </ul>
        </section>
    )
}
