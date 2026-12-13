import { Invitation } from "./invitation";
import ceremony from "./images/ceremony.webp";
import dance from "./images/dance.webp";
import mara from "./images/mara.webp";
import nele from "./images/nele.webp";
import jonas from "./images/jonas.webp";
import paul from "./images/paul.webp";
import Image from "next/image";
import { FallingLeaves } from "./falling-leaves";
import garden from "./images/wedding-garden.webp";
import { RsvpForm } from "./rsvp-form";

const saturday = {
  day: "Samstag",
  events: [
    { time: "15:00", title: "Ankommen", detail: "Holt euch ein kühles Getränk und lernt die anderen Gäste kennen. Nehmt kurz vor vier zur Trauung Platz." },
    { time: "16:00", title: "Trauung", detail: "Wir geben uns das Ja-Wort. Lasst die Handys für diesen Moment gerne in der Tasche." },
    { time: "16:45", title: "Empfang", detail: "Wir stoßen mit euch an! Danach versammeln wir uns für ein gemeinsames Foto." },
    { time: "18:00", title: "Abendessen", detail: "Zwischen den Gängen ist Zeit für eure Reden. Meldet euch dafür vorab bei unserem Hochzeitsteam." },
    { time: "20:30", title: "Eröffnungstanz", detail: "Den ersten Tanz übernehmen wir, beim zweiten freuen wir uns auf euch alle." },
    { time: "22:00", title: "Hochzeitstorte", detail: "Wir schneiden die Torte an. Danach geht’s zurück auf die Tanzfläche." },
  ],
};

const weddingParty = [
  {
    role: "Brautjungfern",
    people: [
      { name: "Mara", photo: mara, introduction: "Begleitet Linda auf dem Weg zur Trauung." },
      { name: "Nele", photo: nele, introduction: "Hilft beim Ankommen und hat ein offenes Ohr für Fragen." },
    ],
  },
  {
    role: "Groomsmen",
    people: [
      { name: "Jonas", photo: jonas, introduction: "Steht Vincent vor und während der Trauung zur Seite." },
      { name: "Paul", photo: paul, introduction: "Hilft den Gästen, sich am Hochzeitstag zurechtzufinden." },
    ],
  },
];

function Venue() {
  return (
    <section id="ort" className="bg-parchment" aria-labelledby="venue-title">
      <div className="section-shell section-space split-section">
        <div>
          <p className="section-label text-rust mb-5">Beispielort · Berlin</p>
          <h2 id="venue-title" className="section-title">Schloss Charlottenburg</h2>
          <address className="mt-6 not-italic leading-relaxed">
            Spandauer Damm 10–22<br />14059 Berlin
          </address>
          <h3 className="section-label mt-9 mb-2">Anreise</h3>
          <p className="max-w-[35ch] leading-relaxed text-muted">
            Nehmt den Bus M45 oder 309 bis zur Haltestelle Schloss Charlottenburg.
            Wir treffen uns um 15 Uhr vor dem Haupteingang.
          </p>
          <a className="text-action mt-6" href="https://www.google.com/maps/dir/?api=1&destination=Schloss+Charlottenburg+Berlin">
            Route planen <span aria-hidden="true">↗</span>
          </a>
        </div>
        <iframe
          title="Karte zum Beispielort Schloss Charlottenburg in Berlin"
          className="venue-map"
          loading="lazy"
          src="https://www.openstreetmap.org/export/embed.html?bbox=13.282%2C52.515%2C13.309%2C52.526&layer=mapnik&marker=52.5206%2C13.2957"
        />
      </div>
    </section>
  );
}

