export const GRADES = ['A', 'B', 'C', 'D', 'E', 'FX']

export const GRADE_VALUES = {
  A: 1.0,
  B: 1.5,
  C: 2.0,
  D: 2.5,
  E: 3.0,
  FX: 4.0,
}

export function isPassed(grade) {
  return grade !== null && grade !== 'FX'
}

export function enrolledCredits(subjects) {
  return subjects.reduce((sum, subject) => sum + subject.credits, 0)
}

export function earnedCredits(subjects) {
  return subjects
    .filter((subject) => isPassed(subject.grade))
    .reduce((sum, subject) => sum + subject.credits, 0)
}

export function weightedAverage(subjects) {
  const graded = subjects.filter((subject) => subject.grade !== null)
  const credits = enrolledCredits(graded)

  if (credits === 0) {
    return null
  }

  const sum = graded.reduce(
    (total, subject) => total + GRADE_VALUES[subject.grade] * subject.credits,
    0,
  )
  return sum / credits
}

export function formatAverage(value) {
  return value === null ? '–' : value.toFixed(2).replace('.', ',')
}
