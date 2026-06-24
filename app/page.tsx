import Image from "next/image";
import BetaSignupForm from "./components/BetaSignupForm";
import FloatingFaq from "./components/FaqAccordion";
import PhoneMockup from "./components/PhoneMockup";

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-primary/10 bg-cream/80 backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6 md:py-4">
          <div className="flex items-center gap-2 md:gap-3">
            <Image
              src="/assets/images/Logo%20fimbi.png"
              alt="Fimbi logo"
              width={32}
              height={32}
              className="rounded-lg md:h-10 md:w-10 md:rounded-xl"
            />
            <span className="font-heading text-lg font-bold text-primary md:text-xl">
              Fimbi
            </span>
          </div>
          <a
            href="#beta"
            className="rounded-xl bg-primary px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-primary-dark md:rounded-2xl md:px-6 md:py-2.5 md:text-sm"
          >
            Je veux ma place
          </a>
        </nav>
      </header>

      <main className="flex-1">
        {/* ───── HERO ───── */}
        <section className="relative overflow-hidden bg-cream px-4 pb-12 pt-10 md:px-6 md:pb-28 md:pt-24">
          <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-secondary/20 blur-3xl md:h-72 md:w-72" />
          <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-accent/30 blur-3xl md:h-56 md:w-56" />

          <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-8 lg:flex-row lg:gap-16">
            <div className="flex-1 text-center lg:text-left">
              <span className="mb-3 inline-block rounded-full bg-secondary/20 px-3 py-1 text-xs font-semibold text-secondary-dark md:mb-4 md:px-4 md:py-1.5 md:text-sm">
                Un espace entre nous, rien que pour nous
              </span>
              <h1 className="mb-4 text-3xl font-bold leading-tight tracking-tight text-foreground md:mb-6 md:text-5xl lg:text-6xl">
                Retrouve ton <span className="text-primary">cercle</span>,{" "}
                celui qui te comprend vraiment.
              </h1>
              <p className="mb-6 text-base leading-relaxed text-foreground/70 md:mb-8 md:max-w-lg md:text-xl">
                On a toutes eu ce moment ou on cherche une amie, un conseil,
                une sortie... sans savoir vers qui se tourner. Fimbi, c&apos;est
                cet endroit safe ou tu peux etre toi-meme, rencontrer des
                femmes qui te ressemblent et tisser des liens vrais. Ici, pas de
                jugement, pas de masque.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <a
                  href="#beta"
                  className="w-full rounded-2xl bg-primary px-8 py-4 text-center text-base font-bold text-white shadow-lg transition-colors hover:bg-primary-dark sm:w-auto md:text-lg"
                >
                  Rejoins-nous
                </a>
                <a
                  href="#features"
                  className="w-full rounded-2xl border-2 border-primary/20 bg-white px-8 py-4 text-center text-base font-bold text-primary transition-colors hover:border-primary/40 hover:bg-primary/5 sm:w-auto md:text-lg"
                >
                  Comment ca marche ?
                </a>
              </div>
            </div>

            <div className="flex flex-1 justify-center">
              <div className="relative">
                <div className="absolute -inset-4 -rotate-3 rounded-[50px] bg-secondary/15 blur-sm" />
                <div className="absolute -inset-4 rotate-2 rounded-[50px] bg-accent/15 blur-sm" />
                <div className="relative">
                  <PhoneMockup />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ───── FONCTIONNALITES ───── */}
        <section id="features" className="bg-cream-dark/40 px-4 py-12 md:px-6 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 text-center md:mb-16">
              <span className="mb-2 inline-block rounded-full bg-accent/30 px-3 py-1 text-xs font-semibold text-foreground/70 md:mb-3 md:px-4 md:py-1.5 md:text-sm">
                Ce qui nous rend uniques
              </span>
              <h2 className="mb-3 text-2xl font-bold text-foreground md:mb-4 md:text-4xl">
                On a pense a tout pour toi
              </h2>
              <p className="mx-auto max-w-xl text-sm text-foreground/60 md:text-lg">
                Parce que tu merites un espace ou tu te sens vraiment chez toi,
                on a construit Fimbi autour de ce qui compte le plus.
              </p>
            </div>

            <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0">
              <div className="w-[85vw] shrink-0 snap-center rounded-3xl bg-white p-6 shadow-sm transition-shadow hover:shadow-lg md:w-auto md:p-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary md:mb-5 md:h-14 md:w-14">
                  <svg
                    className="h-6 w-6 md:h-7 md:w-7"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155"
                    />
                  </svg>
                </div>
                <h3 className="mb-2 text-lg font-bold text-foreground md:mb-3 md:text-xl">
                  Parle de tout, sans tabou
                </h3>
                <p className="text-sm leading-relaxed text-foreground/60 md:text-base">
                  Sante, carriere, maternite, bien-etre, coups de gueule ou
                  coups de coeur... Nos forums sont des espaces ou ta parole
                  compte. Tu poses ta question, tu partages ton vecu, et tu
                  trouves des soeurs qui comprennent.
                </p>
              </div>

              <div className="w-[85vw] shrink-0 snap-center rounded-3xl bg-white p-6 shadow-sm transition-shadow hover:shadow-lg md:w-auto md:p-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/20 text-secondary-dark md:mb-5 md:h-14 md:w-14">
                  <svg
                    className="h-6 w-6 md:h-7 md:w-7"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                    />
                  </svg>
                </div>
                <h3 className="mb-2 text-lg font-bold text-foreground md:mb-3 md:text-xl">
                  Sors de chez toi, on t&apos;attend
                </h3>
                <p className="text-sm leading-relaxed text-foreground/60 md:text-base">
                  Brunch le dimanche, seance yoga au parc, atelier poterie,
                  rando entre copines... Le radar te montre les activites
                  organisees par des femmes autour de toi. Plus d&apos;excuse pour
                  rester seule sur le canape.
                </p>
              </div>

              <div className="w-[85vw] shrink-0 snap-center rounded-3xl bg-white p-6 shadow-sm transition-shadow hover:shadow-lg md:w-auto md:p-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/30 text-foreground/70 md:mb-5 md:h-14 md:w-14">
                  <svg
                    className="h-6 w-6 md:h-7 md:w-7"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                    />
                  </svg>
                </div>
                <h3 className="mb-2 text-lg font-bold text-foreground md:mb-3 md:text-xl">
                  Ici, on sait a qui on parle
                </h3>
                <p className="text-sm leading-relaxed text-foreground/60 md:text-base">
                  Chaque membre passe par une verification (selfie + piece
                  d&apos;identite) avant de rejoindre la communaute. Pas de faux
                  profils, pas de mauvaises surprises. Juste des vraies femmes,
                  des vraies conversations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ───── SOCIAL PROOF ───── */}
        <section className="bg-cream px-4 py-12 md:px-6 md:py-28">
          <div className="mx-auto max-w-6xl text-center">
            <h2 className="mb-3 text-2xl font-bold text-foreground md:mb-4 md:text-4xl">
              Elles en parlent mieux que nous
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-sm text-foreground/60 md:mb-12 md:text-lg">
              Des femmes comme toi qui ont ose franchir le pas.
            </p>
            <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0">
              {[
                {
                  name: "Amina K.",
                  city: "Paris",
                  text: "Je me suis inscrite un dimanche soir, un peu par curiosite. Le lundi matin j’avais deja recu trois messages adorables. Ca faisait longtemps que je ne m’etais pas sentie aussi accueillie quelque part.",
                },
                {
                  name: "Sophie L.",
                  city: "Lyon",
                  text: "Grace au radar j’ai trouve un groupe de yoga a 10 minutes de chez moi. Aujourd’hui ces filles sont devenues mes amies. On se voit chaque semaine et on s’envoie des vocaux tous les jours.",
                },
                {
                  name: "Fatou D.",
                  city: "Bordeaux",
                  text: "Ce qui m’a convaincue c’est la verification. Quand tu sais que chaque profil est reel, tu te livres plus facilement. J’ai enfin un espace ou je peux etre vraiment moi.",
                },
              ].map((testimonial) => (
                <div
                  key={testimonial.name}
                  className="w-[85vw] shrink-0 snap-center rounded-3xl bg-white p-6 shadow-sm md:w-auto md:p-8"
                >
                  <div className="mb-3 flex gap-1 md:mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg
                        key={i}
                        className="h-4 w-4 text-accent md:h-5 md:w-5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="mb-3 text-left text-sm leading-relaxed text-foreground/70 md:mb-4 md:text-base">
                    &laquo;&nbsp;{testimonial.text}&nbsp;&raquo;
                  </p>
                  <div className="text-left">
                    <p className="text-sm font-bold text-primary md:text-base">{testimonial.name}</p>
                    <p className="text-xs text-foreground/40 md:text-sm">{testimonial.city}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ───── INSCRIPTION BETA ───── */}
        <section
          id="beta"
          className="relative overflow-hidden bg-cream-dark/40 px-4 py-12 md:px-6 md:py-28"
        >
          <div className="absolute -right-16 top-10 h-48 w-48 rounded-full bg-primary/10 blur-3xl md:h-64 md:w-64" />
          <div className="absolute -left-16 bottom-10 h-36 w-36 rounded-full bg-secondary/15 blur-3xl md:h-48 md:w-48" />

          <div className="relative mx-auto max-w-6xl">
            <div className="mb-8 text-center md:mb-12">
              <span className="mb-2 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary md:mb-3 md:px-4 md:py-1.5 md:text-sm">
                On t&apos;a garde une place
              </span>
              <h2 className="mb-3 text-2xl font-bold text-foreground md:mb-4 md:text-4xl">
                Sois parmi les premieres
              </h2>
              <p className="mx-auto max-w-xl text-sm text-foreground/60 md:text-lg">
                Fimbi est en cours de creation et on veut construire cette
                communaute avec toi, des le depart. Laisse-nous ton prenom et
                ton email, on te previent des que c&apos;est pret.
              </p>
            </div>
            <BetaSignupForm />
          </div>
        </section>
      </main>

      <footer className="border-t border-primary/10 bg-cream px-4 py-8 md:px-6 md:py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 text-center md:gap-4">
          <div className="flex items-center gap-2">
            <Image
              src="/assets/images/Logo%20fimbi.png"
              alt="Fimbi logo"
              width={28}
              height={28}
              className="rounded-lg"
            />
            <span className="font-heading text-lg font-bold text-primary">
              Fimbi
            </span>
          </div>
          <p className="text-xs text-foreground/50 md:text-sm">
            &copy; 2025 Fimbi. Tous droits reserves. Fait avec le coeur, pour
            nous toutes.
          </p>
        </div>
      </footer>

      <FloatingFaq />
    </>
  );
}
