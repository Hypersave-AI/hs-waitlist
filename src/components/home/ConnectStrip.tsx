"use client"

import { Claude, Cursor, GithubCopilot, OpenAI } from "@lobehub/icons"
import { Braces } from "lucide-react"

/* Only what works today is shown as live; ChatGPT needs the hosted MCP endpoint, which is coming. */
const ITEMS = [
    { name: "Claude", via: "MCP", icon: <Claude size={22} /> },
    { name: "GitHub Copilot", via: "MCP", icon: <GithubCopilot size={22} /> },
    { name: "Cursor", via: "MCP", icon: <Cursor size={22} /> },
    { name: "Your own agents", via: "REST · SDK", icon: <Braces className="h-[22px] w-[22px]" strokeWidth={1.6} /> },
    { name: "ChatGPT", via: "Coming", icon: <OpenAI size={22} />, soon: true },
]

export function ConnectStrip() {
    return (
        <section aria-labelledby="works-with" className="relative">
            <h2 id="works-with" className="text-center font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                Plugs into the AI your team already uses
            </h2>
            <ul className="mx-auto mt-8 grid max-w-[1000px] grid-cols-2 gap-px border border-white/[0.07] bg-white/[0.07] sm:grid-cols-3 lg:grid-cols-5">
                {ITEMS.map((it) => (
                    <li
                        key={it.name}
                        className={`flex flex-col items-center justify-center gap-2.5 bg-[#07080a] px-4 py-6 text-zinc-300 transition-colors hover:bg-white/[0.02] ${it.soon ? "opacity-45" : ""}`}
                    >
                        {it.icon}
                        <span className="text-center">
                            <span className="block text-[13px] font-medium text-zinc-200">{it.name}</span>
                            <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">{it.via}</span>
                        </span>
                    </li>
                ))}
            </ul>
        </section>
    )
}
