"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { characters, isContact, isName } from "@/lib/signup";
import { save, useStored } from "@/lib/storage";
import { FairBadge } from "./fair-badge";
import { Hero } from "./hero";
import { button } from "./ui";

// Drifting badges behind the card: [emoji, left %, top %, delay s].
const floaters = [["💻", 8, 14, 0], ["🩺", 84, 10, 1.2], ["⚖️", 12, 74, 2], ["🚀", 88, 68, 0.6], ["🎓", 24, 42, 1.6], ["🎙️", 76, 40, 2.4], ["⚙️", 44, 88, 0.9], ["🧠", 62, 6, 1.9]] as const;

const field = "mt-1 min-h-11 w-full rounded-xl border-[3px] border-ink bg-card px-3";

/** Asks who the visitor is, once, after the opening animation. */
export function Welcome() {
  const name = useStored("game:name");
  // The About page stays open so that the privacy text can be read first.
  const needed = usePathname() !== "/about" && name === null;
  const dialog = useRef<HTMLDialogElement>(null);
  const [errors, setErrors] = useState<{ name?: string; character?: string; contact?: string }>({});
  const [sending, setSending] = useState(false);

  const open = () => {
    const box = dialog.current;
    if (box?.isConnected && !box.open && !document.documentElement.hasAttribute("data-intro")) box.showModal();
  };

  useEffect(() => {
    if (!needed) return;
    open();
    // Waits for the opening animation to finish.
    const observer = new MutationObserver(open);
    observer.observe(document.documentElement, { attributeFilter: ["data-intro"] });
    return () => observer.disconnect();
  }, [needed]);

  if (!needed) return null;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    const found = {
      name: isName(data.name) ? undefined : "Write your name, using letters.",
      character: data.title ? undefined : "Tap the one that is you.",
      contact: isContact(data.contact) ? undefined : "Write an email or a phone number.",
    };
    setErrors(found);
    if (found.name || found.character || found.contact) return;

    setSending(true);
    try {
      const response = await fetch("/api/signup", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: data.name, contact: data.contact, website: data.website }),
      });
      if (response.status === 400) {
        setErrors({ contact: "Check your name and your email or phone number." });
        setSending(false);
        return;
      }
    } catch {
      // Offline: a student is never locked out of the site.
    }
    save("game:title", data.title);
    save("game:name", data.name.trim());
    setSending(false);
  }

  const problem = (id: "name" | "character" | "contact") =>
    errors[id] && (
      <span id={`${id}-error`} className="mt-1 block text-sm font-bold text-red-800">
        {errors[id]}
      </span>
    );

  return (
    <dialog
      ref={dialog}
      aria-labelledby="welcome-title"
      onCancel={(event) => event.preventDefault()}
      onClose={open}
      className="welcome text-foreground"
    >
      <div className="welcome-sky" aria-hidden="true">
        <span className="welcome-rays" />
        {floaters.map(([emoji, left, top, delay]) => (
          <span key={emoji} className="float absolute text-3xl sm:text-5xl" style={{ left: `${left}%`, top: `${top}%`, animationDelay: `-${delay}s` }}>
            {emoji}
          </span>
        ))}
      </div>
      <div className="panel pop relative m-auto w-full max-w-md p-5">
      <FairBadge className="mb-3" />
      <h2 id="welcome-title" className="font-comic text-3xl tracking-wide text-primary sm:text-4xl">
        Every journey begins with a name. What&apos;s yours?
      </h2>
      <form noValidate onSubmit={submit} className="mt-3 grid gap-3">
        <label className="font-bold">
          Your first name
          <input name="name" autoComplete="given-name" maxLength={30} required className={field} aria-invalid={!!errors.name} aria-describedby={errors.name && "name-error"} />
          {problem("name")}
        </label>
        <fieldset aria-describedby={errors.character && "character-error"}>
          <legend className="font-bold">Choose your character</legend>
          <div className="mt-1 grid grid-cols-2 gap-3">
            {characters.map((character) => (
              <label key={character} data-theme={character === "Trailblazer" ? "computer-science" : "emerging"} className="welcome-pick lift">
                <input type="radio" name="title" value={character} className="sr-only" />
                <span aria-hidden="true" className="block">
                  <Hero field={character.toLowerCase()} className="mx-auto w-full max-w-32" />
                </span>
                <span className="font-comic text-xl tracking-wide sm:text-2xl">{character}</span>
              </label>
            ))}
          </div>
          {problem("character")}
        </fieldset>
        <label className="font-bold">
          Email or phone number
          <input name="contact" maxLength={100} required className={field} aria-invalid={!!errors.contact} aria-describedby={errors.contact && "contact-error"} />
          {problem("contact")}
        </label>
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <p className="text-sm text-muted">
          The forum saves your name and email or phone number to know who visited and to contact you.
          <Link href="/about" className="flex min-h-11 items-center underline">About your privacy</Link>
        </p>
        <button type="submit" disabled={sending} className={`${button} bg-pop!`}>
          {sending ? "Starting..." : "Start my journey"}
        </button>
      </form>
      </div>
    </dialog>
  );
}
