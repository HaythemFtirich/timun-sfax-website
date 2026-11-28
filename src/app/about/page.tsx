import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { T } from "@/components/i18n";
import { InteractiveTimeline } from "@/components/sections/interactive-timeline";
import { NumbersDashboard } from "@/components/sections/numbers-dashboard";
import { Principles } from "@/components/sections/principles";
import { AnimatedFigure, Section } from "@/components/ui";
import { nationalTimun, sfaxHistory } from "@/content/about";
import { site } from "@/content/site";
import { bilingual } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "About",
  description:
    "The history, mission and values of TIMUN Sfax, and its place within the Tunisian International Model United Nations.",
};

const anchors = [
  {
    href: "#national",
    label: bilingual("National TIMUN", "TIMUN national"),
  },
  { href: "#sfax", label: bilingual("TIMUN Sfax", "TIMUN Sfax") },
  { href: "#numbers", label: bilingual("In numbers", "En chiffres") },
  {
    href: "#principles",
    label: bilingual("Mission & values", "Mission et valeurs"),
  },
  { href: "#timeline", label: bilingual("Timeline", "Chronologie") },
];

const onThisPageLabel = bilingual("On this page", "Sur cette page");
const nationalLogoAlt = bilingual(
  "TIMUN national logo",
  "Logo national de TIMUN",
);
const groupPhotoAlt = bilingual(
  "TIMUN Sfax group photograph",
  "Photographie de groupe de TIMUN Sfax",
);

export default function AboutPage() {
  return (
    <main id="main" className="flex-1">
      <Section className="border-b border-line pb-16 pt-40 sm:pt-48" data-reveal>
        <p className="font-mono text-micro uppercase tracking-[var(--tracking-micro)] text-gold">
          <T en="About" fr="À propos" />
        </p>
        <h1 className="mt-5 max-w-[18ch] font-display text-hero font-extrabold leading-[0.9] tracking-[-0.055em] text-foreground text-balance">
          TIMUN Sfax
        </h1>
        <p className="mt-8 max-w-[62ch] text-body-lg text-muted">
          <T value={site.fullName} /> — <T value={site.location} />.{" "}
          <T
            en="Part of a national network, with its own history in Sfax."
            fr="Membre du réseau national, avec sa propre histoire à Sfax."
          />
        </p>

        <nav
          aria-label={onThisPageLabel.en}
          data-i18n-attr="aria-label"
          data-i18n-aria-label-en={onThisPageLabel.en}
          data-i18n-aria-label-fr={onThisPageLabel.fr}
          className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-6"
        >
          {anchors.map((anchor) => (
            <a
              key={anchor.href}
              href={anchor.href}
              className="border-b border-transparent pb-1 font-mono text-micro uppercase tracking-[var(--tracking-micro)] text-muted transition-colors duration-[var(--duration-fast)] hover:border-gold hover:text-gold-bright"
            >
              <T value={anchor.label} />
            </a>
          ))}
        </nav>
      </Section>

      <Section id="national" className="border-b border-line scroll-mt-24">
        <div
          className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:gap-20"
          data-reveal
        >
          <div>
            <Image
              src="/images/branding/timun-national-logo.png"
              alt={nationalLogoAlt.en}
              data-i18n-attr="alt"
              data-i18n-alt-en={nationalLogoAlt.en}
              data-i18n-alt-fr={nationalLogoAlt.fr}
              width={240}
              height={240}
              className="h-auto w-24 object-contain sm:w-28"
            />
            <p className="mt-8 font-mono text-micro uppercase tracking-[var(--tracking-micro)] text-gold">
              <T value={nationalTimun.eyebrow} />
            </p>
          </div>
          <div>
            <h2 className="font-display text-display font-extrabold leading-[var(--leading-display)] tracking-[var(--tracking-display)] text-foreground text-balance">
              {nationalTimun.fullName}
            </h2>
            <div className="mt-8 max-w-[68ch] space-y-5 text-muted">
              {nationalTimun.paragraphs.map((paragraph) => (
                <p key={paragraph.en}>
                  <T value={paragraph} />
                </p>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section id="sfax" className="border-b border-line scroll-mt-24">
        <div
          className="grid gap-14 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-20"
          data-reveal
        >
          <div>
            <p className="font-mono text-micro uppercase tracking-[var(--tracking-micro)] text-gold">
              <T value={sfaxHistory.eyebrow} />
            </p>
            <h2 className="mt-5 font-display text-display font-extrabold leading-[var(--leading-display)] tracking-[var(--tracking-display)] text-foreground text-balance">
              <T
                en="Our chapter in Sfax."
                fr="Notre section à Sfax."
              />
            </h2>
            <p className="mt-8 font-display text-card font-bold tracking-[var(--tracking-display)] text-foreground text-balance">
              <T value={sfaxHistory.lead} />
            </p>
            <div className="mt-6 max-w-[62ch] space-y-5 text-muted">
              {sfaxHistory.paragraphs.map((paragraph) => (
                <p key={paragraph.en}>
                  <T value={paragraph} />
                </p>
              ))}
            </div>
          </div>

          <AnimatedFigure
            src="/images/about/groupphoto9.jpg"
            alt={groupPhotoAlt}
            sizes="(max-width: 1024px) 100vw, 34vw"
            caption={site.name}
            aspect="aspect-[3/4]"
          />
        </div>
      </Section>

      <NumbersDashboard />
      <Principles />
      <InteractiveTimeline />

      <Section className="border-t border-line" data-reveal>
        <p className="font-mono text-micro uppercase tracking-[var(--tracking-micro)] text-gold">
          <T value={site.tagline} />
        </p>
        <Link
          href="/"
          className="mt-6 inline-block border-b border-gold-line pb-1 font-display text-card font-bold tracking-[var(--tracking-display)] text-foreground transition-colors duration-[var(--duration-fast)] hover:border-gold-bright hover:text-gold-bright"
        >
          <T en="Return home" fr="Retour à l'accueil" />
        </Link>
      </Section>
    </main>
  );
}
