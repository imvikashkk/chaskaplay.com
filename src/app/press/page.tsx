import type { Metadata } from "next";
import { Card, PageShell } from "@/components/PageShell";
import { SUPPORT_EMAIL } from "@/components/data";
import { Logo, LogoMark } from "@/components/Logo";

export const metadata: Metadata = {
  title: "Press — Chaska Play",
  description: "News, brand assets and media contacts for Chaska Play.",
};

const FACTS = [
  { k: "Product", v: "Chaska Play — streaming platform for Originals, movies & web series" },
  { k: "Company", v: "Zenz World (zenzworld.com)" },
  { k: "Status", v: "Launching soon" },
  { k: "Platforms", v: "Android, iOS, Android TV, Smart TV, Web" },
  { k: "Pricing", v: "Passes from ₹169 (2 days) to ₹399 (30 days)" },
  { k: "Languages", v: "Hindi, English and major Indian languages" },
];

const COLORS = [
  { name: "Chaska Red", hex: "#FF2D55" },
  { name: "Ember", hex: "#FF5A36" },
  { name: "Saffron Gold", hex: "#FFB020" },
  { name: "Night", hex: "#07070A" },
];

export default function PressPage() {
  return (
    <PageShell
      eyebrow="Press"
      title="Newsroom"
      intro="Announcements, brand assets and everything journalists need to write about Chaska Play."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-2)]">Announcement</p>
          <h2 className="mt-3 text-xl font-bold text-white">Chaska Play is coming soon</h2>
          <p className="mt-3 text-sm leading-relaxed text-white/55">
            Zenz World is set to launch Chaska Play, a new streaming platform for Originals, movies and web series in
            Indian languages, with flexible passes starting at ₹169. Viewers can sign up today to be notified at launch.
          </p>
        </Card>
        <Card>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-2)]">Fact sheet</p>
          <dl className="mt-4 space-y-3 text-sm">
            {FACTS.map((f) => (
              <div key={f.k} className="grid grid-cols-[110px_1fr] gap-3">
                <dt className="text-white/40">{f.k}</dt>
                <dd className="text-white/80">{f.v}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </div>

      <h2 className="mt-16 text-2xl font-bold text-white">Brand assets</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Card className="flex h-44 items-center justify-center bg-[#07070a]!">
          <Logo size={44} textClassName="text-3xl" />
        </Card>
        <Card className="flex h-44 items-center justify-center bg-white!">
          <span className="inline-flex items-center gap-2.5">
            <LogoMark size={44} />
            <span className="text-3xl font-semibold tracking-tight text-black">
              Chaska<span className="brand-text">Play</span>
            </span>
          </span>
        </Card>
        <Card className="flex h-44 items-center justify-center">
          <LogoMark size={88} />
        </Card>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
        {COLORS.map((c) => (
          <div key={c.hex} className="overflow-hidden rounded-2xl border border-white/10">
            <div className="h-20" style={{ background: c.hex }} />
            <div className="bg-white/[0.03] px-4 py-3">
              <p className="text-sm font-medium text-white">{c.name}</p>
              <p className="font-mono text-xs text-white/50">{c.hex}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-white/40">Please don&apos;t stretch, recolour or alter the Chaska Play logo.</p>

      <Card className="mt-16 text-center">
        <h2 className="text-xl font-bold text-white">Media enquiries</h2>
        <p className="mt-2 text-sm text-white/55">For interviews, press kits and partnership enquiries, write to us with the subject &quot;Press&quot;.</p>
        <a href={`mailto:${SUPPORT_EMAIL}?subject=Press`} className="btn-brand mt-6 inline-block rounded-full px-7 py-3 font-semibold">
          {SUPPORT_EMAIL}
        </a>
      </Card>
    </PageShell>
  );
}
