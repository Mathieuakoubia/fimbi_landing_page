import Image from "next/image";

export default function PhoneMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[320px] h-[660px] bg-white rounded-[40px] shadow-2xl border-[8px] border-slate-800 overflow-hidden font-body flex flex-col justify-between lg:max-w-[360px] lg:h-[740px]">
      <div className="px-6 pt-3 pb-2 flex justify-between items-center text-xs font-semibold text-slate-700 bg-white">
        <span>14:59</span>
        <div className="flex items-center space-x-2">
          <span className="text-[10px]">🔑</span>
          <span className="text-[10px]">📶</span>
          <span className="text-[10px]">🔋 78%</span>
        </div>
      </div>

      <div className="px-4 py-2 flex justify-between items-center bg-white border-b border-slate-100">
        <div className="flex items-center space-x-2">
          <Image
            src="/assets/images/Logo%20fimbi.png"
            alt="fimbi"
            width={24}
            height={24}
            className="h-6 w-auto object-contain"
          />
          <span className="text-xl font-bold text-primary">Fimbi</span>
        </div>
        <span className="text-slate-800 p-1 text-lg font-bold">🔍</span>
      </div>

      <div className="flex-1 overflow-y-auto bg-white p-4 space-y-6 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm shrink-0">
              CD
            </div>
            <div>
              <div className="flex items-center space-x-1">
                <span className="font-bold text-slate-900 text-sm">
                  Claire D.
                </span>
                <span className="text-primary text-xs">✔️</span>
                <span className="text-slate-400 text-xs">
                  @claired · 42min
                </span>
              </div>
            </div>
          </div>
          <p className="text-slate-800 text-sm leading-relaxed pl-1">
            Petit rappel bienveillant : vous n&apos;avez pas besoin de tout
            faire parfaitement. Prenez soin de vous aujourd&apos;hui, meme si
            c&apos;est juste 5 minutes de calme avec un the.
          </p>
          <div className="flex items-center justify-between text-slate-400 text-xs pt-1 px-2">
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

        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-secondary text-white flex items-center justify-center font-bold text-sm shrink-0">
              NR
            </div>
            <div>
              <div className="flex items-center space-x-1">
                <span className="font-bold text-slate-900 text-sm">
                  Nadia R.
                </span>
                <span className="text-primary text-xs">✔️</span>
                <span className="text-slate-400 text-xs">@nadiar · 1h</span>
              </div>
            </div>
          </div>
          <p className="text-slate-800 text-sm leading-relaxed pl-1">
            Seance yoga au lever du soleil ce matin au Trocadero. Cette lumiere
            doree sur Paris... le bonheur a l&apos;etat pur.
          </p>

          <div className="relative w-full h-44 bg-purple-100 rounded-2xl overflow-hidden flex items-center justify-center border border-purple-200 lg:h-52">
            <span className="text-4xl opacity-30">🧘‍♀️</span>
            <div className="absolute bottom-3 left-3 bg-black/30 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-lg flex items-center space-x-1">
              <span>📷</span>
              <span>Seance yoga</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-slate-400 text-xs pt-1 px-2">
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

      <div className="absolute bottom-20 right-4">
        <div className="w-12 h-12 bg-primary rounded-full shadow-lg flex items-center justify-center text-white text-xl font-bold">
          ✏️
        </div>
      </div>

      <div className="bg-white border-t border-slate-100 py-2 px-4 flex justify-between items-center text-[10px] font-medium text-slate-400">
        <div className="flex flex-col items-center space-y-1 text-primary bg-cream px-3 py-1 rounded-full">
          <span className="text-lg">🏠</span>
          <span className="font-bold">Accueil</span>
        </div>
        <div className="flex flex-col items-center space-y-1">
          <span className="text-lg">💬</span>
          <span>Forums</span>
        </div>
        <div className="flex flex-col items-center space-y-1">
          <span className="text-lg">🧭</span>
          <span>Radar</span>
        </div>
        <div className="flex flex-col items-center space-y-1">
          <span className="text-lg">👤</span>
          <span>Profil</span>
        </div>
      </div>

      <div className="bg-white py-2 flex justify-around items-center border-t border-slate-50">
        <div className="w-3 h-3 border-2 border-slate-400 rounded-sm rotate-45" />
        <div className="w-4 h-4 border-2 border-slate-400 rounded-full" />
        <div className="w-3 h-3 bg-slate-400 rounded-sm" />
      </div>
    </div>
  );
}
