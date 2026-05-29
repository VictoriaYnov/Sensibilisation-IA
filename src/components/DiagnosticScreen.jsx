import { useState } from 'react'

const questions = [
  {
    id: 'frequence',
    texte: "À quelle fréquence utilisez-vous un outil IA (ChatGPT, Copilot…) au travail ?",
    options: [
      { value: 'jamais', label: 'Jamais' },
      { value: 'occasionnel', label: 'Occasionnellement' },
      { value: 'regulier', label: 'Régulièrement' },
      { value: 'quotidien', label: 'Tous les jours' },
    ],
  },
  {
    id: 'donnees',
    texte: "Vous est-il arrivé de copier des données professionnelles (emails, contrats, RH…) dans un outil IA grand public ?",
    options: [
      { value: 'non', label: 'Non, jamais' },
      { value: 'sans_penser', label: 'Oui, sans y penser' },
      { value: 'en_sachant', label: 'Oui, en sachant que c\'était risqué' },
      { value: 'pas_sure', label: 'Je ne sais pas si c\'est risqué' },
    ],
  },
  {
    id: 'charte',
    texte: "Votre organisation dispose-t-elle d'une charte ou d'une politique sur l'usage de l'IA ?",
    options: [
      { value: 'oui', label: 'Oui, je la connais' },
      { value: 'oui_pas_lu', label: 'Oui, mais je ne l\'ai pas lue' },
      { value: 'non', label: 'Non, pas à ma connaissance' },
      { value: 'nsp', label: 'Je ne sais pas' },
    ],
  },
]

export default function DiagnosticScreen({ onComplete }) {
  const [step, setStep] = useState(0)
  const [reponses, setReponses] = useState({})
  const [selected, setSelected] = useState(null)

  const question = questions[step]
  const isLast = step === questions.length - 1

  function handleSelect(value) {
    setSelected(value)
  }

  function handleNext() {
    if (!selected) return
    const newReponses = { ...reponses, [question.id]: selected }
    setReponses(newReponses)
    setSelected(null)
    if (isLast) {
      onComplete(newReponses)
    } else {
      setStep((s) => s + 1)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex flex-col items-center justify-center p-6 text-white">
      {/* Progress dots */}
      <div className="flex gap-2 mb-10">
        {questions.map((_, i) => (
          <div
            key={i}
            className={`h-2 rounded-full transition-all duration-300 ${
              i < step ? 'w-6 bg-indigo-400' : i === step ? 'w-6 bg-white' : 'w-2 bg-white/20'
            }`}
          />
        ))}
      </div>

      {/* Badge */}
      <p className="text-indigo-400 text-xs font-mono uppercase tracking-widest mb-6">
        Diagnostic · Question {step + 1}/{questions.length}
      </p>

      {/* Question */}
      <h2 className="text-xl md:text-2xl font-bold text-center max-w-xl mb-8 leading-snug">
        {question.texte}
      </h2>

      {/* Options */}
      <div className="flex flex-col gap-3 w-full max-w-md">
        {question.options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => handleSelect(opt.value)}
            className={`
              w-full px-5 py-3.5 rounded-xl text-left font-medium text-sm transition-all duration-150
              border
              ${selected === opt.value
                ? 'bg-indigo-500 border-indigo-400 text-white'
                : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:border-white/20'
              }
            `}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Bouton suivant */}
      <button
        onClick={handleNext}
        disabled={!selected}
        className={`
          mt-8 px-8 py-3 rounded-xl font-bold transition-all duration-150
          ${selected
            ? 'bg-indigo-500 hover:bg-indigo-400 active:scale-95 text-white shadow-lg shadow-indigo-500/30'
            : 'bg-white/5 text-white/30 cursor-not-allowed'
          }
        `}
      >
        {isLast ? 'Démarrer les simulations →' : 'Suivant →'}
      </button>
    </div>
  )
}
