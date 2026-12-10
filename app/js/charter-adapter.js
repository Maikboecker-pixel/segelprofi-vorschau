/* Charter-Anbindung. Ein Ort, an dem die App mit dem Charterpartner spricht.

   Der Partner wird dem Gast erst beim Absenden der Anfrage genannt (Einwilligung zur Weitergabe)
   und in der Bestätigung. In der Yachtauswahl erscheint er nicht.

   modus 'demo'  : nichts wird verschickt, die App zeigt nur die Bestätigung (jetzt aktiv).
   modus 'mail'  : öffnet eine fertig ausgefüllte E-Mail an CHARTER.mail.
   modus 'api'   : POST an endpoint (kleiner Proxy auf dem Segelprofi-Server, der an das
                   Buchungssystem des Partners weitergibt, z. B. Booking Manager oder NauSYS).
                   Schlüssel nie in diese Datei, nur auf den Server. */

export const CHARTER = {
  partner: 'Tonka Yachting',
  modus: 'demo',
  mail: '',          // Adresse von Tonka Yachting für Anfragen, noch offen
  endpoint: '',      // z. B. '/api/charter-anfrage'

  async anfrage(d) {
    const text = [
      `Charteranfrage über die Segelprofi-App`,
      `Yacht: ${d.yacht.modell} (${d.yacht.id}), Basis ${d.basis}`,
      `Woche ab: ${d.start}, Personen: ${d.personen}`,
      `Extras: ${d.extras.length ? d.extras.join(', ') : 'keine'}`,
      `Name: ${d.name}, E-Mail: ${d.email}, Telefon: ${d.tel || '-'}`,
      `Nachricht: ${d.nachricht || '-'}`
    ].join('\n');
    if (this.modus === 'mail' && this.mail) {
      location.href = `mailto:${this.mail}?subject=${encodeURIComponent('Charteranfrage ' + d.yacht.modell)}&body=${encodeURIComponent(text)}`;
      return { ok: true };
    }
    if (this.modus === 'api' && this.endpoint) {
      const r = await fetch(this.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...d, text }) });
      return { ok: r.ok };
    }
    return { ok: true, demo: true, text };
  }
};
