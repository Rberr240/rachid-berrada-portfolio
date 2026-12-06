import { ArrowUpRight } from "lucide-react";
import type { Dictionary } from "@/content/types";
import { berradaDigital } from "@/content/facts";
import { button } from "@/components/ui/styles";

/**
 * Lien BERRADA DIGITAL du premier écran, sous les quatre actions de contact :
 * ce que voit d'abord le visiteur arrivé par le QR code de la carte de visite.
 * Toute la carte est cliquable (nouvel onglet) ; compact pour rester visible
 * sans défiler sur mobile, sans déplacer les actions de contact.
 */
export function BerradaDigitalHeroLink({ t }: { t: Dictionary }) {
  const h = t.hero.berradaDigital;

  return (
    <a
      href={berradaDigital.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-gold/40 bg-surface px-4 py-3.5 transition-colors duration-300 hover:border-gold/70 hover:bg-surface-2 sm:gap-5 sm:px-5 sm:py-4"
    >
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/80 to-transparent"
        aria-hidden="true"
      />
      <span className="min-w-0 flex-1">
        <span className="display block text-[1.45rem] text-fg sm:text-[1.6rem]">{berradaDigital.name}</span>
        <span className="mt-1 block text-pretty text-[0.82rem] leading-snug text-fg-muted sm:text-sm">{h.tagline}</span>
        <span className="mt-2 inline-flex items-center gap-1.5 text-[0.95rem] font-semibold text-gold underline decoration-gold/40 underline-offset-4 transition-colors group-hover:decoration-gold">
          {h.cta}
        </span>
        <span className="sr-only"> {t.common.externalHint}</span>
      </span>
      <span
        className="flex size-11 shrink-0 items-center justify-center rounded-full border border-gold/60 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-ink"
        aria-hidden="true"
      >
        <ArrowUpRight className="size-5 rtl:-scale-x-100" />
      </span>
    </a>
  );
}

/**
 * Carte « produit indépendant » en tête des réalisations : BERRADA DIGITAL.
 * Pas de visuel (aucune capture réelle intégrée ici — jamais de maquette
 * inventée) ; le site public s'ouvre dans un nouvel onglet. L'ancre
 * `berradaDigital.anchor` est la cible du lien du menu principal.
 */
export function BerradaDigital({ t }: { t: Dictionary }) {
  const b = t.work.berradaDigital;

  return (
    <article
      id={berradaDigital.anchor}
      aria-labelledby="berrada-digital-title"
      className="relative mt-14 overflow-hidden rounded-[1.75rem] border border-gold/35 bg-surface p-7 transition-colors duration-300 hover:border-gold/60 sm:p-10 lg:p-12"
    >
      {/* Filet or en haut de carte : signature de la charte, symétrique (LTR/RTL). */}
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/80 to-transparent"
        aria-hidden="true"
      />

      <div className="grid gap-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] md:gap-12 lg:gap-16">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/60 px-3 py-1 text-[0.8rem] font-medium text-gold">
            <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
            {b.badge}
          </span>
          <h3 id="berrada-digital-title" className="display mt-5 text-4xl text-fg sm:text-5xl">
            {berradaDigital.name}
          </h3>
          <p className="mt-2 text-fg-subtle">{b.category}</p>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-fg-muted">{b.summary}</p>
          <a
            href={berradaDigital.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${button.primary} mt-8 w-full sm:w-auto`}
          >
            {b.cta}
            <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden="true" />
            <span className="sr-only"> {t.common.externalHint}</span>
          </a>
        </div>

        <div className="border-t border-line pt-8 md:border-s md:border-t-0 md:ps-10 md:pt-0 lg:ps-12">
          <p className="font-semibold text-fg">{b.marketsLabel}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {b.markets.map((market) => (
              <li key={market} className="rounded-full border border-line-strong px-3.5 py-1.5 text-sm text-fg-muted">
                {market}
              </li>
            ))}
          </ul>
          <p className="mt-8 font-semibold text-fg">{b.highlightsLabel}</p>
          <ul className="mt-4 space-y-3 text-[0.95rem] leading-relaxed text-fg-muted">
            {b.highlights.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
