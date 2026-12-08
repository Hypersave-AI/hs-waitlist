"use client"

import { useId, useState } from "react"
import { Check, Copy } from "lucide-react"
import { cn } from "../../lib/utils"

/* Snippets match the live API (save.ts "async": false; ask returns answer/confidence/sources;
   X-Hypersave-On-Behalf-Of + X-Hypersave-Principals route ask through permission-aware company recall;
   principals without on-behalf-of is a 400 IDENTITY_REQUIRED),
   hypersave@1.5.0 (saveSync, ask(query)) and hypersave-mcp@1.0.0 (HYPERSAVE_API_KEY). */
const TABS = {
    "app.ts": `import Hypersave from "hypersave";

const hs = new Hypersave({ apiKey: process.env.HYPERSAVE_API_KEY! });

// Save, and wait until it is processed
await hs.saveSync({ content: "Acme renewal: 18% off list, approved 12 Nov" });

// Ask in plain language
const { answer, sources } = await hs.ask("What did we agree with Acme?");`,
    "ask-as-a-person.sh": `# Ask as Priya: only what her principals may see is used
curl -X POST https://api.hypersave.io/v1/ask \\
  -H "Authorization: Bearer $HYPERSAVE_API_KEY" \\
  -H "X-Hypersave-On-Behalf-Of: user:priya" \\
  -H "X-Hypersave-Principals: user:priya,group:sales" \\
  -H "Content-Type: application/json" \\
  -d '{ "query": "What did we agree with Acme?" }'`,
    "mcp.json": `{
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

/* Tiny highlighter: comments, strings, keywords, flags. Enough for three static snippets. */
const TOKEN = /(\/\/[^\n]*|#[^\n]*|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b(?:import|from|const|await|new|curl)\b|-[XHd](?=\s))/g

function highlight(code: string) {
    const out: React.ReactNode[] = []
    let last = 0
    let i = 0
    for (const m of code.matchAll(TOKEN)) {
        const t = m[0]
        const at = m.index ?? 0
        if (at > last) out.push(code.slice(last, at))
        let cls = "text-violet-300"
        if (t.startsWith("//") || t.startsWith("#")) cls = "text-zinc-600"
        else if (/^["']/.test(t)) cls = "text-teal-300"
        else if (/^-[XHd]$/.test(t)) cls = "text-sky-300"
        out.push(
            <span key={i++} className={cls}>
                {t}
            </span>,
        )
        last = at + t.length
    }
    if (last < code.length) out.push(code.slice(last))
    return out
}

export function DevTabs() {
    const [tab, setTab] = useState<Tab>("app.ts")
    const [copied, setCopied] = useState(false)
    const baseId = useId()

    const onKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return
        e.preventDefault()
        const i = NAMES.indexOf(tab)
        const next = NAMES[(i + (e.key === "ArrowRight" ? 1 : NAMES.length - 1)) % NAMES.length]
        setTab(next)
        document.getElementById(`${baseId}-${next}`)?.focus()
    }

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(TABS[tab])
            setCopied(true)
            setTimeout(() => setCopied(false), 1600)
        } catch {
            /* clipboard unavailable */
        }
    }

    return (
        <div className="edge-light overflow-hidden border border-white/10 bg-[#0b0c0f] shadow-[0_30px_100px_-30px_rgba(20,184,166,0.3)]">
            <div className="flex items-center justify-between border-b border-white/[0.07] pr-2">
                <div role="tablist" aria-label="Code examples" onKeyDown={onKey} className="flex overflow-x-auto">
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
                                "min-h-[44px] whitespace-nowrap border-r border-white/[0.07] px-4 font-mono text-[12px] transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-400",
                                tab === name ? "bg-white/[0.05] text-white" : "text-zinc-500 hover:text-zinc-300",
                            )}
                        >
                            {name}
                        </button>
                    ))}
                </div>
                <button
                    type="button"
                    onClick={copy}
                    aria-label="Copy code"
                    className="flex h-8 w-8 shrink-0 items-center justify-center text-zinc-500 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-teal-400"
                >
                    {copied ? <Check className="h-4 w-4 text-teal-300" /> : <Copy className="h-4 w-4" />}
                </button>
            </div>
            <pre
                id={`${baseId}-panel`}
                role="tabpanel"
                aria-labelledby={`${baseId}-${tab}`}
                tabIndex={0}
                className="min-h-[264px] overflow-x-auto p-5 font-mono text-[12.5px] leading-[1.75] text-zinc-300 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-400"
            >
                <code>{highlight(TABS[tab])}</code>
            </pre>
        </div>
    )
}
