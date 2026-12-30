import { getMondayOfWeek } from './analytics';
import type { DayId, ExerciseLog, SetLog, WorkoutSession } from '../types';

function makeSets(
  idPrefix: string,
  weight: number,
  repsArr: number[],
  rirs: (number | null)[],
  advancedLast = false,
  advancedAll = false
): SetLog[] {
  return repsArr.map((reps, i) => ({
    id: `${idPrefix}-s${i + 1}`,
    weightKg: weight,
    reps,
    rir: rirs[i] ?? 2,
    completed: true,
    usedAdvancedTechnique: advancedAll || (advancedLast && i === repsArr.length - 1),
  }));
}

function makeSession(
  id: string,
  dayId: DayId,
  monday: Date,
  offsetDays: number,
  hour: number,
  durationMin: number,
  exercises: ExerciseLog[],
  notes: string
): WorkoutSession {
  const start = new Date(monday);
  start.setDate(start.getDate() + offsetDays);
  start.setHours(hour, 15, 0, 0);
  const end = new Date(start.getTime() + durationMin * 60 * 1000);
  return {
    id,
    dayId,
    startedAt: start.toISOString(),
    completedAt: end.toISOString(),
    durationSec: durationMin * 60,
    exercises,
    notes,
    isDemo: true,
  };
}

/**
 * Genera 3 semanas realistas de ejemplo (12 sesiones: Lun/Mar/Jue/Vie)
 * para hombre 1.80 m / 92 kg en déficit calórico con preservación muscular.
 */
