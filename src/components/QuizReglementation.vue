<script setup>
import { ref, computed } from 'vue'

defineProps({
  title: { type: String, default: "Quiz sur la Réglementation" }
})

const questions = [
  {
    question: "Combien de structures hiérarchisées gèrent le sport en France ?",
    options: ["2", "3", "4", "5"],
    correct: 2,
  },
  {
    question: "Quel lien existe entre les trois premières structures sportives françaises ?",
    options: ["Une indépendance totale", "Un lien de subordination", "Un lien de partenariat", "Aucun lien"],
    correct: 1,
  },
  {
    question: "Quelles collectivités ont une réelle indépendance dans le sport ?",
    options: ["L'État", "Les collectivités locales", "Les fédérations", "Les clubs"],
    correct: 1,
  },
  {
    question: "Sur quel modèle fonctionnent les fédérations et les clubs ?",
    options: ["Commercial", "Associatif", "Public", "Coopératif"],
    correct: 1,
  },
  {
    question: "Le CNKDR est un comité rattaché à quelle fédération ?",
    options: ["FFK", "FKR", "FFJDA", "FIK"],
    correct: 2,
  },
  {
    question: "Combien de clubs de kendo le CNKDR compte-t-il (2024/2025) ?",
    options: ["247", "327", "427", "527"],
    correct: 2,
  },
  {
    question: "Combien de licenciés le CNKDR compte-t-il (2024/2025) ?",
    options: ["5 590", "7 590", "8 590", "10 590"],
    correct: 2,
  },
  {
    question: "Quel pourcentage du budget fédéral est assuré par les recettes des licences ?",
    options: ["50 %", "60 %", "70 %", "80 %"],
    correct: 2,
  },
  {
    question: "Quelle assurance est incluse dans la licence de base ?",
    options: ["L'assurance maladie", "La responsabilité civile", "L'assurance vie", "L'assurance habitation"],
    correct: 1,
  },
  {
    question: "Que signifie l'acronyme IAC ?",
    options: [
      "Indemnité d'Accident Corporel",
      "Individuelle Accident Corporelle",
      "Indemnisation d'Accident Corporel",
      "Intervention d'Assistance Corporelle",
    ],
    correct: 1,
  },
  {
    question: "Quel est le montant de l'IAC optionnelle ?",
    options: ["1,20 €", "2,20 €", "3,20 €", "5,00 €"],
    correct: 1,
  },
  {
    question: "La détention de la licence ne garantit pas l'accès à :",
    options: ["Aux passages de grades", "Aux compétitions", "Aux réductions commerciales", "Aux activités fédérales"],
    correct: 2,
  },
  {
    question: "Quel est le carnet de bord du pratiquant ?",
    options: ["Le livret sportif", "Le passeport sportif", "Le carnet d'entraînement", "Le registre fédéral"],
    correct: 1,
  },
  {
    question: "Depuis quand le passeport sportif n'est-il plus obligatoire ?",
    options: ["2020/2021", "2021/2022", "2022/2023", "2023/2024"],
    correct: 3,
  },
  {
    question: "La responsabilité civile correspond à :",
    options: [
      "Répondre devant la justice",
      "Indemniser pour un préjudice commis",
      "Assurer la sécurité des pratiquants",
      "Former les enseignants",
    ],
    correct: 1,
  },
  {
    question: "La responsabilité pénale correspond à :",
    options: ["Indemniser une victime", "Répondre devant la justice", "Payer une amende", "Assurer la sécurité du dojo"],
    correct: 1,
  },
  {
    question: "Un enseignant qui utilise des techniques de Kuatsu peut être accusé de :",
    options: ["Négligence", "Exercice illégal de la médecine", "Violence", "Non-assistance à personne en danger"],
    correct: 1,
  },
  {
    question: "En cas d'accident sérieux, la première chose à faire est :",
    options: [
      "Masser la blessure",
      "Figer la situation et appeler les urgences",
      "Continuer l'entraînement",
      "Prévenir le président du club",
    ],
    correct: 1,
  },
  {
    question: "L'hydratation pendant l'effort permet principalement de :",
    options: [
      "Prendre du poids",
      "Réguler la température corporelle",
      "Augmenter la force musculaire",
      "Améliorer la souplesse",
    ],
    correct: 1,
  },
  {
    question: "Quel effet ont les étirements pendant la préparation (avant l'effort) ?",
    options: [
      "Ils améliorent les performances",
      "Ils diminuent la force produite par le muscle",
      "Ils n'ont aucun effet",
      "Ils augmentent la vitesse de contraction",
    ],
    correct: 1,
  },
  {
    question: "Quel site utiliser pour créer une association loi 1901 ?",
    options: ["www.service-public.fr", "www.gouv.fr", "www.asso.fr", "www.journal-officiel.gouv.fr"],
    correct: 1,
  },
  {
    question: "Combien de membres du bureau faut-il prévoir pour créer une association ?",
    options: ["2", "3", "4", "5"],
    correct: 1,
  },
  {
    question: "La FFJDA n'accepte pas que l'enseignant principal :",
    options: ["Soit mineur", "Soit membre du bureau", "Enseigne sans diplôme", "Soit étranger"],
    correct: 1,
  },
  {
    question: "Que doit demander l'association pour ouvrir un compte bancaire ?",
    options: ["Un agrément", "Un SIRET", "Une licence", "Un numéro de compte"],
    correct: 1,
  },
  {
    question: "Combien de comités régionaux (CRKDR) existent en 2024/2025 ?",
    options: ["10", "13", "15", "18"],
    correct: 1,
  },
]

