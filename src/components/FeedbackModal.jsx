const config = {
  vert: {
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    title: 'text-emerald-700',
    btn: 'bg-emerald-600 hover:bg-emerald-700',
    emoji: '✅',
    label: 'Bonne réponse !',
  },
  orange: {
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    title: 'text-amber-700',
    btn: 'bg-amber-500 hover:bg-amber-600',
    emoji: '⚠️',
    label: 'Pas tout à fait…',
  },
  rouge: {
    bg: 'bg-red-50',
    border: 'border-red-200',
    title: 'text-red-700',
    btn: 'bg-red-600 hover:bg-red-700',
    emoji: '❌',
    label: 'Mauvaise réponse',
  },
}

const categorieLabel = {
  possibilite: { tag: 'Possibilité', color: 'bg-blue-100 text-blue-700' },
  danger: { tag: 'Danger', color: 'bg-red-100 text-red-700' },
  limite: { tag: 'Limite', color: 'bg-amber-100 text-amber-700' },
  cyber: { tag: 'Cyber', color: 'bg-purple-100 text-purple-700' },
}

export default function FeedbackModal({ feedback, onClose }) {
  if (!feedback) return null

  const { isCorrect, situation } = feedback
  const feedbackData = isCorrect ? situation.feedbackCorrect : situation.feedbackIncorrect
  const c = config[feedbackData.couleur]
  const cat = categorieLabel[situation.categorie]

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div
        className={`${c.bg} ${c.border} border rounded-2xl shadow-2xl max-w-md w-full p-6 flex flex-col gap-4`}
      >
        {/* Catégorie */}
        <div className="flex items-center gap-2">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${cat.color}`}>
            {cat.tag}
          </span>
          <span className="text-xs text-gray-400 font-medium">{situation.titre}</span>
        </div>

        {/* Résultat */}
        <div className="flex items-center gap-3">
          <span className="text-3xl">{c.emoji}</span>
          <span className={`text-xl font-black ${c.title}`}>{c.label}</span>
        </div>

        {/* Explication */}
        <p className="text-gray-700 text-sm leading-relaxed">{feedbackData.texte}</p>

        <button
          onClick={onClose}
          className={`mt-1 px-6 py-2.5 rounded-xl ${c.btn} text-white font-semibold active:scale-95 transition-all`}
        >
          Continuer →
        </button>
      </div>
    </div>
  )
}
