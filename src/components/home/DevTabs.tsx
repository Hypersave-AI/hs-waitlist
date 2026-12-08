"use client"

import { useId, useState } from "react"
import { cn } from "../../lib/utils"

/* Snippets match the live API (save.ts "async": false; ask returns answer/confidence/sources;
   X-Hypersave-On-Behalf-Of + X-Hypersave-Principals route ask through permission-aware company recall;
   principals without on-behalf-of is a 400 IDENTITY_REQUIRED),
   hypersave@1.5.0 (saveSync, ask(query)) and hypersave-mcp@1.0.0 (HYPERSAVE_API_KEY). */
const TABS = {
    TypeScript: `import Hypersave from "hypersave";

const hs = new Hypersave({ apiKey: process.env.HYPERSAVE_API_KEY! });

// Save, and wait until it is processed
await hs.saveSync({ content: "Acme renewal: 18% off list, approved 12 Nov" });

// Ask in plain language
const { answer, sources } = await hs.ask("What did we agree with Acme?");`,
    cURL: `curl -X POST https://api.hypersave.io/v1/save \\
  -H "Authorization: Bearer $HYPERSAVE_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{ "content": "Acme renewal: 18% off list", "async": false }'

# Ask as Priya: only what her principals may see is used
curl -X POST https://api.hypersave.io/v1/ask \\
  -H "Authorization: Bearer $HYPERSAVE_API_KEY" \\
  -H "X-Hypersave-On-Behalf-Of: user:priya" \\
  -H "X-Hypersave-Principals: user:priya,group:sales" \\
  -H "Content-Type: application/json" \\
  -d '{ "query": "What did we agree with Acme?" }'`,
    MCP: `{
  "mcpServers": {
    "hypersave": {
      "command": "npx",
      "args": ["-y", "hypersave-mcp"],
      "env": { "HYPERSAVE_API_KEY": "your-api-key" }
    }
  }
}`,
} as const

type Tab = keyof typeof TABS
const NAMES = Object.keys(TABS) as Tab[]

export function DevTabs() {
    const [tab, setTab] = useState<Tab>("TypeScript")
    const baseId = useId()

    const onKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return
        e.preventDefault()
        const i = NAMES.indexOf(tab)
        const next = NAMES[(i + (e.key === "ArrowRight" ? 1 : NAMES.length - 1)) % NAMES.length]
        setTab(next)
        document.getElementById(`${baseId}-${next}`)?.focus()
    }

    return (
        <div className="border border-zinc-800 bg-[#0c0d10] shadow-[0_24px_60px_-30px_rgba(9,9,11,0.5)]">
            <div role="tablist" aria-label="Code examples" onKeyDown={onKey} className="flex border-b border-white/[0.08]">
                {NAMES.map((name) => (
                    <button
                        key={name}
                        id={`${baseId}-${name}`}
                        role="tab"
                        type="button"
                        aria-selected={tab === name}
                        aria-controls={`${baseId}-panel`}
                        tabIndex={tab === name ? 0 : -1}
                        onClick={() => setTab(name)}
                        className={cn(
                            "min-h-[44px] px-5 font-mono text-[12px] transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-bright",
                            tab === name ? "bg-white/[0.06] text-white" : "text-zinc-500 hover:text-zinc-300",
                        )}
                    >
                        {name}
                    </button>
                ))}
            </div>
            <pre
                id={`${baseId}-panel`}
                role="tabpanel"
                aria-labelledby={`${baseId}-${tab}`}
                tabIndex={0}
                className="overflow-x-auto p-5 font-mono text-[12.5px] leading-[1.7] text-zinc-300 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent-bright"
            >
                <code>{TABS[tab]}</code>
            </pre>
        </div>
    )
}
