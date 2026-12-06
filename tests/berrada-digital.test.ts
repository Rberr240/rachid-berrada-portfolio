/**
 * BERRADA DIGITAL (produit indépendant de Rachid) dans chaque langue :
 * - premier écran (carte de visite, arrivée du QR code) : lien sous les
 *   actions de contact, aussi sur la carte compacte /[langue]/c ;
 * - menu principal : lien vers l'ancre de la carte des réalisations ;
 * - carte des réalisations : bouton « Découvrir le projet ».
 * Tous les liens externes : nouvel onglet + noopener noreferrer, libellés
 * traduits. Vérifié sur le HTML réellement généré par `next build`.
 * Ignoré si aucun build n'est présent (lancer `npm run build` avant).
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

const APP = join(process.cwd(), ".next", "server", "app");
const built = existsSync(join(APP, "fr.html"));
const PRODUCT_URL = "https://berradadigital.netlify.app/";
const LABELS: Record<string, { hero: string; card: string }> = {
  fr: { hero: "Voir les démonstrations", card: "Découvrir le projet" },
  en: { hero: "See the demos", card: "Discover the project" },
  pt: { hero: "Ver as demonstrações", card: "Descobrir o projeto" },
  ar: { hero: "شاهد العروض التجريبية", card: "اكتشف المشروع" },
};

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
const read = (page: string) => readFileSync(join(APP, `${page}.html`), "utf8");

/** Liens complets (<a …>…</a>) vers le site BERRADA DIGITAL dans un fragment HTML. */
function productLinks(html: string) {
  return [...html.matchAll(new RegExp(`<a[^>]*href="${escape(PRODUCT_URL)}"[^>]*>[\\s\\S]*?</a>`, "g"))].map((m) => m[0]);
}

function assertSafe(link: string, where: string) {
  const open = link.slice(0, link.indexOf(">") + 1);
  assert.match(open, /target="_blank"/, `${where} : target`);
  assert.match(open, /rel="noopener noreferrer"/, `${where} : rel`);
}

test("source unique : URL et ancre de BERRADA DIGITAL dans facts.ts", () => {
  const facts = readFileSync(join(process.cwd(), "src/content/facts.ts"), "utf8");
  assert.match(facts, new RegExp(`url: "${escape(PRODUCT_URL)}"`));
  assert.match(facts, /anchor: "berrada-digital"/);
});

test("build : lien BERRADA DIGITAL dans le premier écran (accueil et carte compacte)", { skip: !built }, () => {
  for (const [lang, { hero }] of Object.entries(LABELS)) {
    for (const page of [lang, `${lang}/c`]) {
      const section = read(page).match(/<section id="accueil"[\s\S]*?<\/section>/)?.[0];
      assert.ok(section, `${page} : section d'accueil absente`);
      const links = productLinks(section);
      assert.equal(links.length, 1, `${page} : un lien BERRADA DIGITAL dans le premier écran`);
      assertSafe(links[0], page);
      assert.ok(links[0].includes(`>${hero}<`), `${page} : libellé « ${hero} »`);
      assert.ok(links[0].includes(">BERRADA DIGITAL<"), `${page} : nom de marque`);
      // Sous les actions de contact : les 4 actions restent avant le lien.
      assert.ok(section.indexOf('href="https://wa.me/') < section.indexOf(PRODUCT_URL), `${page} : ordre`);
    }
  }
});

test("build : menu, carte et bouton BERRADA DIGITAL dans chaque langue", { skip: !built }, () => {
  for (const [lang, { card }] of Object.entries(LABELS)) {
    const html = read(lang);

    // Menu principal : lien vers l'ancre de la carte, libellé de marque.
    assert.match(html, new RegExp(`<a[^>]*href="/${lang}#berrada-digital"[^>]*>BERRADA DIGITAL</a>`), `${lang} : lien de menu`);

    // Carte des réalisations : ancre, titre, bouton traduit et sécurisé.
    const article = html.match(/<article[^>]*id="berrada-digital"[\s\S]*?<\/article>/)?.[0];
    assert.ok(article, `${lang} : carte absente`);
    assert.match(article, /id="berrada-digital-title"[^>]*>BERRADA DIGITAL</, `${lang} : titre de la carte`);
    const links = productLinks(article);
    assert.equal(links.length, 1, `${lang} : un bouton dans la carte`);
    assertSafe(links[0], lang);
    assert.match(links[0], new RegExp(`^<a[^>]*>${escape(card)}<`), `${lang} : libellé « ${card} »`);
  }
});

test("build : libellés BERRADA DIGITAL d'une seule langue par page", { skip: !built }, () => {
  for (const lang of Object.keys(LABELS)) {
    for (const page of [lang, `${lang}/c`]) {
      const html = read(page);
      for (const [other, labels] of Object.entries(LABELS)) {
        if (other === lang) continue;
        for (const label of Object.values(labels)) assert.ok(!html.includes(label), `${page} contient « ${label} »`);
      }
    }
  }
});

test("build : tout lien vers BERRADA DIGITAL ouvre un nouvel onglet sécurisé", { skip: !built }, () => {
  for (const lang of Object.keys(LABELS)) {
    for (const page of [lang, `${lang}/c`]) {
      const links = productLinks(read(page));
      assert.ok(links.length > 0, page);
      for (const link of links) assertSafe(link, page);
    }
  }
});
