import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function DatenschutzPage() {
  return (
    <>
      <Header />

      <main className="flex-grow main-with-header">
        <div className="max-w-3xl mx-auto px-6 py-20">
          <h1 className="font-title text-4xl uppercase tracking-wider mb-8 text-[var(--color-brand-gold)]">
            Datenschutzerklärung
          </h1>

          <div className="space-y-6 text-sm text-[var(--color-text-main)] leading-relaxed">
            <section>
              <h2 className="text-xl font-semibold mb-3 font-title text-[var(--color-brand-gold)]">1. Datenschutz auf einen Blick</h2>
              <h3 className="font-semibold mt-2">Allgemeine Hinweise</h3>
              <p>
                Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können. Ausführliche Informationen zum Thema Datenschutz entnehmen Sie unserer unter diesem Text aufgeführten Datenschutzerklärung.
              </p>
            </section>

            <section className="pt-6 border-t border-[var(--color-border)]">
              <h2 className="text-xl font-semibold mb-3 font-title text-[var(--color-brand-gold)]">2. Allgemeine Hinweise und Pflichtinformationen</h2>
              <h3 className="font-semibold mt-2">Verantwortliche Stelle</h3>
              <p>Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:</p>
              <div className="bg-[var(--color-nude-light)] p-4 rounded-lg my-2">
                <p className="font-medium">Kyo Nails Studio</p>
                <p>Oeder Weg 33</p>
                <p>60318 Frankfurt am Main</p>
                <p>Telefon: +49 151 4161 9858</p>
                <p>E-Mail: info@kyonails.de</p>
              </div>
              <p className="mt-2">
                Verantwortliche Stelle ist die natürliche oder juristische Person, die allein oder gemeinsam mit anderen über die Zwecke und Mittel der Verarbeitung von personenbezogenen Daten (z. B. Namen, E-Mail-Adressen o. Ä.) entscheidet.
              </p>
            </section>

            <section className="pt-6 border-t border-[var(--color-border)]">
              <h2 className="text-xl font-semibold mb-3 font-title text-[var(--color-brand-gold)]">3. Datenerfassung auf unserer Website</h2>
              <h3 className="font-semibold mt-2">Terminanfrage-Formular</h3>
              <p>
                Wenn Sie uns per Formular eine Terminanfrage zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
              </p>
              <p className="mt-2">
                Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit der Erfüllung eines Vertrags zusammenhängt oder zur Durchführung vorvertraglicher Maßnahmen erforderlich ist.
              </p>
            </section>

            <section className="pt-6 border-t border-[var(--color-border)]">
              <h2 className="text-xl font-semibold mb-3 font-title text-[var(--color-brand-gold)]">4. Plugins und Tools</h2>
              <h3 className="font-semibold mt-2">Google Maps</h3>
              <p>
                Diese Seite nutzt über eine API den Kartendienst Google Maps. Anbieter ist die Google Ireland Limited (&quot;Google&quot;), Gordon House, Barrow Street, Dublin 4, Irland.
              </p>
              <p className="mt-2">
                Zur Nutzung der Funktionen von Google Maps ist es notwendig, Ihre IP-Adresse zu speichern. Diese Informationen werden in der Regel an einen Server von Google in den USA übertragen und dort gespeichert. Der Anbieter dieser Seite hat keinen Einfluss auf diese Datenübertragung.
              </p>
              <p className="mt-2">
                Die Nutzung von Google Maps erfolgt im Interesse einer ansprechenden Darstellung unserer Online-Angebote und an einer leichten Auffindbarkeit der von uns auf der Website angegebenen Orte. Dies stellt ein berechtigtes Interesse im Sinne von Art. 6 Abs. 1 lit. f DSGVO dar.
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
