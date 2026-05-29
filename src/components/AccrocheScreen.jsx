export default function AccrocheScreen({ onStart }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex flex-col items-center justify-center p-6 text-white">
      {/* Badge */}
      <div className="mb-8 px-4 py-1.5 rounded-full border border-indigo-400/40 bg-indigo-500/10 text-indigo-300 text-xs font-mono tracking-widest uppercase">
        Kit de sensibilisation · LHC
      </div>

      {/* Titre */}
      <h1 className="text-4xl md:text-5xl font-black text-center leading-tight mb-4">
        L'IA, une assistance
        <br />
        <span className="text-indigo-400">sans devenir des assistés.</span>
      </h1>

      {/* Principe LHC */}
      <div className="mt-6 max-w-lg bg-white/5 border border-white/10 rounded-2xl p-5 text-center">
        <p className="text-sm text-indigo-300 font-semibold uppercase tracking-wider mb-2">
          Principe LHC · Limitless Human Control
        </p>
        <p className="text-gray-300 text-sm leading-relaxed">
          Automatiser les tâches chronophages à faible valeur, garder l'humain
          maître des décisions à fort enjeu, sans jamais exposer l'information
          sensible.
        </p>
      </div>

      {/* Contexte */}
      <div className="mt-6 max-w-lg text-center">
        <p className="text-gray-400 text-sm leading-relaxed">
          Vous êtes salarié·e dans une organisation qui vient d'adopter des
          outils IA. En <strong className="text-white">10 minutes</strong>, vous
          allez traverser 4 situations réelles et apprendre à arbitrer.
        </p>
      </div>

      {/* Bouton */}
      <button
        onClick={onStart}
        className="mt-10 px-8 py-4 rounded-2xl bg-indigo-500 hover:bg-indigo-400 active:scale-95 transition-all font-bold text-lg shadow-lg shadow-indigo-500/30"
      >
        Commencer →
      </button>

      {/* Durée */}
      <p className="mt-4 text-xs text-gray-500">~10 minutes · Usage individuel</p>
    </div>
  )
}
