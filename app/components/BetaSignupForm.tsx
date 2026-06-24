"use client";

import { useState, type FormEvent } from "react";

export default function BetaSignupForm() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="mx-auto w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-lg md:p-12">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          <svg
            className="h-8 w-8 text-primary"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="mb-2 text-2xl font-bold text-foreground">
          Yes {firstName}, t&apos;es dedans !
        </h3>
        <p className="text-foreground/70">
          On est trop contentes de te compter parmi nous. On te previent tres
          vite a <span className="font-semibold text-primary">{email}</span>{" "}
          des que Fimbi ouvre ses portes. D&apos;ici la, prends soin de toi.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto w-full max-w-md rounded-3xl bg-white p-8 shadow-lg md:p-12"
    >
      <div className="mb-6">
        <label
          htmlFor="firstName"
          className="mb-2 block text-sm font-semibold text-foreground/80"
        >
          Comment tu t&apos;appelles ?
        </label>
        <input
          id="firstName"
          type="text"
          required
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          placeholder="Ton prenom"
          className="w-full rounded-2xl border-2 border-cream-dark bg-cream/50 px-5 py-3 text-foreground outline-none transition-colors placeholder:text-foreground/40 focus:border-primary"
        />
      </div>
      <div className="mb-8">
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-semibold text-foreground/80"
        >
          Ou on t&apos;ecrit ?
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="ton.email@exemple.com"
          className="w-full rounded-2xl border-2 border-cream-dark bg-cream/50 px-5 py-3 text-foreground outline-none transition-colors placeholder:text-foreground/40 focus:border-primary"
        />
      </div>
      <button
        type="submit"
        className="w-full cursor-pointer rounded-2xl bg-primary px-8 py-4 text-lg font-bold text-white shadow-md transition-colors hover:bg-primary-dark"
      >
        Je reserve ma place
      </button>
      <p className="mt-4 text-center text-xs text-foreground/40">
        Pas de spam, on est entre nous. Juste un petit mail quand c&apos;est pret.
      </p>
    </form>
  );
}
