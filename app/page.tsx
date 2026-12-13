import Image from "next/image";
import { FallingLeaves } from "./falling-leaves";
import garden from "./images/wedding-garden.webp";
import { RsvpForm } from "./rsvp-form";

const saturday = {
  day: "Samstag",
  events: [
    { time: "15:00", title: "Ankommen", detail: "Zeit zum Hallo sagen und zum ersten Anstoßen." },
    { time: "16:00", title: "Trauung", detail: "Wir geben uns das Ja-Wort." },
    { time: "18:00", title: "Abendessen", detail: "Wir essen gemeinsam und nehmen uns Zeit für eure Reden." },
    { time: "20:30", title: "Tanz & Feier", detail: "Wir eröffnen die Tanzfläche." },
  ],
};

const weddingParty = [
  {
    role: "Brautjungfern",
    people: [
      { name: "Mara", introduction: "Begleitet Linda auf dem Weg zur Trauung." },
      { name: "Nele", introduction: "Hilft beim Ankommen und hat ein offenes Ohr für Fragen." },
    ],
  },
  {
    role: "Groomsmen",
    people: [
      { name: "Jonas", introduction: "Steht Vince vor und während der Trauung zur Seite." },
      { name: "Paul", introduction: "Hilft den Gästen, sich am Hochzeitstag zurechtzufinden." },
    ],
  },
];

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
      <header id="start" className="border-b border-rule">
        <div className="page-shell flex min-h-17 items-center justify-between gap-3 sm:min-h-20">
          <a aria-label="Linda und Vince, Start" href="#start" className="wordmark shrink-0">
            L <em>&amp;</em> V
          </a>
          <nav aria-label="Hauptnavigation" className="flex items-center gap-3 text-xs font-medium sm:gap-8 sm:text-sm">
            <a className="nav-link" href="#ablauf">Ablauf</a>
            <a className="nav-link" href="#hochzeitsteam">Hochzeitsteam</a>
            <a className="button-outline nav-response" href="#rueckmeldung">Rückmeldung</a>
          </nav>
        </div>
      </header>

      <main id="inhalt" tabIndex={-1}>
        <section className="page-shell hero" aria-labelledby="welcome-title">
          <div className="hero-copy">
            <p className="section-label text-rust">Wir heiraten</p>
            <h1 id="welcome-title" className="hero-title font-display" aria-label="Linda und Vince">
              <span className="block">Linda</span>
              <span className="block"><em className="text-rust">&amp;</em> Vince</span>
            </h1>
            <p className="max-w-[35ch] leading-relaxed text-muted">
              Schön, dass ihr diesen Tag mit uns feiert. Hier findet ihr den Ablauf und könnt uns sagen, wer dabei ist.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-8">
              <a className="button-primary" href="#rueckmeldung">
                Rückmeldung geben <span aria-hidden="true">→</span>
              </a>
              <a className="text-action" href="#ablauf">Zum Ablauf <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className="hero-photo relative overflow-hidden bg-garden">
            <Image
              src={garden}
              alt="Ein Brautpaar geht Hand in Hand durch einen Garten."
              className="object-cover"
              fill
              preload
              sizes="(min-width: 760px) 57vw, 100vw"
            />
            <FallingLeaves />
          </div>
        </section>

        <section id="ablauf" className="border-t border-rule bg-parchment" aria-labelledby="schedule-title">
          <div className="section-shell split-section section-space">
            <div>
              <h2 id="schedule-title" className="section-title">Der Ablauf</h2>
              <p className="mt-4 max-w-[25ch] text-sm leading-relaxed text-muted">
                Die Zeiten sind Beispiele und werden noch bestätigt.
              </p>
            </div>
            <div className="space-y-9">
              {programme.map(({ day, events }) => (
                <div key={day}>
                  <h3 className="section-label mb-3 text-rust">{day}</h3>
                  <ol className="divide-y divide-rule border-y border-rule">
                    {events.map((event) => (
                      <li key={event.time} className="grid grid-cols-[4.1rem_1fr] items-baseline gap-4 py-4 sm:grid-cols-[5.5rem_1fr] sm:gap-6 sm:py-5">
                        <time className="text-sm font-semibold tabular-nums text-rust sm:text-base" dateTime={event.time}>
                          {event.time}
                        </time>
                        <div>
                          <p className="font-display text-[1.65rem] leading-tight sm:text-3xl">{event.title}</p>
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

        <section id="hochzeitsteam" className="bg-garden text-ivory" aria-labelledby="party-title">
          <div className="section-shell section-space">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
              <h2 id="party-title" className="section-title">Unser Hochzeitsteam</h2>
              <p className="text-sm text-garden-muted">Beispielnamen und Kurztexte</p>
            </div>
            <div className="mt-9 grid gap-x-14 gap-y-8 sm:grid-cols-2 sm:mt-11">
              {weddingParty.map(({ role, people }) => (
                <div key={role}>
                  <h3 className="section-label mb-4 text-garden-muted">{role}</h3>
                  <ul className="divide-y divide-ivory/20 border-y border-ivory/20">
                    {people.map(({ name, introduction }) => (
                      <li key={name} className="py-4 sm:py-5">
                        <p className="font-display text-3xl leading-tight">{name}</p>
                        <p className="mt-1 text-sm leading-relaxed text-garden-muted">{introduction}</p>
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
            </div>
            <RsvpForm endpoint={rsvpEndpoint} />
          </div>
        </section>
      </main>

      <footer className="border-t border-rule">
        <div className="page-shell flex flex-wrap items-center justify-between gap-4 py-6">
          <p className="wordmark">Linda <em>&amp;</em> Vince</p>
          <a className="text-action" href="#start">Nach oben <span aria-hidden="true">↑</span></a>
        </div>
      </footer>
    </>
  );
}