const total = questions.length

const phase = ref('start')
const index = ref(0)
const answers = ref(new Array(total).fill(null))
const correctCount = ref(0)

const done = computed(() => answers.value.filter(a => a !== null).length)
const progressPct = computed(() => (done.value / total) * 100)

function start() {
  phase.value = 'question'
  index.value = 0
}

function select(idx) {
  answers.value[index.value] = idx
  if (idx === questions[index.value].correct) correctCount.value++
}

function next() {
  if (index.value + 1 < total) {
    index.value++
  } else {
    phase.value = 'done'
  }
}

function retry() {
  phase.value = 'start'
  index.value = 0
  answers.value = new Array(total).fill(null)
  correctCount.value = 0
}

const reviewVisible = ref(false)

function toggleReview() {
  reviewVisible.value = !reviewVisible.value
}

const q = computed(() => questions[index.value])
const selected = computed(() => answers.value[index.value])
const answered = computed(() => selected.value !== null)

function resultMessage() {
  const pct = Math.round((correctCount.value / total) * 100)
  if (pct === 100) return "Parfait ! Vous êtes incollable sur la réglementation !"
  if (pct >= 80) return "Excellent ! Vous maîtrisez très bien la réglementation."
  if (pct >= 60) return "Bien ! Vous avez de bonnes connaissances, continuez à apprendre."
  if (pct >= 40) return "Pas mal, mais il y a encore du chemin à parcourir."
  return "La réglementation mérite une révision approfondie !"
}
</script>

