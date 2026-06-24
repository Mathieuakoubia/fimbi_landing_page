"use client";

import { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

const faqData: FaqItem[] = [
  {
    question: "Comment vous faites pour que ce soit vraiment 100% entre femmes ?",
    answer:
      "On prend ca tres au serieux. Chaque nouvelle membre envoie un selfie en temps reel et une piece d'identite. Notre equipe verifie chaque demande a la main. C'est peut-etre un peu plus long que de s'inscrire sur Insta, mais c'est ce qui fait que tu peux echanger en toute confiance ici.",
  },
  {
    question: "C'est payant ?",
    answer:
      "Non ma belle, Fimbi est gratuite. Les forums, le radar d'activites, la messagerie... tout est accessible sans sortir la carte. On prevoit des options premium plus tard pour des fonctionnalites en plus, mais le coeur de l'experience restera toujours gratuit. Promis.",
  },
  {
    question: "Comment marche le radar pour trouver des activites pres de chez moi ?",
    answer:
      "Le radar utilise ta position (seulement si tu l'autorises, evidemment) pour te montrer les sorties, ateliers et evenements organises par des femmes dans ton coin. Tu choisis le rayon qui te convient et tu peux couper la geolocalisation quand tu veux. C'est toi qui decides, toujours.",
  },
  {
    question: "Mes donnees sont en securite chez vous ?",
    answer:
      "On ne plaisante pas avec ca. Tes donnees sont chiffrees, on ne vend rien a personne et on respecte le RGPD a la lettre. Tu peux voir, modifier ou supprimer tes infos a tout moment depuis ton profil. Ta vie privee c'est sacre, et on la protege comme la notre.",
  },
];

export default function FloatingFaq() {
  const [isOpen, setIsOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggle(index: number) {
    setOpenIndex(openIndex === index ? null : index);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-primary text-white shadow-lg transition-transform hover:scale-110 hover:bg-primary-dark"
        aria-label="Ouvrir la FAQ"
      >
        <svg
          className="h-7 w-7"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed top-0 right-0 z-50 flex h-full w-full flex-col bg-cream shadow-2xl transition-transform duration-300 ease-in-out md:max-w-lg ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="FAQ"
      >
        <div className="flex items-center justify-between border-b border-primary/10 px-4 py-4 md:px-6 md:py-5">
          <div>
            <h2 className="text-lg font-bold text-foreground md:text-xl">
              On te dit tout
            </h2>
            <p className="text-xs text-foreground/50 md:text-sm">
              Les questions qu&apos;on nous pose le plus
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-foreground/60 transition-colors hover:bg-primary/10 hover:text-primary"
            aria-label="Fermer la FAQ"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 md:px-6 md:py-6">
          <div className="space-y-3 md:space-y-4">
            {faqData.map((item, index) => {
              const isItemOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left md:gap-4 md:px-5 md:py-4"
                    aria-expanded={isItemOpen}
                  >
                    <span className="text-sm font-semibold text-foreground md:text-base">
                      {item.question}
                    </span>
                    <svg
                      className={`h-5 w-5 shrink-0 text-primary transition-transform duration-300 ${
                        isItemOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isItemOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-4 pb-3.5 text-xs leading-relaxed text-foreground/70 md:px-5 md:pb-4 md:text-sm">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="border-t border-primary/10 px-4 py-3 text-center md:px-6 md:py-4">
          <p className="text-xs text-foreground/50 md:text-sm">
            T&apos;as encore une question ?{" "}
            <a
              href="#beta"
              onClick={() => setIsOpen(false)}
              className="font-semibold text-primary hover:underline"
            >
              Ecris-nous, on repond toujours
            </a>
          </p>
        </div>
      </aside>
    </>
  );
}
