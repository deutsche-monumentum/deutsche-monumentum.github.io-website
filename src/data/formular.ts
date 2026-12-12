import { projekte } from './cms';
// Kontaktformular: Versand per E-Mail über Web3Forms (web3forms.com).
// Den Zugangsschlüssel („Access Key“) bekommt man kostenlos auf web3forms.com, er wird an die Empfänger-Adresse geschickt.
// Ist kein Schlüssel eingetragen, zeigt das Formular nur einen Hinweis statt zu senden.
export const formular = {
  schluessel: '785ffb31-0d72-4c27-86d9-8152b2a7c4b9',
  // Betreff NIE ändern: Zoho CRM (Parser) ordnet die Anfrage-Quelle anhand des Betreffs zu – wie in Webflow.
  betreff: 'Kontaktanfrage Website',          // allgemeines Formular (Webflow „Contact Modal 6 Form“)
  betreffLandingpage: 'Anfrage Landingpage',  // Landingpage-Formular (Webflow „LP Kontaktformular“)
  absenderName: 'Website Deutsche Monumentum',
  // Kopie jeder Anfrage an den Zoho-CRM-Parser (in Webflow: Email Notifications → To).
  // Web3Forms-Parameter „ccemail“ – nur im bezahlten Tarif (Pro). Leer = keine Kopie.
  // Ohne Pro-Tarif muss die Kopie anders laufen (z. B. Weiterleitungsregel im Postfach info@).
  kopieAn: '5p85jo4d@parser.eu.zohocrm.com',  // Zoho-CRM-Parser (Web3Forms Pro aktiv seit 11.12.2026; Parser nimmt nur Mails von web3forms an)
  // Datenschutz-Hinweis unter dem Absenden-Knopf (in Webflow gab es keinen). Eingeschaltet am 05.12.2026.
  datenschutzHinweis: true,
  // Spamschutz hCaptcha (im kostenlosen Web3Forms-Tarif enthalten). Zum Einschalten ALLE DREI Schritte:
  // 1. hier true · 2. im Web3Forms-Dashboard (Login info@) beim Formular „hCaptcha“ als Spamschutz wählen
  // 3. hCaptcha (Intuition Machines Inc., USA) in die Datenschutzerklärung aufnehmen.
  // Nur Schritt 1 ohne 2 = Rätsel wird angezeigt, aber nicht geprüft. Nur 2 ohne 1 = keine Anfrage kommt mehr an!
  hcaptcha: false,
};

// Tracking (Google Tag Manager, LinkedIn) nur auf der echten Domain – nicht in der Vorschau
export const trackingDomain = 'deutsche-monumentum.de';

// Auswahllisten im Kontaktformular – 1:1 wie im Webflow-Formular (Werte wie im CRM)
export const herkunft = ['Google', 'Youtube', 'Instagram', 'Linkedin', 'Facebook'];
// Projekte: „wert“ geht an Zoho und darf NICHT geändert werden (Zoho ordnet danach zu), „text“ sieht der Besucher.
// „slug“ = Projekt in Sanity. Die REIHENFOLGE im Formular kommt automatisch aus Sanity (Feld „Reihenfolge“),
// also immer genau wie auf der Projekte-Seite. Neue Projekte in Sanity ohne Eintrag hier erscheinen am Ende
// mit ihrem Namen als Wert – dann hier einen Eintrag mit dem Zoho-Namen ergänzen.
export const formularProjekteBasis = [
  { slug: 'nurnberg', wert: 'Nürnberg', text: 'Denkmal Nürnberg' },
  { slug: 'pfungstadt', wert: 'Pfungstadt QNG', text: 'Pfungstadt QNG' },
  { slug: 'wuppertal-lofts', wert: 'Wuppertal Fabrik', text: 'Fabrik Lofts Wuppertal' },
  { slug: 'leutscher-hof-leipzig', wert: 'Leipzig', text: 'Leipzig Gründerzeithaus' },
  { slug: 'edesheim', wert: 'Edesheim', text: 'Weingut Renner Edesheim' },
  { slug: 'jugendstilvilla-wuppertal', wert: 'Wuppertal Gründerzeit', text: 'Wuppertal Gründerzeithaus' },
  { slug: 'asperg-ludwigsburg', wert: 'Asperg', text: 'Denkmal Asperg / Ludwigsburg' },
  { slug: 'rastatt-stallungen', wert: 'Rastatt', text: 'Stallungen in Rastatt' },
];
const sanityReihenfolge = projekte.map((p) => p.slug);
const platz = (slug: string) => { const i = sanityReihenfolge.indexOf(slug); return i < 0 ? 999 : i; };
export const formularProjekte = [
  ...formularProjekteBasis,
  ...projekte
    .filter((p) => p.slug && !formularProjekteBasis.some((f) => f.slug === p.slug))
    .map((p) => ({ slug: p.slug, wert: p.name.replace(/[„“"]/g, ''), text: p.name.replace(/[„“"]/g, '') })),
].sort((a, b) => platz(a.slug) - platz(b.slug));
