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
// Stand Webflow live 03.12.2026, Reihenfolge wie dort.
export const formularProjekte = [
  { wert: 'Nürnberg', text: 'Denkmal Nürnberg' },
  { wert: 'Pfungstadt QNG', text: 'Pfungstadt QNG' },
  { wert: 'Wuppertal Fabrik', text: 'Fabrik Lofts Wuppertal' },
  { wert: 'Leipzig', text: 'Leipzig Gründerzeithaus' },
  { wert: 'Edesheim', text: 'Weingut Renner Edesheim' },
  { wert: 'Wuppertal Gründerzeit', text: 'Wuppertal Gründerzeithaus' },
  { wert: 'Asperg', text: 'Denkmal Asperg / Ludwigsburg' },
  { wert: 'Rastatt', text: 'Stallungen in Rastatt' },
];
