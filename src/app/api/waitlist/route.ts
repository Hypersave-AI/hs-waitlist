import { NextResponse } from "next/server"
import { getCloudflareContext } from "@opennextjs/cloudflare"

const RATE_LIMIT_MAX = 5
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type RateLimitStore = Map<string, number[]>

declare global {
    var __waitlistRateLimit: RateLimitStore | undefined
}

const rateLimitHits: RateLimitStore = globalThis.__waitlistRateLimit ?? new Map()
globalThis.__waitlistRateLimit = rateLimitHits

function getClientIp(req: Request): string {
    const forwarded = req.headers.get("x-forwarded-for")
    if (forwarded) {
        const first = forwarded.split(",")[0]?.trim()
        if (first) return first
    }
    return req.headers.get("cf-connecting-ip")?.trim()
        || req.headers.get("x-real-ip")?.trim()
        || "unknown"
}

function isRateLimited(ip: string): boolean {
    const now = Date.now()
    const recent = (rateLimitHits.get(ip) || []).filter((timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS)
    if (recent.length >= RATE_LIMIT_MAX) {
        rateLimitHits.set(ip, recent)
        return true
    }
    recent.push(now)
    rateLimitHits.set(ip, recent)
    return false
}

function escapeHtml(value: string): string {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;")
}

function isFilledHoneypot(value: unknown): boolean {
    return typeof value === "string" && value.trim().length > 0
}

type CfEnv = {
    EMAIL: { send(msg: { from: string; to: string; replyTo?: string; subject: string; html?: string; text?: string }): Promise<unknown> }
    LIMIT_WAITLIST?: { limit(opts: { key: string }): Promise<{ success: boolean }> }
}

async function limited(env: CfEnv, ip: string): Promise<boolean> {
    if (env.LIMIT_WAITLIST) return !(await env.LIMIT_WAITLIST.limit({ key: `waitlist:${ip}` })).success
    return isRateLimited(ip)
}

export async function POST(req: Request) {
    try {
        const { env } = await getCloudflareContext({ async: true }) as unknown as { env: CfEnv }
        const ip = getClientIp(req)
        if (await limited(env, ip)) {
            return NextResponse.json(
                { error: "Too many requests. Try again later." },
                { status: 429, headers: { "Retry-After": "3600" } },
            )
        }

        const body = await req.json().catch(() => null) as Record<string, unknown> | null
        if (!body || typeof body !== "object") {
            return NextResponse.json({ error: "Invalid request" }, { status: 400 })
        }

        if (isFilledHoneypot(body.website) || isFilledHoneypot(body.company)) {
            return NextResponse.json({ success: true })
        }

        const email = typeof body.email === "string" ? body.email.trim() : ""
        if (!email || !EMAIL_PATTERN.test(email)) {
            return NextResponse.json({ error: "Invalid email address" }, { status: 400 })
        }

        const safeEmail = escapeHtml(email)
        const from = process.env.MAIL_FROM || "contact@hypersave.io"

        // 1. Send confirmation to the user - Refined & Branded Template
        const userMailOptions = {
            from: `Hypersave <${from}>`,
            to: email,
            subject: "You're in. Welcome to the Memory Layer.",
            text: `Welcome to Hypersave. We've added ${email} to our waitlist. You'll be notified as soon as early access is available.`,
            html: `
                <!DOCTYPE html>
                <html>
                <head>
                    <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet">
                    <style>
                        body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; }
                        .serif { font-family: 'Instrument Serif', serif; }
                    </style>
                </head>
                <body style="margin: 0; padding: 0; background-color: #ffffff; color: #000000;">
                    <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
                        <div style="margin-bottom: 40px; text-align: center;">
                            <img src="https://hypersave.io/logo.png" alt="Hypersave" style="height: 32px; width: auto;" />
                        </div>
                        
                        <h1 class="serif" style="font-size: 48px; font-weight: 400; letter-spacing: -0.04em; line-height: 0.9; margin-bottom: 24px; text-align: center; font-style: italic;">
                            Don't Remember, <br/> 
                            <span style="color: #000000;">Just Hypersave.</span>
                        </h1>
                        
                        <p style="font-size: 16px; line-height: 1.6; color: #555; margin-bottom: 32px; text-align: center; font-weight: 400; max-width: 450px; margin-left: auto; margin-right: auto;">
                            You're officially on the list. We're building Hypersave to be your primary interface for memory—a universal layer that captures and recalls everything in your life.
                        </p>
                        
                        <div style="background-color: #f9f9f9; border-radius: 16px; padding: 24px; text-align: center; margin-bottom: 40px; border: 1px solid #eee;">
                            <p style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.2em; color: #999; margin: 0 0 8px 0;">Waitlist Status</p>
                            <p style="font-size: 18px; font-weight: 600; margin: 0; color: #000;">Early Access Pending</p>
                        </div>

                        <p style="font-size: 14px; line-height: 1.6; color: #888; text-align: center; margin-bottom: 40px;">
                            We'll reach out to <strong>${safeEmail}</strong> as soon as your slot is ready.
                        </p>

                        <div style="text-align: center; margin-bottom: 40px;">
                            <a href="https://x.com/hypersave_io" style="display: inline-block; margin: 0 15px; color: #000; text-decoration: none; font-weight: 700; font-size: 11px; text-transform: uppercase; letter-spacing: 0.2em;">X (Twitter)</a>
                            <a href="https://instagram.com/hypersaveai" style="display: inline-block; margin: 0 15px; color: #000; text-decoration: none; font-weight: 700; font-size: 11px; text-transform: uppercase; letter-spacing: 0.2em;">Instagram</a>
                        </div>

                        <hr style="border: none; border-top: 1px solid #eee; margin-bottom: 24px;" />
                        
                        <p style="color: #bbb; font-size: 10px; text-align: center; text-transform: uppercase; letter-spacing: 0.2em;">
                            © ${new Date().getFullYear()} Unite Group Inc. • SAVE EVERYTHING. FIND ANYTHING.
                        </p>
                    </div>
                </body>
                </html>
            `,
        }

        // 2. Send notification to the team
        const adminMailOptions = {
            from: `Hypersave Waitlist <${from}>`,
            replyTo: email,
            to: process.env.CONTACT_EMAIL || "contact@hypersave.io",
            subject: "New Waitlist Signup!",
            text: `New signup: ${email}`,
        }

        await Promise.all([
            env.EMAIL.send(userMailOptions),
            env.EMAIL.send(adminMailOptions),
        ])

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error("Waitlist API Error:", error)
        return NextResponse.json({ error: "Failed to join waitlist. Please try again." }, { status: 500 })
    }
}
