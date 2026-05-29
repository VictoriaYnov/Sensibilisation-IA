const reglesOr = [
  {
    numero: '01',
    titre: 'Automatise le chronophage, garde la main sur le stratégique.',
    detail: "L'IA est un accélérateur sur les tâches répétitives à faible enjeu — pas un décideur sur les sujets qui engagent l'humain.",
  },
  {
    numero: '02',
    titre: 'Ne jamais coller de données sensibles dans un outil grand public.',
    detail: "Contrats, données RH, informations clients — utilisez uniquement les solutions validées par votre DSI.",
  },
  {
    numero: '03',
    titre: "L'IA assiste, elle ne décide pas.",
    detail: "Recrutement, licenciement, signature, virement urgent : la responsabilité reste toujours humaine. Vérifiez, appelez, confirmez.",
  },
]

const profils = [
  {
    score: [4],
    nom: 'Contrôleur LHC',
    couleur: 'text-emerald-600',
    badge: 'bg-emerald-100 text-emerald-700',
    emoji: '🏆',
    description:
      "Vous maîtrisez parfaitement l'arbitrage humain/IA. Vous savez déléguer sans abdiquer et protéger sans bloquer. Partagez ces réflexes autour de vous.",
  },
  {
    score: [3],
    nom: 'Collaborateur averti',
    couleur: 'text-blue-600',
    badge: 'bg-blue-100 text-blue-700',
    emoji: '👍',
    description:
      "Bons réflexes globaux, quelques angles morts à affiner. Relisez les feedbacks des scénarios manqués — les risques sont souvent dans les détails.",
  },
  {
    score: [2],
    nom: 'Délégateur imprudent',
    couleur: 'text-amber-600',
    badge: 'bg-amber-100 text-amber-700',
    emoji: '⚠️',
    description:
      "Vous avez tendance à sur-déléguer à l'IA ou à sous-estimer certains risques. Les 3 règles d'or ci-dessous sont faites pour vous.",
  },
  {
    score: [0, 1],
    nom: 'Assisté en danger',
    couleur: 'text-red-600',
    badge: 'bg-red-100 text-red-700',
    emoji: '🚨',
    description:
      "Votre usage de l'IA expose votre organisation à des risques réels : fuites de données, décisions biaisées, fraudes. Prenez le temps de relire chaque feedback.",
  },
]

function getProfil(score) {
  return profils.find((p) => p.score.includes(score)) ?? profils[profils.length - 1]
}

export default function ScoreScreen({ score, total, onRestart }) {
  const profil = getProfil(score)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white flex flex-col items-center py-12 px-6">
      {/* Score */}
      <div className="flex flex-col items-center mb-8">
        <span className="text-7xl mb-3">{profil.emoji}</span>
        <div className="flex items-end gap-1">
          <span className="text-6xl font-black">{score}</span>
          <span className="text-3xl text-white/40 mb-1">/{total}</span>
        </div>
      </div>

      {/* Profil */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 max-w-md w-full mb-8 text-center">
        <p className="text-indigo-400 text-xs font-mono uppercase tracking-widest mb-2">
          Votre profil de contrôle
        </p>
        <span className={`inline-block text-2xl font-black mb-3 ${profil.couleur.replace('text-', 'text-')}`}
          style={{ color: profil.couleur.includes('emerald') ? '#10b981' : profil.couleur.includes('blue') ? '#3b82f6' : profil.couleur.includes('amber') ? '#f59e0b' : '#ef4444' }}
        >
          {profil.nom}
        </span>
        <p className="text-gray-300 text-sm leading-relaxed">{profil.description}</p>
      </div>

      {/* 3 règles d'or */}
      <div className="max-w-md w-full mb-8">
        <p className="text-indigo-400 text-xs font-mono uppercase tracking-widest mb-4 text-center">
          3 règles d'or LHC
        </p>
        <div className="flex flex-col gap-3">
          {reglesOr.map((r) => (
            <div key={r.numero} className="bg-white/5 border border-white/10 rounded-xl p-4 flex gap-4">
              <span className="text-indigo-400 font-black text-lg shrink-0">{r.numero}</span>
              <div>
                <p className="font-semibold text-sm text-white mb-1">{r.titre}</p>
                <p className="text-gray-400 text-xs leading-relaxed">{r.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Slogan */}
      <div className="max-w-md w-full bg-indigo-500/10 border border-indigo-400/20 rounded-xl p-4 text-center mb-8">
        <p className="text-indigo-300 font-semibold text-sm italic">
          "L'IA, une assistance sans devenir des assistés."
        </p>
        <p className="text-indigo-400/60 text-xs mt-1">Limitless Human Control</p>
      </div>

      <button
        onClick={onRestart}
        className="px-8 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 font-semibold transition-all active:scale-95"
      >
        Recommencer
      </button>
    </div>
  )
}
