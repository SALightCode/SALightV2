import { Link } from "react-router-dom";
import PageShell from "../components/PageShell.jsx";

export default function Impressum() {
  return (
    <PageShell>
      <section className="page-hero section-shell legal-hero">
        <p className="eyebrow">Impressum</p>
        <h1>Impressum</h1>
        <p>Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG).</p>
      </section>

      <section className="section-shell legal-content">
        <h2>Angaben zum Anbieter</h2>
        <p>
          SALight – Marwin Sawade<br />
          Marwin Sawade<br />
          Am Bornrain 1<br />
          35099 Burgwald<br />
          Deutschland
        </p>

        <h3>Kontakt</h3>
        <p>
          E-Mail:{" "}
          <a href="mailto:marwinsawade@gmail.com">
            marwinsawade@gmail.com
          </a>
        </p>
        <p>
          Für Veranstaltungsanfragen kannst du auch unser{" "}
          <Link to="/eventanfragen">Eventanfrageformular</Link> verwenden.
        </p>

        <h2>Urheberrecht</h2>
        <p>
          Die Inhalte dieser Website unterliegen dem geltenden Urheberrecht.
          Soweit nicht anders angegeben, liegen die Rechte an den eigenen
          Texten, Fotografien und Grafiken beim jeweiligen Rechteinhaber.
          Die Nutzung fremder Inhalte erfolgt nach Maßgabe der jeweiligen
          Berechtigungen.
        </p>

        <h2>Externe Links</h2>
        <p>
          Diese Website enthält Links zu externen Angeboten. Mit dem
          Anklicken eines solchen Links verlässt du unseren Webauftritt.
          Für die Inhalte der verlinkten Angebote sind deren Betreiber
          verantwortlich. Bei Hinweisen auf rechtswidrige Inhalte
          prüfen wir die betroffenen Verlinkungen.
        </p>

        <h2>Datenschutz</h2>
        <p>
          Informationen zur Verarbeitung personenbezogener Daten findest
          du in unserer <Link to="/datenschutz">Datenschutzerklärung</Link>.
        </p>
      </section>
    </PageShell>
  );
}