export default function Home() {
  const previewProgramme = process.env.NODE_ENV === "development" && process.env.WEDDING_PREVIEW
    ? process.env.WEDDING_PREVIEW_PROGRAMME
    : undefined;
  const previewDays: (typeof saturday)[] = previewProgramme ? JSON.parse(previewProgramme) : [];
  const programme = [...previewDays, saturday];
  const rsvpEndpoint = process.env.RSVP_SHEETS_URL?.trim();

  if (rsvpEndpoint) {
    const url = new URL(rsvpEndpoint);
    if (url.origin !== "https://script.google.com" || !url.pathname.endsWith("/exec") || url.username || url.password || url.search || url.hash) {
      throw new Error("RSVP_SHEETS_URL must be the deployed Google Apps Script /exec URL.");
    }
  }

  return (
    <>
      <a className="skip-link" href="#inhalt">Zum Inhalt</a>
      <header id="start">
        <div className="page-shell flex items-center justify-between">
          <a href="#start" className="wordmark">Linda <em>&amp;</em> Vincent</a>
          <nav aria-label="Hauptnavigation" className="flex items-center gap-8 text-sm font-medium">
            <a className="nav-link" href="#ablauf">Programm</a>
            <a className="nav-link" href="#ort">Anreise</a>
            <a className="nav-link" href="#hochzeitsteam">Hochzeitsteam</a>
            <a className="nav-link" href="#rueckmeldung">Rückmeldung</a>
          </nav>
        </div>
      </header>

      <Invitation>
        <section className="hero bg-garden text-ivory" aria-labelledby="welcome-title">
          <div className="hero-photo">
            <Image src={garden} alt="Ein Brautpaar geht Hand in Hand durch einen Garten." fill preload className="object-cover" sizes="100vw" />
            <FallingLeaves />
          </div>
          <div className="hero-copy page-shell">
            <p className="section-label">Wir heiraten</p>
            <h1 id="welcome-title" className="hero-title font-display" aria-label="Linda und Vincent">
              <span className="block">Linda</span>
              <span className="block"><em>&amp;</em> Vincent</span>
            </h1>
            <p className="max-w-[32ch] leading-relaxed">Wir freuen uns darauf, diesen Tag mit euch zu feiern.</p>
            <a href="#ablauf" className="mt-8 inline-flex items-center gap-4 text-sm">
              Zum Programm <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <section id="ablauf" className="bg-paper" aria-labelledby="schedule-title">
          <div className="schedule-photo">
            <Image src={ceremony} alt="" fill sizes="(min-width: 880px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="schedule-copy">
            <h2 id="schedule-title" className="section-title">Unser Programm</h2>
            <p className="mt-4 mb-8 text-sm text-muted">Beispielprogramm · Die Zeiten stehen noch nicht fest.</p>
            <div className="space-y-9">
              {programme.map(({ day, events }) => (
                <div key={day}>
                  <h3 className="section-label mb-3 text-rust">{day}</h3>
                  <ol className="divide-y divide-rule border-y border-rule">
                    {events.map((event) => (
                      <li key={event.time} className="grid grid-cols-[4.1rem_1fr] items-baseline gap-3 py-3 sm:grid-cols-[4rem_1fr] sm:gap-5">
                        <time className="text-sm font-semibold tabular-nums text-rust sm:text-base" dateTime={event.time}>
                          {event.time}
                        </time>
                        <div>
                          <p className="font-display text-[1.6rem] leading-tight">{event.title}</p>
                          <p className="mt-1 text-sm leading-relaxed text-muted">{event.detail}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Venue />

        <section id="hochzeitsteam" className="bg-garden text-ivory" aria-labelledby="party-title">
          <div className="section-shell section-space">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
              <h2 id="party-title" className="section-title">Unser Hochzeitsteam</h2>
              <p className="text-sm text-garden-muted">Beispielfotos, Namen und Kurztexte</p>
            </div>
            <div className="mt-9 grid gap-x-14 gap-y-8 sm:grid-cols-2 sm:mt-11">
              {weddingParty.map(({ role, people }) => (
                <div key={role}>
                  <h3 className="section-label mb-4 text-garden-muted">{role}</h3>
                  <ul className="divide-y divide-ivory/20 border-y border-ivory/20">
                    {people.map(({ name, photo, introduction }) => (
                      <li key={name} className="flex items-center gap-5 py-4 sm:py-5">
                        <Image className="portrait" src={photo} alt="" />
                        <div>
                          <p className="font-display text-3xl leading-tight">{name}</p>
                          <p className="mt-1 text-sm leading-relaxed text-garden-muted">{introduction}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="rueckmeldung" className="bg-paper" aria-labelledby="rsvp-title">
          <div className="section-shell split-section section-space">
            <div>
              <h2 id="rsvp-title" className="section-title">Rückmeldung</h2>
              <p className="mt-4 max-w-[28ch] leading-relaxed text-muted">
                Sagt uns, ob ihr dabei seid, wer mitkommt und ob ihr Essenswünsche habt.
              </p>
              <div className="dance">
                <Image src={dance} alt="" />
              </div>
            </div>
            <RsvpForm endpoint={rsvpEndpoint} />
          </div>
        </section>
      </Invitation>

      <footer className="border-t border-rule">
        <div className="page-shell flex flex-wrap items-center justify-between gap-4 py-6">
          <p className="wordmark">Linda <em>&amp;</em> Vincent</p>
          <a className="text-action" href="#start">Nach oben <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </>
  );
}