<template>
  <div class="quiz-block glass">
    <div class="quiz-header">
      <h2 class="quiz-title">{{ title }}</h2>
      <p class="quiz-subtitle">Testez vos connaissances — {{ total }} questions à choix multiples</p>
    </div>

    <div class="quiz-progress">
      <div class="quiz-progress-track">
        <div class="quiz-progress-bar" :style="{ width: progressPct + '%' }"></div>
      </div>
      <span class="quiz-counter">{{ done }} / {{ total }}</span>
    </div>

    <div class="quiz-body">
      <div v-if="phase === 'start'" class="quiz-start">
        <p class="quiz-start-text">Prêt à relever le défi ?</p>
        <button class="quiz-btn quiz-btn-primary" @click="start">Commencer le quiz</button>
      </div>

      <div v-if="phase === 'question'" class="quiz-question-screen">
        <div class="quiz-q-number">Question {{ index + 1 }} / {{ total }}</div>
        <p class="quiz-q-text">{{ q.question }}</p>

        <div class="quiz-options">
          <button
            v-for="(opt, i) in q.options"
            :key="i"
            class="quiz-option"
            :class="{
              'quiz-option--correct': answered && i === q.correct,
              'quiz-option--wrong': answered && i === selected && i !== q.correct,
              'quiz-option--reveal': answered && i === q.correct && selected !== q.correct,
            }"
            :disabled="answered"
            @click="select(i)"
          >
            {{ opt }}
          </button>
        </div>

        <div v-if="answered" class="quiz-feedback">
          <p
            class="quiz-feedback-text"
            :class="selected === q.correct ? 'quiz-feedback-text--correct' : 'quiz-feedback-text--wrong'"
          >
            <template v-if="selected === q.correct">Bonne réponse !</template>
            <template v-else>Mauvaise réponse. La bonne réponse était : « {{ q.options[q.correct] }} »</template>
          </p>
          <button class="quiz-btn quiz-btn-primary" @click="next">
            {{ index + 1 < total ? 'Question suivante' : 'Voir le résultat' }}
          </button>
        </div>
      </div>

      <div v-if="phase === 'done'" class="quiz-result">
        <div class="quiz-result-label">Votre score</div>
        <div class="quiz-result-score">{{ correctCount }} / {{ total }}</div>
        <p class="quiz-result-msg">{{ resultMessage() }}</p>
        <div class="quiz-result-actions">
          <button class="quiz-btn quiz-btn-primary" @click="retry">Rejouer</button>
          <button class="quiz-btn quiz-btn-ghost" @click="toggleReview">Voir le détail</button>
        </div>

        <div v-if="reviewVisible" class="quiz-review">
          <div class="quiz-review-title">Récapitulatif des questions</div>
          <div v-for="(qItem, i) in questions" :key="i" class="quiz-review-item">
            <span class="quiz-review-icon">{{ answers[i] === qItem.correct ? '✓' : '✗' }}</span>
            <div>
              <div class="quiz-review-q">{{ qItem.question }}</div>
              <div class="quiz-review-ans">
                <template v-if="answers[i] === qItem.correct">Bonne réponse</template>
                <template v-else>
                  Vous avez répondu : « {{ answers[i] !== null ? qItem.options[answers[i]] : '(pas de réponse)' }} » — La bonne réponse était : « {{ qItem.options[qItem.correct] }} »
                </template>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.quiz-block {
  margin-top: 2.5rem;
  padding: 1.75rem 2rem;
  border-radius: 1rem;
}

.quiz-header {
  margin-bottom: 1.25rem;
}

.quiz-title {
  font-size: 1.15rem;
  font-weight: 800;
  color: var(--clr-p);
  margin: 0 0 0.25rem;
  letter-spacing: 0.02em;
}

.quiz-subtitle {
  font-size: 0.82rem;
  color: var(--ink-faint);
  margin: 0;
}

.quiz-progress {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.quiz-progress-track {
  flex: 1;
  height: 6px;
  background: rgba(172, 152, 120, 0.18);
  border-radius: 3px;
  overflow: hidden;
}

.quiz-progress-bar {
  height: 100%;
  background: var(--clr-p);
  border-radius: 3px;
  transition: width 0.35s ease;
}

.quiz-counter {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--ink-faint);
  white-space: nowrap;
  min-width: 3.2rem;
  text-align: right;
}

.quiz-body {
  min-height: 180px;
}

.quiz-start {
  text-align: center;
  padding: 2rem 0;
}

.quiz-start-text {
  font-size: 0.95rem;
  color: var(--ink-mid);
  margin: 0 0 1.25rem;
}

.quiz-question-screen {
  animation: quizFadeIn 0.3s ease;
}

.quiz-q-number {
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--ink-faint);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 0.5rem;
}

.quiz-q-text {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--ink);
  line-height: 1.5;
  margin: 0 0 1.1rem;
}