export function generateDemoSessions(referenceDate: Date = new Date()): WorkoutSession[] {
  const currentMonday = getMondayOfWeek(referenceDate);
  const w1 = new Date(currentMonday);
  w1.setDate(w1.getDate() - 21);
  const w2 = new Date(currentMonday);
  w2.setDate(w2.getDate() - 14);
  const w3 = new Date(currentMonday);
  w3.setDate(w3.getDate() - 7);

  return [
    // ================= SEMANA 1 =================
    makeSession(
      'demo-w1-d1',
      'day-1',
      w1,
      0,
      19,
      64,
      [
        { exerciseId: 'prensa-piernas', sets: makeSets('demo-w1-pp', 120, [9, 9, 8, 8], [2, 2, 1, 1]) },
        { exerciseId: 'rdl', sets: makeSets('demo-w1-rdl', 70, [9, 8, 8, 8], [2, 2, 2, 1]) },
        { exerciseId: 'extension-cuadriceps', sets: makeSets('demo-w1-ec', 45, [12, 11, 11], [2, 2, 1]) },
        { exerciseId: 'curl-femoral', sets: makeSets('demo-w1-cf', 40, [11, 10, 10], [2, 1, 1]) },
      ],
      'Excelente arranque. Prensa sin molestias lumbares y buen estiramiento en RDL.'
    ),
    makeSession(
      'demo-w1-d2',
      'day-2',
      w1,
      1,
      19,
      58,
      [
        { exerciseId: 'press-plano-d2', sets: makeSets('demo-w1-ppl', 22, [9, 9, 8, 8], [2, 2, 1, 1]) },
        { exerciseId: 'jalon-pecho', sets: makeSets('demo-w1-jp', 55, [10, 10, 9, 9], [2, 2, 1, 1]) },
        { exerciseId: 'press-inclinado', sets: makeSets('demo-w1-pi', 18, [10, 9, 9], [2, 2, 1]) },
        { exerciseId: 'elevaciones-laterales', sets: makeSets('demo-w1-el', 8, [13, 13, 12], [2, 1, 1]) },
      ],
      'Ritmo constante y buena técnica con RIR 1–2.'
    ),
    makeSession(
      'demo-w1-d3',
      'day-3',
      w1,
      3,
      19,
      62,
      [
        { exerciseId: 'sentadilla-bulgara', sets: makeSets('demo-w1-sb', 14, [9, 9, 8, 8], [2, 2, 1, 1]) },
        { exerciseId: 'hip-thrust', sets: makeSets('demo-w1-ht', 80, [10, 10, 9], [2, 2, 1]) },
        { exerciseId: 'curl-femoral-d3', sets: makeSets('demo-w1-cf3', 40, [11, 10, 10], [2, 2, 1]) },
      ],
      '72 h de descanso + cardio Zona 2 el miércoles: piernas muy frescas.'
    ),
    makeSession(
      'demo-w1-d4',
      'day-4',
      w1,
      4,
      19,
      60,
      [
        { exerciseId: 'remo-sentado', sets: makeSets('demo-w1-rs', 55, [10, 10, 9, 9], [2, 2, 1, 1]) },
        { exerciseId: 'press-pecho-d4', sets: makeSets('demo-w1-pp4', 50, [10, 10, 9], [2, 2, 1]) },
        { exerciseId: 'press-militar', sets: makeSets('demo-w1-pm', 14, [10, 9, 9], [2, 2, 1]) },
        { exerciseId: 'extension-triceps', sets: makeSets('demo-w1-et', 22.5, [13, 12, 12], [2, 1, 1], false, true) },
        { exerciseId: 'curl-biceps-d4', sets: makeSets('demo-w1-cb4', 17.5, [13, 12, 11], [2, 2, 1], false, true) },
      ],
      'Superserie antagonista de tríceps y bíceps mantuvo la sesión intensa y ágil.'
    ),

    // ================= SEMANA 2 =================
    makeSession(
      'demo-w2-d1',
      'day-1',
      w2,
      0,
      19,
      65,
      [
        { exerciseId: 'prensa-piernas', sets: makeSets('demo-w2-pp', 120, [10, 10, 10, 10], [2, 2, 2, 1]) },
        { exerciseId: 'rdl', sets: makeSets('demo-w2-rdl', 70, [10, 9, 9, 9], [2, 2, 1, 1]) },
        { exerciseId: 'extension-cuadriceps', sets: makeSets('demo-w2-ec', 45, [13, 13, 12], [2, 2, 1]) },
        { exerciseId: 'curl-femoral', sets: makeSets('demo-w2-cf', 40, [12, 11, 11], [2, 1, 1]) },
      ],
      '¡Doble progresión lograda en Prensa 4×10! La próxima semana subo carga.'
    ),
    makeSession(
      'demo-w2-d2',
      'day-2',
      w2,
      1,
      19,
      57,
      [
        { exerciseId: 'press-plano-d2', sets: makeSets('demo-w2-ppl', 22, [10, 10, 9, 9], [2, 2, 1, 1]) },
        { exerciseId: 'jalon-pecho', sets: makeSets('demo-w2-jp', 55, [11, 11, 10, 10], [2, 2, 1, 1]) },
        { exerciseId: 'press-inclinado', sets: makeSets('demo-w2-pi', 18, [11, 10, 10], [2, 2, 1]) },
        { exerciseId: 'elevaciones-laterales', sets: makeSets('demo-w2-el', 8, [14, 14, 13], [2, 1, 1]) },
      ],
      'Buena energía y control excéntrico (~2 s) a pesar del déficit.'
    ),
    makeSession(
      'demo-w2-d3',
      'day-3',
      w2,
      3,
      19,
      63,
      [
        { exerciseId: 'sentadilla-bulgara', sets: makeSets('demo-w2-sb', 14, [10, 10, 9, 9], [2, 2, 1, 1]) },
        { exerciseId: 'hip-thrust', sets: makeSets('demo-w2-ht', 80, [11, 11, 10], [2, 2, 1]) },
        { exerciseId: 'curl-femoral-d3', sets: makeSets('demo-w2-cf3', 40, [12, 11, 11], [2, 1, 1]) },
      ],
      'Estabilidad mejorada en Búlgaras y excelente conexión en Hip Thrust.'
    ),
    makeSession(
      'demo-w2-d4',
      'day-4',
      w2,
      4,
      19,
      61,
      [
        { exerciseId: 'remo-sentado', sets: makeSets('demo-w2-rs', 55, [11, 11, 10, 10], [2, 2, 1, 1]) },
        { exerciseId: 'press-pecho-d4', sets: makeSets('demo-w2-pp4', 50, [11, 11, 10], [2, 2, 1]) },
        { exerciseId: 'press-militar', sets: makeSets('demo-w2-pm', 14, [11, 10, 10], [2, 2, 1]) },
        { exerciseId: 'extension-triceps', sets: makeSets('demo-w2-et', 22.5, [14, 13, 13], [2, 1, 1], false, true) },
        { exerciseId: 'curl-biceps-d4', sets: makeSets('demo-w2-cb4', 17.5, [14, 13, 12], [2, 2, 1], false, true) },
      ],
      'Buen rendimiento manteniendo las cargas altas en déficit.'
    ),

    // ================= SEMANA 3 =================
    makeSession(
      'demo-w3-d1',
      'day-1',
      w3,
      0,
      19,
      66,
      [
        { exerciseId: 'prensa-piernas', sets: makeSets('demo-w3-pp', 130, [9, 9, 9, 8], [2, 2, 1, 1]) },
        { exerciseId: 'rdl', sets: makeSets('demo-w3-rdl', 75, [9, 9, 8, 8], [2, 2, 1, 1]) },
        { exerciseId: 'extension-cuadriceps', sets: makeSets('demo-w3-ec', 50, [13, 12, 12], [2, 2, 1]) },
        { exerciseId: 'curl-femoral', sets: makeSets('demo-w3-cf', 45, [12, 12, 12], [2, 1, 1], true) },
      ],
      'Subí cargas en Prensa, RDL, Extensión y Curl Femoral. Drop Set puntual al final.'
    ),
    makeSession(
      'demo-w3-d2',
      'day-2',
      w3,
      1,
      19,
      59,
      [
        { exerciseId: 'press-plano-d2', sets: makeSets('demo-w3-ppl', 24, [9, 9, 8, 8], [2, 2, 1, 1]) },
        { exerciseId: 'jalon-pecho', sets: makeSets('demo-w3-jp', 60, [10, 10, 9, 9], [2, 2, 1, 1]) },
        { exerciseId: 'press-inclinado', sets: makeSets('demo-w3-pi', 20, [10, 10, 9], [2, 2, 1]) },
        { exerciseId: 'elevaciones-laterales', sets: makeSets('demo-w3-el', 9, [15, 15, 15], [2, 1, 1]) },
      ],
      'Progresión firme en todo el tren superior mientras baja el peso corporal.'
    ),
    makeSession(
      'demo-w3-d3',
      'day-3',
      w3,
      3,
      19,
      64,
      [
        { exerciseId: 'sentadilla-bulgara', sets: makeSets('demo-w3-sb', 16, [9, 9, 9, 8], [2, 2, 1, 1]) },
        { exerciseId: 'hip-thrust', sets: makeSets('demo-w3-ht', 90, [12, 12, 12], [2, 1, 1]) },
        { exerciseId: 'curl-femoral-d3', sets: makeSets('demo-w3-cf3', 45, [12, 12, 12], [2, 1, 1]) },
      ],
      'Listo para subir peso en Hip Thrust y Curl Femoral sentado.'
    ),
    makeSession(
      'demo-w3-d4',
      'day-4',
      w3,
      4,
      19,
      62,
      [
        { exerciseId: 'remo-sentado', sets: makeSets('demo-w3-rs', 60, [10, 10, 9, 9], [2, 2, 1, 1]) },
        { exerciseId: 'press-pecho-d4', sets: makeSets('demo-w3-pp4', 55, [11, 10, 10], [2, 2, 1]) },
        { exerciseId: 'press-militar', sets: makeSets('demo-w3-pm', 16, [10, 10, 9], [2, 2, 1]) },
        { exerciseId: 'extension-triceps', sets: makeSets('demo-w3-et', 25, [14, 14, 13], [2, 1, 1], false, true) },
        { exerciseId: 'curl-biceps-d4', sets: makeSets('demo-w3-cb4', 20, [13, 13, 12], [2, 1, 1], false, true) },
      ],
      'Cierre excelente de semana 3. Fuerza retenida y en aumento.'
    ),
  ];
}
