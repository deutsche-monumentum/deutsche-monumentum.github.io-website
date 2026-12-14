// Absenden eines Kontaktformulars (Web3Forms + Lead-Messung über den Tag Manager).
// Gleiche Logik wie im Kontakt-Fenster (KontaktModal.astro) – hier als Baustein für die Kontakt-Sektion am Seitenende.
export function formularAnbinden(form: HTMLFormElement) {
  const meldung = form.querySelector('.meldung') as HTMLElement;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const schluessel = form.dataset.schluessel;
    if (!schluessel) {
      meldung.hidden = false;
      meldung.textContent = 'Testversion: Das Formular ist noch nicht angebunden. Bitte schreiben Sie an info@deutsche-monumentum.de.';
      return;
    }
    // Zusatzangaben wie in Webflow (dmFormMeta): Seiten-URL, UTM (nur mit Marketing-Einwilligung), Projekt der Seite
    const w = window as any;
    const marketing = w.DMCONSENT === 'all' || w.DMCONSENT === 'm';
    const utmJetzt = location.search.replace(/^\?/, '').split('&').filter((p) => /^utm_[a-z]+=/i.test(p)).join('&');
    let utm = '';
    try { if (utmJetzt && marketing) sessionStorage.setItem('dm-utm', utmJetzt); utm = utmJetzt || (marketing ? sessionStorage.getItem('dm-utm') || '' : ''); } catch { utm = utmJetzt; }
    const projektSeite = document.getElementById('dm-lp-projekt')?.textContent?.trim() || '';
    const daten: Record<string, unknown> = Object.fromEntries(new FormData(form).entries());
    // Zoho-Parser liest die Formular-Mail zeilenweise: Absätze in der Nachricht verschieben sonst alle folgenden Felder.
    // Deshalb Zeilenumbrüche durch „ / “ ersetzen (Text bleibt vollständig). Leere Nachricht ist erlaubt.
    if (typeof daten.Nachricht === 'string') daten.Nachricht = daten.Nachricht.replace(/\s*[\r\n]+\s*/g, ' / ').trim();
    daten['Einwilligung Newsletter'] = (form.elements.namedItem('Einwilligung Newsletter') as HTMLInputElement).checked ? 'Ja' : 'Nein';
    Object.assign(daten, {
      'Seiten-URL': location.href, UTM: utm, 'Projekt der Seite': projektSeite,
      access_key: schluessel, subject: form.dataset.betreff, from_name: form.dataset.absender,
      replyto: daten['E-Mail'], botcheck: (form.elements.namedItem('botcheck') as HTMLInputElement).checked,
    });
    // Kopie an den Zoho-Parser (Web3Forms „ccemail“, nur Pro-Tarif) – siehe src/data/formular.ts
    if (form.dataset.kopie) daten.ccemail = form.dataset.kopie;
    const knopf = form.querySelector('.senden') as HTMLButtonElement;
    knopf.disabled = true; knopf.textContent = 'Wird gesendet …';
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(daten) });
      const antwort = await res.json();
      if (!res.ok || !antwort.success) throw new Error(antwort.message || res.status);
      // Lead-Messung wie in Webflow: Der Google Tag Manager (GTM-WQP39CQ) löst Google Ads, Meta (beide Pixel),
      // LinkedIn und Microsoft Ads bei „ajaxComplete“ mit einer Adresse „/api/v1/form“ und Status 200 aus –
      // genau das meldet Webflow nach dem Absenden. Dasselbe Signal senden wir hier, danach geht es zur Danke-Seite.
      // Zusätzlich „formular_gesendet“ als eigenes, sprechendes Ereignis für spätere Auslöser im Tag Manager.
      // Ohne Tag Manager (keine Einwilligung, Vorschau) geht es sofort weiter.
      let weiter = false;
      const zurDankeseite = () => { if (!weiter) { weiter = true; location.href = form.action; } };
      if (w.google_tag_manager && Array.isArray(w.dataLayer)) {
        w.dataLayer.push({ event: 'formular_gesendet', formular: form.getAttribute('name') || 'Kontaktformular', projekt: projektSeite });
        w.dataLayer.push({
          event: 'ajaxComplete',
          attributes: { type: 'POST', url: `${location.origin}/api/v1/form/deutsche-monumentum`, pathname: '/api/v1/form/deutsche-monumentum', hostname: location.hostname, statusCode: 200, statusText: 'OK' },
          eventCallback: zurDankeseite, eventTimeout: 2000,
        });
        setTimeout(zurDankeseite, 2500);
      } else {
        zurDankeseite();
      }
    } catch {
      knopf.disabled = false; knopf.textContent = 'Absenden';
      meldung.hidden = false;
      meldung.textContent = 'Das hat leider nicht geklappt. Bitte versuchen Sie es erneut oder schreiben Sie an info@deutsche-monumentum.de.';
    }
  });
}
