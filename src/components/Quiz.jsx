import { useState } from 'react'
import { DndContext, DragOverlay, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { situations } from '../situations.js'
import SituationCard from './SituationCard.jsx'
import DropZone from './DropZone.jsx'
import FeedbackModal from './FeedbackModal.jsx'

const categorieColors = {
  possibilite: 'bg-blue-500/20 text-blue-300',
  danger: 'bg-red-500/20 text-red-300',
  limite: 'bg-amber-500/20 text-amber-300',
  cyber: 'bg-purple-500/20 text-purple-300',
}
const categorieLabels = {
  possibilite: 'Possibilité', danger: 'Danger', limite: 'Limite', cyber: 'Cyber',
}

export default function Quiz({ onFinish }) {
  // droppedZones : { [situationId]: 'ia' | 'manuel' }
  const [droppedZones, setDroppedZones] = useState({})
  const [feedback, setFeedback] = useState(null)
  const [activeId, setActiveId] = useState(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  )

  const total = situations.length
  const answeredIds = Object.keys(droppedZones).map(Number)
  const pending = situations.filter((s) => !answeredIds.includes(s.id))
  const currentSituation = pending[0] ?? null
  const activeSituation = situations.find((s) => s.id === activeId)
  const progress = answeredIds.length

  function handleDragStart({ active }) {
    setActiveId(active.id)
  }

  function handleDragEnd({ active, over }) {
    setActiveId(null)
    if (!over) return

    const situation = situations.find((s) => s.id === active.id)
    if (!situation) return

    const chosenZone = over.id
    const isCorrect = situation.bonneReponse === chosenZone
    const newDroppedZones = { ...droppedZones, [situation.id]: chosenZone }

    setDroppedZones(newDroppedZones)
    setFeedback({ isCorrect, situation, newDroppedZones })
  }

  function handleFeedbackClose() {
    const { newDroppedZones } = feedback
    setFeedback(null)

    if (Object.keys(newDroppedZones).length >= total) {
      const finalScore = situations.filter(
        (s) => newDroppedZones[s.id] === s.bonneReponse
      ).length
      onFinish(finalScore)
    }
  }

  return (
    <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex flex-col text-white">
        {/* Header */}
        <header className="py-5 px-6 flex items-center justify-between max-w-2xl mx-auto w-full">
          <h1 className="text-sm font-black text-indigo-300 uppercase tracking-widest">
            Simulations · LHC
          </h1>
          <span className="text-sm text-white/40 font-mono">{progress}/{total}</span>
        </header>

        {/* Progress bar */}
        <div className="px-6 max-w-2xl mx-auto w-full mb-6">
          <div className="w-full bg-white/10 rounded-full h-1.5">
            <div
              className="h-1.5 rounded-full bg-indigo-400 transition-all duration-500"
              style={{ width: `${(progress / total) * 100}%` }}
            />
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center px-6 gap-6">
          {/* Étiquette scénario + carte courante */}
          <div className="w-full max-w-sm flex flex-col items-center gap-3 min-h-32">
            {currentSituation ? (
              <>
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${categorieColors[currentSituation.categorie]}`}>
                    {categorieLabels[currentSituation.categorie]}
                  </span>
                  <span className="text-xs text-white/40 font-mono">{currentSituation.titre}</span>
                </div>
                <SituationCard
                  key={currentSituation.id}
                  situation={currentSituation}
                  isAnswered={false}
                />
              </>
            ) : (
              <p className="text-white/30 text-sm mt-8">Toutes les cartes ont été classées.</p>
            )}
          </div>

          {/* Instruction */}
          <p className="text-white/30 text-xs">↓ Glissez la carte dans la bonne zone ↓</p>

          {/* Drop zones */}
          <div className="w-full max-w-2xl flex gap-4">
            <DropZone
              id="ia"
              label="Déléguer à l'IA"
              emoji="✅"
              colorClass="bg-emerald-900/20 border-emerald-500/30"
            >
              {situations
                .filter((s) => droppedZones[s.id] === 'ia')
                .map((s) => (
                  <div key={s.id} className="bg-white/10 rounded-lg px-3 py-2 text-xs text-white/70">
                    {s.texte}
                  </div>
                ))}
            </DropZone>

            <DropZone
              id="manuel"
              label="Garder en manuel"
              emoji="🧠"
              colorClass="bg-amber-900/20 border-amber-500/30"
            >
              {situations
                .filter((s) => droppedZones[s.id] === 'manuel')
                .map((s) => (
                  <div key={s.id} className="bg-white/10 rounded-lg px-3 py-2 text-xs text-white/70">
                    {s.texte}
                  </div>
                ))}
            </DropZone>
          </div>
        </div>

        {pending.length > 0 && (
          <div className="py-4 text-center text-xs text-white/20">
            {pending.length} situation{pending.length > 1 ? 's' : ''} restante{pending.length > 1 ? 's' : ''}
          </div>
        )}
      </div>

      <DragOverlay>
        {activeSituation ? (
          <div className="px-5 py-4 rounded-2xl shadow-xl bg-indigo-900 border border-indigo-500/40 font-medium text-white text-sm rotate-2 opacity-95 max-w-xs">
            {activeSituation.texte}
          </div>
        ) : null}
      </DragOverlay>

      <FeedbackModal feedback={feedback} onClose={handleFeedbackClose} />
    </DndContext>
  )
}
