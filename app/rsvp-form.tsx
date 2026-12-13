"use client";

import { type FormEvent, useEffect, useId, useRef, useState } from "react";

type Attendance = "yes" | "no";

type Guest = {
  id: number;
  name: string;
  diet: string;
};

type ResponsePreview = {
  attendance: Attendance;
  guests: Guest[];
  requestId?: string;
};

const dietaryOptions = ["Keine besonderen Wünsche", "Vegetarisch", "Vegan"];
const receiptKey = "hochzeit-vince-linda-hartig:rsvp-received";

function readReceipt() {
  try {
    return window.localStorage.getItem(receiptKey) === "yes";
  } catch {
    return false;
  }
}

function saveReceipt() {
  try {
    window.localStorage.setItem(receiptKey, "yes");
  } catch {
    // The response is still confirmed when the browser blocks storage.
  }
}

export function RsvpForm({ endpoint }: { endpoint?: string }) {
  const formId = useId();
  const [attendance, setAttendance] = useState<Attendance>();
  const [guests, setGuests] = useState<Guest[]>([{ id: 0, name: "", diet: "" }]);
  const [preview, setPreview] = useState<ResponsePreview | null>(null);
  const [formReady, setFormReady] = useState(false);
  const [hasReceipt, setHasReceipt] = useState(false);
  const [delivery, setDelivery] = useState<"ready" | "sending" | "sent" | "error">("ready");
  const nextId = useRef(1);
  const focusGuest = useRef<number | null>(null);
  const addButton = useRef<HTMLButtonElement>(null);
  const previewHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    setFormReady(true);
    if (!endpoint) return;

    setHasReceipt(readReceipt());

    function syncReceipt(event: StorageEvent) {
      if (event.key === receiptKey || event.key === null) {
        setHasReceipt(readReceipt());
      }
    }

    window.addEventListener("storage", syncReceipt);
    return () => window.removeEventListener("storage", syncReceipt);
  }, [endpoint]);

  useEffect(() => {
    if (preview) {
      previewHeading.current?.focus();
    } else if (focusGuest.current !== null) {
      document.getElementById(`${formId}-${focusGuest.current}-name`)?.focus();
      focusGuest.current = null;
    }
  }, [formId, guests.length, preview]);

  function updateGuest(id: number, field: "name" | "diet", value: string) {
    setGuests((current) => current.map((guest) => (
      guest.id === id ? { ...guest, [field]: value } : guest
    )));
  }

  function addGuest() {
    const id = nextId.current++;
    focusGuest.current = id;
    setGuests((current) => [...current, { id, name: "", diet: "" }]);
  }

  function removeGuest(id: number) {
    setGuests((current) => current.filter((guest) => guest.id !== id));
    addButton.current?.focus();
  }

  const visibleGuests = attendance === "no" ? guests.slice(0, 1) : guests;

  function showPreview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!attendance) return;

    setPreview({
      attendance,
      guests: visibleGuests.map((guest) => ({ ...guest, name: guest.name.trim() })),
      requestId: endpoint ? crypto.randomUUID() : undefined,
    });
    setDelivery("ready");
  }

  async function sendResponse() {
    const requestId = preview?.requestId;
    if (!endpoint || !preview || !requestId || delivery === "sending" || delivery === "sent") return;

    const submitOnce = async () => {
      if (readReceipt()) {
        setHasReceipt(true);
        setDelivery("ready");
        return;
      }

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=UTF-8" },
        credentials: "omit",
        signal: AbortSignal.timeout(20000),
        body: JSON.stringify({
          id: requestId,
          attendance: preview.attendance,
          guests: preview.guests.map(({ name, diet }) => ({
            name,
            diet: preview.attendance === "yes" ? diet : "",
          })),
        }),
      });
      const receipt: { ok?: boolean; id?: string } | null = response.ok ? await response.json() : null;
      if (receipt?.ok !== true || receipt.id !== requestId) {
        setDelivery("error");
        return;
      }

      saveReceipt();
      setDelivery("sent");
    };

    setDelivery("sending");
    try {
      if (navigator.locks) {
        await navigator.locks.request(receiptKey, submitOnce);
      } else {
        await submitOnce();
      }
    } catch {
      setDelivery("error");
    }
  }

  if (endpoint && hasReceipt) {
    return (
      <div className="response-card">
        <h3 className="font-display text-4xl">Rückmeldung erhalten</h3>
        <p role="status" className="mt-3 text-sm text-muted">
          Eure Rückmeldung wurde in diesem Browser bereits gesendet. Für Änderungen meldet euch bitte direkt bei Linda und Vincent.
        </p>
      </div>
    );
  }

  if (preview) {
    const guestCount = preview.guests.length;
    const status = preview.attendance === "yes"
      ? `Zusage für ${guestCount} ${guestCount === 1 ? "Person" : "Personen"}`
      : "Absage";

    return (
      <div className="response-card">
        <h3 ref={previewHeading} tabIndex={-1} className="font-display text-4xl">
          Eure Rückmeldung
        </h3>
        <p role="status" className="mt-3 text-sm text-muted">
          {delivery === "sent"
            ? "Danke! Eure Rückmeldung ist bei uns angekommen."
            : endpoint ? "Prüft bitte eure Angaben vor dem Absenden." : "Das ist eine Vorschau. Die Angaben bleiben auf dieser Seite."}
        </p>
        <p className="mt-6 text-sm font-semibold">{status}</p>
        <ul className="mt-2 divide-y divide-rule border-y border-rule" aria-label="Personen in der Rückmeldung">
          {preview.guests.map((guest) => (
            <li key={guest.id} className="grid gap-1 py-4 sm:grid-cols-[1fr_auto] sm:gap-4">
              <span className="min-w-0 break-words font-medium">{guest.name}</span>
              {preview.attendance === "yes" && (
                <span className="text-sm text-muted">{guest.diet || "Kein Essenswunsch angegeben"}</span>
              )}
            </li>
          ))}
        </ul>
        {delivery === "error" && (
          <p role="alert" className="mt-4 text-sm text-rust">
            Wir konnten den Eingang nicht bestätigen. Bitte versucht es erneut.
          </p>
        )}
        {delivery !== "sent" && (
          <div className="mt-6 flex flex-wrap gap-3">
            {endpoint && (
              <button
                className="button-primary disabled:opacity-60"
                type="button"
                disabled={delivery === "sending"}
                onClick={sendResponse}
              >
                {delivery === "sending" ? "Wird gesendet …" : "Rückmeldung absenden"}
              </button>
            )}
            <button
              className="button-outline disabled:opacity-60"
              type="button"
              disabled={delivery === "sending"}
              onClick={() => {
                focusGuest.current = 0;
                setPreview(null);
              }}
            >
              Angaben bearbeiten
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <form className="response-card" onSubmit={showPreview}>
      <fieldset>
        <legend className="text-sm font-semibold">Bist du dabei?</legend>
        <div className="mt-3 grid gap-2 min-[450px]:grid-cols-2">
          <label className="attendance-choice">
            <input
              type="radio"
              name={`${formId}-attendance`}
              value="yes"
              checked={attendance === "yes"}
              onChange={() => setAttendance("yes")}
              required
            />
            Ja, ich bin dabei
          </label>
          <label className="attendance-choice">
            <input
              type="radio"
              name={`${formId}-attendance`}
              value="no"
              checked={attendance === "no"}
              onChange={() => setAttendance("no")}
              required
            />
            Nein, leider nicht
          </label>
        </div>
      </fieldset>

      <div className="mt-7 space-y-5">
        {visibleGuests.map((guest, index) => (
          <fieldset key={guest.id} className="guest-fields">
            <legend className="text-sm font-semibold">{index === 0 ? "Deine Angaben" : `Person ${index + 1}`}</legend>
            {index > 0 && (
              <button
                type="button"
                className="text-action mb-3 ml-auto flex"
                aria-label={`Person ${index + 1} entfernen`}
                onClick={() => removeGuest(guest.id)}
              >
                Entfernen
              </button>
            )}
            <div className="grid gap-4 min-[640px]:grid-cols-2">
              <label className="field-label">
                Vor- und Nachname
                <input
                  id={`${formId}-${guest.id}-name`}
                  type="text"
                  autoComplete={index === 0 ? "name" : `section-guest${guest.id} name`}
                  placeholder="Name eingeben"
                  value={guest.name}
                  onChange={(event) => updateGuest(guest.id, "name", event.target.value)}
                  pattern={".*\\S.*"}
                  required
                />
              </label>
              {attendance !== "no" && (
                <label className="field-label">
                  Essenswunsch <span className="font-normal text-muted">(optional)</span>
                  <select value={guest.diet} onChange={(event) => updateGuest(guest.id, "diet", event.target.value)}>
                    <option value="">Keine Angabe</option>
                    {dietaryOptions.map((option) => <option key={option}>{option}</option>)}
                  </select>
                </label>
              )}
            </div>
          </fieldset>
        ))}
      </div>

      {attendance !== "no" && (
        <button ref={addButton} type="button" className="text-action mt-4" onClick={addGuest}>
          <span aria-hidden="true">+</span> Person hinzufügen
        </button>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-rule pt-5">
        <button type="submit" disabled={!formReady} className="button-primary disabled:opacity-60">
          Rückmeldung ansehen
        </button>
        <p className="text-xs text-muted">
          {endpoint ? "Beim Absenden werden die Angaben für Linda und Vincent in Google Sheets gespeichert." : "Die Angaben bleiben auf dieser Seite."}
        </p>
      </div>
      <noscript>
        <p className="mt-3 text-sm text-muted">Aktiviere JavaScript, um die Rückmeldung auszuprobieren.</p>
      </noscript>
    </form>
  );
}
