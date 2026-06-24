import Image from "next/image";

export default function PhoneMockup() {
  return (
    <div className="relative mx-auto h-[580px] w-full max-w-[280px] overflow-hidden rounded-[36px] border-[7px] border-slate-800 bg-white shadow-2xl md:h-[660px] md:max-w-[320px] md:rounded-[40px] md:border-[8px] lg:h-[740px] lg:max-w-[360px]">
      <div className="flex items-center justify-between bg-white px-5 pb-1.5 pt-2.5 text-[10px] font-semibold text-slate-700 md:px-6 md:pb-2 md:pt-3 md:text-xs">
        <span>14:59</span>
        <div className="flex items-center space-x-2">
          <span className="text-[9px] md:text-[10px]">🔑</span>
          <span className="text-[9px] md:text-[10px]">📶</span>
          <span className="text-[9px] md:text-[10px]">🔋 78%</span>
        </div>
      </div>

      <div className="flex items-center justify-between border-b border-slate-100 bg-white px-3 py-1.5 md:px-4 md:py-2">
        <div className="flex items-center space-x-2">
          <Image
            src="/assets/images/Logo%20fimbi.png"
            alt="fimbi"
            width={20}
            height={20}
            className="h-5 w-auto object-contain md:h-6"
          />
          <span className="text-lg font-bold text-primary md:text-xl">Fimbi</span>
        </div>
        <span className="p-1 text-base font-bold text-slate-800 md:text-lg">🔍</span>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto bg-white p-3 md:space-y-6 md:p-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div className="space-y-2 md:space-y-3">
          <div className="flex items-center space-x-2 md:space-x-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white md:h-10 md:w-10 md:text-sm">
              CD
            </div>
            <div className="flex items-center space-x-1">
              <span className="text-xs font-bold text-slate-900 md:text-sm">
                Claire D.
              </span>
              <span className="text-[10px] text-primary md:text-xs">✔️</span>
              <span className="text-[10px] text-slate-400 md:text-xs">
                @claired · 42min
              </span>
            </div>
          </div>
          <p className="pl-1 text-xs leading-relaxed text-slate-800 md:text-sm">
            Petit rappel bienveillant : vous n&apos;avez pas besoin de tout
            faire parfaitement. Prenez soin de vous aujourd&apos;hui, meme si
            c&apos;est juste 5 minutes de calme avec un the.
          </p>
          <div className="flex items-center justify-between px-1 text-[10px] text-slate-400 md:px-2 md:text-xs">
            <span className="flex items-center space-x-1">
              💬 <span>2</span>
            </span>
            <span className="flex items-center space-x-1">
              🔄 <span>5</span>
            </span>
            <span className="flex items-center space-x-1 text-secondary">
              ❤️ <span className="text-slate-400">24</span>
            </span>
            <span>🔗</span>
          </div>
        </div>

        <hr className="border-slate-100" />

        <div className="space-y-2 md:space-y-3">
          <div className="flex items-center space-x-2 md:space-x-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-bold text-white md:h-10 md:w-10 md:text-sm">
              NR
            </div>
            <div className="flex items-center space-x-1">
              <span className="text-xs font-bold text-slate-900 md:text-sm">
                Nadia R.
              </span>
              <span className="text-[10px] text-primary md:text-xs">✔️</span>
              <span className="text-[10px] text-slate-400 md:text-xs">@nadiar · 1h</span>
            </div>
          </div>
          <p className="pl-1 text-xs leading-relaxed text-slate-800 md:text-sm">
            Seance yoga au lever du soleil ce matin au Trocadero. Cette lumiere
            doree sur Paris... le bonheur a l&apos;etat pur.
          </p>

          <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-xl border border-purple-200 bg-purple-100 md:h-44 md:rounded-2xl lg:h-52">
            <span className="text-3xl opacity-30 md:text-4xl">🧘‍♀️</span>
            <div className="absolute bottom-2 left-2 flex items-center space-x-1 rounded-lg bg-black/30 px-2 py-0.5 text-[10px] text-white backdrop-blur-sm md:bottom-3 md:left-3 md:px-2 md:py-1 md:text-xs">
              <span>📷</span>
              <span>Seance yoga</span>
            </div>
          </div>

          <div className="flex items-center justify-between px-1 text-[10px] text-slate-400 md:px-2 md:text-xs">
            <span className="flex items-center space-x-1">
              💬 <span>1</span>
            </span>
            <span className="flex items-center space-x-1">
              🔄 <span>8</span>
            </span>
            <span className="flex items-center space-x-1 text-secondary">
              ❤️ <span className="text-slate-400">53</span>
            </span>
            <span>🔗</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-[72px] right-3 md:bottom-20 md:right-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-white shadow-lg md:h-12 md:w-12 md:text-xl">
          ✏️
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-slate-100 bg-white px-3 py-1.5 text-[9px] font-medium text-slate-400 md:px-4 md:py-2 md:text-[10px]">
        <div className="flex flex-col items-center space-y-0.5 rounded-full bg-cream px-2.5 py-1 text-primary md:px-3">
          <span className="text-sm md:text-lg">🏠</span>
          <span className="font-bold">Accueil</span>
        </div>
        <div className="flex flex-col items-center space-y-0.5">
          <span className="text-sm md:text-lg">💬</span>
          <span>Forums</span>
        </div>
        <div className="flex flex-col items-center space-y-0.5">
          <span className="text-sm md:text-lg">🧭</span>
          <span>Radar</span>
        </div>
        <div className="flex flex-col items-center space-y-0.5">
          <span className="text-sm md:text-lg">👤</span>
          <span>Profil</span>
        </div>
      </div>

      <div className="flex items-center justify-around border-t border-slate-50 bg-white py-1.5 md:py-2">
        <div className="h-2.5 w-2.5 rotate-45 rounded-sm border-2 border-slate-400 md:h-3 md:w-3" />
        <div className="h-3 w-3 rounded-full border-2 border-slate-400 md:h-4 md:w-4" />
        <div className="h-2.5 w-2.5 rounded-sm bg-slate-400 md:h-3 md:w-3" />
      </div>
    </div>
  );
}
