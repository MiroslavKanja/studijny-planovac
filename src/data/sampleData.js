import { daysFromToday } from '../utils/dates'

export function createSampleSubjects() {
  return [
    { id: 1, name: 'Programovanie v jazyku C', code: 'PJC', credits: 3, teacher: '', grade: 'B' },
    { id: 2, name: 'Počítačové systémy', code: 'PS', credits: 4, teacher: '', grade: 'A' },
    { id: 3, name: 'Frontendové technológie', code: 'FT', credits: 5, teacher: 'Mgr. Matúš Valko, PhD.', grade: null },
    { id: 4, name: 'Formálne jazyky a automaty', code: 'FJA', credits: 6, teacher: '', grade: null },
    { id: 5, name: 'Databázové technológie', code: 'DT', credits: 6, teacher: '', grade: null },
    { id: 6, name: 'Modelovanie a simulácia', code: 'MS', credits: 6, teacher: '', grade: null },
    { id: 7, name: 'Aplikovaná počítačová grafika', code: 'APG', credits: 3, teacher: '', grade: null },
  ]
}

export function createSampleDeadlines() {
  return [
    { id: 1, subjectId: 1, title: 'Zadanie 3 – smerníky a polia', date: daysFromToday(-20), type: 'Zadanie', done: true },
    { id: 2, subjectId: 2, title: 'Skúška', date: daysFromToday(-5), type: 'Skúška', done: true },
    { id: 3, subjectId: 3, title: 'Odovzdanie semestrálneho projektu', date: daysFromToday(12), type: 'Projekt', done: false },
    { id: 4, subjectId: 3, title: 'Prezentácia projektu', date: daysFromToday(19), type: 'Zápočet', done: false },
    { id: 5, subjectId: 4, title: 'Písomná skúška', date: daysFromToday(25), type: 'Skúška', done: false },
    { id: 6, subjectId: 5, title: 'Zápočtový test – SQL', date: daysFromToday(7), type: 'Zápočet', done: false },
    { id: 7, subjectId: 6, title: 'Odovzdanie simulačného modelu', date: daysFromToday(9), type: 'Projekt', done: false },
    { id: 8, subjectId: 7, title: 'Zadanie – 2D transformácie', date: daysFromToday(3), type: 'Zadanie', done: false },
    { id: 9, subjectId: 7, title: 'Zadanie – osvetlenie scény', date: daysFromToday(-2), type: 'Zadanie', done: false },
  ]
}