.quiz-options {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.quiz-option {
  display: block;
  width: 100%;
  text-align: left;
  padding: 0.65rem 1rem;
  font-size: 0.88rem;
  font-family: inherit;
  color: var(--ink-mid);
  background: rgba(172, 152, 120, 0.08);
  border: 1.5px solid rgba(172, 152, 120, 0.2);
  border-radius: 0.55rem;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s, transform 0.12s;
  line-height: 1.4;
}

.quiz-option:hover:not(:disabled) {
  background: rgba(124, 51, 40, 0.06);
  border-color: rgba(124, 51, 40, 0.3);
}

.quiz-option:active:not(:disabled) {
  transform: scale(0.99);
}

.quiz-option:disabled {
  cursor: default;
  opacity: 0.85;
}

.quiz-option--correct {
  background: var(--green-bg) !important;
  border-color: var(--green-border) !important;
  color: var(--green) !important;
  font-weight: 600 !important;
}

.quiz-option--wrong {
  background: var(--red-bg) !important;
  border-color: var(--red-border) !important;
  color: var(--clr-p) !important;
  font-weight: 600 !important;
}

.quiz-option--reveal {
  background: var(--green-bg) !important;
  border-color: var(--green-border) !important;
  color: var(--green) !important;
}

.quiz-feedback {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 1rem;
  padding-top: 0.75rem;
  border-top: 1px solid rgba(172, 152, 120, 0.15);
  min-height: 2.5rem;
}

.quiz-feedback-text {
  font-size: 0.88rem;
  font-weight: 600;
  margin: 0;
}

.quiz-feedback-text--correct {
  color: var(--green);
}

.quiz-feedback-text--wrong {
  color: var(--clr-p);
}

.quiz-btn {
  font-family: inherit;
  font-size: 0.85rem;
  font-weight: 600;
  padding: 0.55rem 1.25rem;
  border-radius: 0.45rem;
  cursor: pointer;
  transition: background 0.15s, color 0.15s, border-color 0.15s;
  border: 1.5px solid transparent;
  line-height: 1.3;
}

.quiz-btn-primary {
  background: var(--clr-p);
  color: #fff;
  border-color: var(--clr-p);
}

.quiz-btn-primary:hover {
  background: var(--clr-p-light);
}

.quiz-btn-ghost {
  background: transparent;
  color: var(--clr-p);
  border-color: rgba(124, 51, 40, 0.25);
}

.quiz-btn-ghost:hover {
  background: var(--red-bg);
}

.quiz-btn-secondary {
  background: rgba(172, 152, 120, 0.12);
  color: var(--ink-mid);
  border-color: rgba(172, 152, 120, 0.25);
}

.quiz-btn-secondary:hover {
  background: rgba(172, 152, 120, 0.22);
}

.quiz-result {
  text-align: center;
  animation: quizFadeIn 0.4s ease;
}

.quiz-result-score {
  font-size: 3rem;
  font-weight: 900;
  color: var(--clr-p);
  line-height: 1;
  margin: 0.5rem 0 0.25rem;
}

.quiz-result-label {
  font-size: 0.82rem;
  color: var(--ink-faint);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 0.25rem;
}

.quiz-result-msg {
  font-size: 0.95rem;
  color: var(--ink-mid);
  margin: 0.75rem 0 1.25rem;
}

.quiz-result-actions {
  display: flex;
  gap: 0.75rem;
  justify-content: center;
  flex-wrap: wrap;
}

.quiz-review {
  margin-top: 1.5rem;
  text-align: left;
}

.quiz-review-title {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--ink);
  margin: 0 0 0.75rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(172, 152, 120, 0.15);
}

.quiz-review-item {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  padding: 0.5rem 0;
  font-size: 0.82rem;
  line-height: 1.4;
  border-bottom: 1px solid rgba(172, 152, 120, 0.07);
}

.quiz-review-icon {
  flex-shrink: 0;
  font-size: 0.9rem;
  margin-top: 0.05rem;
}

.quiz-review-q {
  color: var(--ink);
}

.quiz-review-ans {
  color: var(--ink-faint);
  font-size: 0.78rem;
}

@keyframes quizFadeIn {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 600px) {
  .quiz-block {
    padding: 1.25rem 1rem;
  }
  .quiz-option {
    font-size: 0.83rem;
    padding: 0.6rem 0.85rem;
  }
  .quiz-result-score {
    font-size: 2.4rem;
  }
}
</style>
