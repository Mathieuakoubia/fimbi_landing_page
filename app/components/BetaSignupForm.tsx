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
      <div className="mx-auto w-full max-w-md rounded-3xl bg-white p-6 text-center shadow-lg md:p-12">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 md:h-16 md:w-16">
          <svg
            className="h-7 w-7 text-primary md:h-8 md:w-8"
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
        <h3 className="mb-2 text-xl font-bold text-foreground md:text-2xl">
          Yes {firstName}, t&apos;es dedans !
        </h3>
        <p className="text-sm text-foreground/70 md:text-base">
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
      className="mx-auto flex w-full max-w-md flex-col rounded-3xl bg-white p-6 shadow-lg md:p-12"
    >
      <div className="mb-5 md:mb-6">
        <label
          htmlFor="firstName"
          className="mb-1.5 block text-sm font-semibold text-foreground/80 md:mb-2"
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
          className="h-12 w-full rounded-2xl border-2 border-cream-dark bg-cream/50 px-4 text-base text-foreground outline-none transition-colors placeholder:text-foreground/40 focus:border-primary md:h-auto md:px-5 md:py-3"
        />
      </div>
      <div className="mb-6 md:mb-8">
        <label
          htmlFor="email"
          className="mb-1.5 block text-sm font-semibold text-foreground/80 md:mb-2"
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
          className="h-12 w-full rounded-2xl border-2 border-cream-dark bg-cream/50 px-4 text-base text-foreground outline-none transition-colors placeholder:text-foreground/40 focus:border-primary md:h-auto md:px-5 md:py-3"
        />
      </div>
      <button
        type="submit"
        className="h-14 w-full cursor-pointer rounded-2xl bg-primary text-base font-bold text-white shadow-md transition-colors hover:bg-primary-dark md:h-auto md:px-8 md:py-4 md:text-lg"
      >
        Je reserve ma place
      </button>
      <p className="mt-3 text-center text-[11px] text-foreground/40 md:mt-4 md:text-xs">
        Pas de spam, on est entre nous. Juste un petit mail quand c&apos;est pret.
      </p>
    </form>
  );
}
