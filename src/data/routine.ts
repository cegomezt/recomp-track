import type {
  DayId,
  ExerciseCustomConfig,
  ExerciseTemplate,
  MuscleGroupKey,
  WeeklyScheduleItem,
  WorkoutDayTemplate,
} from '../types';

export const USER_PROFILE = {
  profile: 'Hombre, 1.80 m, 92 kg, gimnasio completo, sesiones de 55 a 75 minutos.',
  goal: 'Bajar de peso (pérdida de grasa) preservando y estimulando la masa muscular mediante sobrecarga progresiva, Frecuencia 2 y alta densidad metabólica.',
  frequency: 'Frecuencia 2 en todos los grupos grandes (Cuádriceps, Isquios, Glúteos, Pecho, Espalda y Hombros).',
  recoveryRule: 'Ventana de 48 a 72 horas entre sesiones de tren inferior (biogénesis ribosomal 48–72 h; Roberts et al., 2023).',
  cadenceRule: 'Excéntrica controlada de ~2 s y concéntrica firme (rango efectivo 0.5–8 s; Krzysztofik et al., 2019; Bernárdez-Vázquez et al., 2022).',
  rirRule: 'Objetivo en déficit calórico: RIR 1–2 (alta tensión mecánica cuidando la recuperación).',
  targetDurationMin: 55,
  targetDurationMax: 75,
};

export const WEEKLY_SCHEDULE: WeeklyScheduleItem[] = [
  {
    weekday: 1,
    label: 'Lunes',
    shortLabel: 'Lun',
    dayId: 'day-1',
    title: 'Día 1 – Tren Inferior A (Cuádriceps e Isquios)',
    note: 'Multiarticulares de alto gasto + aislamiento biarticular',
  },
  {
    weekday: 2,
    label: 'Martes',
    shortLabel: 'Mar',
    dayId: 'day-2',
    title: 'Día 2 – Tren Superior A (Pecho, Espalda y Hombro)',
    note: 'Empuje horizontal, tracción vertical y deltoides medio',
  },
  {
    weekday: 3,
    label: 'Miércoles',
    shortLabel: 'Mié',
    dayId: 'rest',
    title: 'Descanso activo · Cardio Zona 2',
    note: '30–45 min caminata rápida, bici o elíptica suave (capilarización)',
  },
  {
    weekday: 4,
    label: 'Jueves',
    shortLabel: 'Jue',
    dayId: 'day-3',
    title: 'Día 3 – Tren Inferior B (Pierna Completa y Glúteo)',
    note: '48–72 h tras Día 1 · Frecuencia 2 tren inferior',
  },
  {
    weekday: 5,
    label: 'Viernes',
    shortLabel: 'Vie',
    dayId: 'day-4',
    title: 'Día 4 – Tren Superior B (Espalda, Pecho y Brazos)',
    note: 'Tracción, empuje, hombros y superserie antagonista',
  },
  {
    weekday: 6,
    label: 'Sábado',
    shortLabel: 'Sáb',
    dayId: 'rest',
    title: 'Recuperación · Caminata suave',
    note: '8,000–10,000 pasos suaves y ventana 48–72 h de recuperación',
  },
  {
    weekday: 0,
    label: 'Domingo',
    shortLabel: 'Dom',
    dayId: 'rest',
    title: 'Recuperación · Caminata suave',
    note: '8,000–10,000 pasos suaves y descanso para iniciar el lunes',
  },
];

export const ROUTINE_DAYS: WorkoutDayTemplate[] = [
  {
    id: 'day-1',
    shortName: 'Día 1',
    title: 'Tren Inferior A: Cuádriceps e Isquios',
    subtitle: 'Alto gasto calórico con protección lumbar y estímulo biarticular',
    bodyRegion: 'lower',
    isLowerBody: true,
    recommendedWeekday: 1,
    exercises: [
      {
        id: 'prensa-piernas',
        dayId: 'day-1',
        name: 'Prensa de Piernas Inclinada',
        sets: 4,
        repMin: 8,
        repMax: 10,
        restMinSec: 150,
        restMaxSec: 150,
        defaultRestSec: 150,
        bodyRegion: 'lower',
        muscleDisplay: 'Cuádriceps y Glúteos',
        volumeMuscles: ['cuadriceps'],
        execution:
          'Pies al ancho de caderas en zona media de la plataforma, espalda baja y glúteo firmes contra el respaldo; baja profundo con control y empuja sin bloquear las rodillas.',
        technicalNote:
          'Permite mover cargas altas con gran gasto energético y bajo estrés lumbar para sus 92 kg, preservando masa muscular en déficit (Schoenfeld et al., 2017; Roberts et al., 2023).',
        alternative: {
          name: 'Sentadilla Goblet con Mancuerna (Talones Elevados)',
          equipmentLabel: 'Sin máquina · Mancuerna + discos bajo talones',
          execution:
            'Sujeta una mancuerna pegada al pecho con los talones sobre dos discos bajos; desciende profundo con el torso erguido y empuja sin bloquear las rodillas.',
          technicalNote:
            'Reemplazo equivalente para cuádriceps y glúteos manteniendo el mismo patrón de flexión profunda de rodilla y cadera.',
          visualId: 'alt-prensa-piernas',
        },
      },
      {
        id: 'rdl',
        dayId: 'day-1',
        name: 'Peso Muerto Rumano con Barra',
        sets: 4,
        repMin: 8,
        repMax: 10,
        restMinSec: 150,
        restMaxSec: 150,
        defaultRestSec: 150,
        bodyRegion: 'lower',
        muscleDisplay: 'Isquiotibiales y Glúteos',
        volumeMuscles: ['isquiotibiales', 'gluteos'],
        execution:
          'Lleva la cadera hacia atrás con rodillas ligeramente flexionadas y la barra pegada a las piernas hasta sentir el estiramiento en isquiotibiales y glúteos; extiende la cadera con fuerza sin redondear la zona lumbar.',
        technicalNote:
          'Multiarticular de cadena posterior con alta tensión mecánica en estiramiento; descanso de 2.5 min para sostener la carga en déficit calórico.',
      },
      {
        id: 'extension-cuadriceps',
        dayId: 'day-1',
        name: 'Extensión de Cuádriceps en Máquina',
        sets: 3,
        repMin: 10,
        repMax: 15,
        restMinSec: 90,
        restMaxSec: 90,
        defaultRestSec: 90,
        bodyRegion: 'lower',
        muscleDisplay: 'Cuádriceps (recto femoral)',
        volumeMuscles: ['cuadriceps'],
        execution:
          'Ajusta el respaldo para alinear el eje de la rodilla con la máquina, extiende de forma controlada apretando cuádriceps arriba y baja en ~2 segundos.',
        technicalNote:
          'Aislamiento monoarticular clave: el recto femoral es un músculo biarticular que no se estimula por completo solo con multiarticulares (Bernárdez-Vázquez et al., 2022).',
        alternative: {
          name: 'Zancada Corta con Mancuernas (Torso Erguido)',
          equipmentLabel: 'Sin máquina · Mancuernas',
          perSide: true,
          execution:
            'Da un paso moderado con el torso totalmente erguido, flexiona permitiendo que la rodilla delantera avance con control y empuja fuerte con el cuádriceps al subir.',
          technicalNote:
            'Mantiene el estímulo dominante en cuádriceps cuando la máquina de extensión está ocupada.',
          visualId: 'alt-extension-cuadriceps',
        },
      },
      {
        id: 'curl-femoral',
        dayId: 'day-1',
        name: 'Curl Femoral en Máquina',
        sets: 3,
        repMin: 10,
        repMax: 12,
        restMinSec: 120,
        restMaxSec: 120,
        defaultRestSec: 120,
        bodyRegion: 'lower',
        muscleDisplay: 'Isquiotibiales',
        volumeMuscles: ['isquiotibiales'],
        execution:
          'Rodillo sobre los tobillos, cadera pegada al banco, flexión controlada hasta contracción completa y descenso en ~2 segundos sin dejar caer las placas.',
        technicalNote:
          'Aislamiento monoarticular esencial para los isquiotibiales biarticulares (Bernárdez-Vázquez et al., 2022).',
        advancedTechnique: {
          name: 'Drop Set puntual (última serie)',
          shortLabel: 'Drop Set',
          description:
            'Uso opcional y puntual en la última serie (-20% peso) para ahorrar tiempo o romper mesetas, no obligatorio cada semana (Krzysztofik et al., 2019).',
        },
        alternative: {
          name: 'Curl Femoral con Mancuerna en Banco',
          equipmentLabel: 'Sin máquina · Banco plano + mancuerna',
          execution:
            'Acostado boca abajo en un banco plano, sujeta una mancuerna entre los pies, flexiona rodillas hacia los glúteos sin despegar la cadera y baja en ~2 s.',
          technicalNote:
            'Cumple exactamente la misma función de flexión de rodilla monoarticular para isquiotibiales cuando la máquina está ocupada.',
          visualId: 'alt-curl-femoral',
        },
      },
    ],
  },
  {
    id: 'day-2',
    shortName: 'Día 2',
    title: 'Tren Superior A: Pecho, Espalda y Hombro',
    subtitle: 'Multiarticulares grandes para retener músculo y elevar el gasto',
    bodyRegion: 'upper',
    isLowerBody: false,
    recommendedWeekday: 2,
    exercises: [
      {
        id: 'press-plano-d2',
        dayId: 'day-2',
        name: 'Press Plano con Mancuernas',
        sets: 4,
        repMin: 8,
        repMax: 10,
        restMinSec: 120,
        restMaxSec: 120,
        defaultRestSec: 120,
        bodyRegion: 'upper',
        muscleDisplay: 'Pecho / Tríceps',
        volumeMuscles: ['pecho'],
        execution:
          'Tumbado en banco plano con escápulas retraídas y pies firmes, desciende las mancuernas controladas con codos a ~45° y empuja firme arriba sin chocarlas.',
        technicalNote:
          'Multiarticular principal de empuje horizontal para sostener fuerza y masa magra en el tren superior durante el déficit calórico (Roberts et al., 2023).',
      },
      {
        id: 'jalon-pecho',
        dayId: 'day-2',
        name: 'Jalón al Pecho en Polea',
        sets: 4,
        repMin: 8,
        repMax: 12,
        restMinSec: 120,
        restMaxSec: 120,
        defaultRestSec: 120,
        bodyRegion: 'upper',
        muscleDisplay: 'Espalda',
        volumeMuscles: ['espalda'],
        execution:
          'Agarre ligeramente más abierto que los hombros, muslos fijos bajo rodillos, tracciona llevando codos hacia abajo y atrás hasta acercar la barra a la parte superior del pecho; retorno controlado hasta estirar completo.',
        technicalNote:
          'Estímulo amplio de dorsales y espalda alta con bajo estrés articular (RIR 1–2).',
        alternative: {
          name: 'Dominadas Asistidas con Banda',
          equipmentLabel: 'Sin polea · Barra fija + banda elástica',
          execution:
            'Coloca una banda elástica en la barra bajo la rodilla o pie, agarre más ancho que hombros y tracciona llevando el pecho hacia la barra; baja en ~2 s hasta estirar.',
          technicalNote:
            'Mismo patrón de tracción vertical para dorsales y espalda alta con intensidad ajustable mediante el grosor de la banda.',
          visualId: 'alt-jalon-pecho',
        },
      },
      {
        id: 'press-inclinado',
        dayId: 'day-2',
        name: 'Press Inclinado con Mancuernas',
        sets: 3,
        repMin: 8,
        repMax: 12,
        restMinSec: 120,
        restMaxSec: 120,
        defaultRestSec: 120,
        bodyRegion: 'upper',
        muscleDisplay: 'Pecho superior / Hombro anterior',
        volumeMuscles: ['pecho'],
        execution:
          'Banco a 30 grados, hombros retraídos contra el respaldo, empuja hacia arriba con control y desciende manteniendo codos a 45 grados respecto al torso.',
        technicalNote:
          'Complementa la porción clavicular del pecho y aporta estímulo secundario al deltoides anterior y tríceps.',
      },
      {
        id: 'elevaciones-laterales',
        dayId: 'day-2',
        name: 'Elevaciones Laterales con Mancuernas',
        sets: 3,
        repMin: 12,
        repMax: 15,
        restMinSec: 90,
        restMaxSec: 90,
        defaultRestSec: 90,
        bodyRegion: 'upper',
        muscleDisplay: 'Hombros (deltoides medio)',
        volumeMuscles: ['hombros'],
        execution:
          'Eleva a los costados con ligera flexión de codos hasta la altura de los hombros sin balancear el tronco; descenso controlado en ~2 segundos.',
        advancedTechnique: {
          name: 'Superserie con Curl de Bíceps en Polea',
          shortLabel: 'Superserie',
          description:
            'Emparejar opcionalmente en Superserie con Curl de Bíceps en Polea (3 series × 10–15 reps) para elevar la densidad de la sesión (Krzysztofik et al., 2019).',
        },
        supersetWithId: 'curl-biceps-d2',
      },
      {
        id: 'curl-biceps-d2',
        dayId: 'day-2',
        name: 'Curl de Bíceps en Polea (Superserie)',
        sets: 3,
        repMin: 10,
        repMax: 15,
        restMinSec: 90,
        restMaxSec: 90,
        defaultRestSec: 90,
        bodyRegion: 'upper',
        muscleDisplay: 'Brazos (Bíceps)',
        volumeMuscles: ['brazos'],
        execution:
          'Codos pegados a los costados, flexiona ambos antebrazos con control evitando balancear la cadera; descenso controlado hasta estirar por completo.',
        technicalNote:
          'Opcional en superserie con Elevaciones Laterales para ahorrar tiempo y aumentar gasto calórico por minuto (Krzysztofik et al., 2019).',
        advancedTechnique: {
          name: 'Superserie',
          shortLabel: 'Superserie',
          description: 'Ejecutar justo después de Elevaciones Laterales con Mancuernas y descansar 90 s tras completar ambos.',
        },
        optional: true,
        defaultEnabled: false,
        supersetWithId: 'elevaciones-laterales',
        alternative: {
          name: 'Curl de Bíceps con Mancuernas',
          equipmentLabel: 'Sin polea · Mancuernas',
          execution:
            'De pie con codos pegados a las costillas, flexiona ambos antebrazos girando ligeramente la muñeca arriba y desciende en ~2 s sin balancear el tronco.',
          technicalNote:
            'Reemplazo directo para bíceps sin depender de la estación de poleas.',
          visualId: 'alt-curl-biceps',
        },
      },
    ],
  },
  {
    id: 'day-3',
    shortName: 'Día 3',
    title: 'Tren Inferior B: Pierna Completa y Glúteo',
    subtitle: 'Frecuencia 2 unilateral y cadena posterior sin sobrecarga lumbar',
    bodyRegion: 'lower',
    isLowerBody: true,
    recommendedWeekday: 4,
    exercises: [
      {
        id: 'sentadilla-bulgara',
        dayId: 'day-3',
        name: 'Sentadilla Búlgara con Mancuernas',
        sets: 4,
        repMin: 8,
        repMax: 10,
        perLeg: true,
        restMinSec: 150,
        restMaxSec: 150,
        defaultRestSec: 150,
        bodyRegion: 'lower',
        muscleDisplay: 'Cuádriceps y Glúteos',
        volumeMuscles: ['cuadriceps', 'gluteos'],
        execution:
          'Empeine trasero sobre banco, descenso vertical con control y empuje estable con todo el pie delantero manteniendo rodilla alineada.',
        technicalNote:
          'Asegura Frecuencia 2 en cuádriceps y glúteos (Schoenfeld et al., 2016) con alta demanda metabólica y menor carga axial en la columna.',
      },
      {
        id: 'hip-thrust',
        dayId: 'day-3',
        name: 'Hip Thrust con Barra',
        sets: 3,
        repMin: 8,
        repMax: 12,
        restMinSec: 150,
        restMaxSec: 150,
        defaultRestSec: 150,
        bodyRegion: 'lower',
        muscleDisplay: 'Glúteos',
        volumeMuscles: ['gluteos'],
        execution:
          'Apoya la parte inferior de las escápulas en el banco, coloca la barra acolchada sobre la cadera y empuja desde los talones hasta alinear torso y muslos con una pausa breve arriba.',
        technicalNote:
          'Extensión de cadera de alta carga con mínima fatiga lumbar, ideal como segundo estímulo semanal de glúteos y cadena posterior.',
      },
      {
        id: 'curl-femoral-d3',
        dayId: 'day-3',
        name: 'Curl Femoral Sentado en Máquina',
        sets: 3,
        repMin: 10,
        repMax: 12,
        restMinSec: 120,
        restMaxSec: 120,
        defaultRestSec: 120,
        bodyRegion: 'lower',
        muscleDisplay: 'Isquiotibiales',
        volumeMuscles: ['isquiotibiales'],
        execution:
          'Ajusta el respaldo y el rodillo sobre los tobillos con el muslo bien fijado; flexiona con control hasta el final del recorrido y regresa en ~2 segundos sin dejar caer las placas.',
        technicalNote:
          'Completa Frecuencia 2 y 10 series semanales en isquiotibiales (Schoenfeld et al., 2016, 2017). Si no hay máquina sentada, usa la variante acostada.',
        alternative: {
          name: 'Curl Femoral Deslizante o con Fitball',
          equipmentLabel: 'Sin máquina · Colchoneta + sliders/toalla o fitball',
          execution:
            'Acostado boca arriba, eleva la cadera en puente, desliza los talones hacia los glúteos manteniendo la pelvis arriba y vuelve lento en ~2 s.',
          technicalNote:
            'Excelente alternativa de flexión de rodilla en estiramiento para sostener Frecuencia 2 en isquiotibiales sin máquina.',
          visualId: 'alt-curl-femoral-d3',
        },
      },
      {
        id: 'sentadilla-goblet-d3',
        dayId: 'day-3',
        name: 'Sentadilla Goblet con Mancuerna (Talones Elevados)',
        sets: 3,
        repMin: 10,
        repMax: 12,
        restMinSec: 120,
        restMaxSec: 120,
        defaultRestSec: 120,
        bodyRegion: 'lower',
        muscleDisplay: 'Cuádriceps',
        volumeMuscles: ['cuadriceps'],
        execution:
          'Sujeta una mancuerna pegada al pecho con los talones sobre dos discos bajos; desciende profundo con el torso erguido y empuja sin bloquear las rodillas.',
        technicalNote:
          'Ejercicio opcional activable si tienes energía para llevar Cuádriceps de 11 a 14 series semanales y aumentar el gasto de la sesión.',
        optional: true,
        defaultEnabled: false,
      },
    ],
  },
  {
    id: 'day-4',
    shortName: 'Día 4',
    title: 'Tren Superior B: Espalda, Pecho y Brazos',
    subtitle: 'Frecuencia 2 superior y superserie antagonista de alta densidad',
    bodyRegion: 'upper',
    isLowerBody: false,
    recommendedWeekday: 5,
    exercises: [
      {
        id: 'remo-sentado',
        dayId: 'day-4',
        name: 'Remo Sentado en Polea',
        sets: 4,
        repMin: 8,
        repMax: 12,
        restMinSec: 120,
        restMaxSec: 120,
        defaultRestSec: 120,
        bodyRegion: 'upper',
        muscleDisplay: 'Espalda',
        volumeMuscles: ['espalda'],
        execution:
          'Rodillas semiflexionadas, pecho erguido, tira del agarre hacia el abdomen juntando escápulas al final y extiende de forma controlada.',
        technicalNote:
          'Completa Frecuencia 2 de espalda con foco en romboides, trapecio medio y dorsales.',
        alternative: {
          name: 'Remo Unilateral con Mancuerna en Banco',
          equipmentLabel: 'Sin polea · Banco plano + mancuerna',
          perSide: true,
          execution:
            'Apoya mano y rodilla contrarias en banco plano con espalda recta; lleva el codo hacia la cadera apretando escápula y baja en ~2 s hasta estirar.',
          technicalNote:
            'Reemplazo de tracción horizontal para espalda media sin usar la polea baja.',
          visualId: 'alt-remo-sentado',
        },
      },
      {
        id: 'press-pecho-d4',
        dayId: 'day-4',
        name: 'Press de Pecho en Máquina',
        sets: 3,
        repMin: 8,
        repMax: 12,
        restMinSec: 120,
        restMaxSec: 120,
        defaultRestSec: 120,
        bodyRegion: 'upper',
        muscleDisplay: 'Pecho / Tríceps',
        volumeMuscles: ['pecho'],
        execution:
          'Escápulas retraídas contra el respaldo, empuja con firmeza al frente manteniendo codos a ~45° y desciende en ~2 segundos con control.',
        technicalNote:
          'Cierra la semana con 10 series directas de pecho en Frecuencia 2 con alta estabilidad en déficit (Schoenfeld et al., 2016, 2017).',
        alternative: {
          name: 'Press Plano con Mancuernas en Banco',
          equipmentLabel: 'Sin máquina · Banco plano + mancuernas',
          execution:
            'Tumbado en banco plano con escápulas retraídas, desciende mancuernas controladas con codos a ~45° y empuja firme arriba sin chocarlas.',
          technicalNote:
            'Mismo patrón de empuje horizontal para sostener Frecuencia 2 en pecho cuando la máquina está ocupada.',
          visualId: 'alt-press-pecho-d4',
        },
      },
      {
        id: 'press-militar',
        dayId: 'day-4',
        name: 'Press Militar con Mancuernas',
        sets: 3,
        repMin: 8,
        repMax: 12,
        restMinSec: 120,
        restMaxSec: 120,
        defaultRestSec: 120,
        bodyRegion: 'upper',
        muscleDisplay: 'Hombros',
        volumeMuscles: ['hombros'],
        execution:
          'Mancuernas a la altura de las orejas, abdomen firme, presiona verticalmente sin hiperextender lumbar y baja con control con codos ligeramente hacia adelante.',
        technicalNote:
          'Completa Frecuencia 2 de hombros y trabaja estabilidad del core.',
      },
      {
        id: 'remo-mancuerna-d4',
        dayId: 'day-4',
        name: 'Remo Unilateral con Mancuerna (Opcional)',
        sets: 3,
        repMin: 8,
        repMax: 12,
        perLeg: true,
        restMinSec: 90,
        restMaxSec: 90,
        defaultRestSec: 90,
        bodyRegion: 'upper',
        muscleDisplay: 'Espalda',
        volumeMuscles: ['espalda'],
        execution:
          'Apoya mano y rodilla contrarias en banco plano con espalda recta; lleva el codo hacia la cadera apretando escápula y baja en ~2 s hasta estirar.',
        technicalNote:
          'Actívalo si tienes energía para llevar Espalda de 8 a 11 series semanales y reforzar la postura.',
        optional: true,
        defaultEnabled: false,
      },
      {
        id: 'extension-triceps',
        dayId: 'day-4',
        name: 'Extensión de Tríceps en Polea',
        sets: 3,
        repMin: 10,
        repMax: 15,
        restMinSec: 90,
        restMaxSec: 90,
        defaultRestSec: 90,
        bodyRegion: 'upper',
        muscleDisplay: 'Tríceps (Brazos)',
        volumeMuscles: ['brazos'],
        execution:
          'Codos pegados a los costados, extiende antebrazos completamente hacia abajo y sube controlado sin mover los hombros.',
        advancedTechnique: {
          name: 'Superserie antagonista con Curl de Bíceps',
          shortLabel: 'Superserie',
          description:
            'Superserie antagonista con Curl de Bíceps en Polea (3 series × 10–15 reps, descansando 90 s tras completar ambos) para elevar la densidad metabólica (Krzysztofik et al., 2019).',
        },
        supersetWithId: 'curl-biceps-d4',
        alternative: {
          name: 'Extensión de Tríceps Copa con Mancuerna',
          equipmentLabel: 'Sin polea · 1 mancuerna',
          execution:
            'Sujeta una mancuerna sobre la cabeza con ambas manos, codos cerrados apuntando al frente; baja controlado detrás de la cabeza y extiende firme.',
          technicalNote:
            'Excelente estímulo en estiramiento para la cabeza larga del tríceps sin usar polea alta.',
          visualId: 'alt-extension-triceps',
        },
      },
      {
        id: 'curl-biceps-d4',
        dayId: 'day-4',
        name: 'Curl de Bíceps en Polea (Superserie)',
        sets: 3,
        repMin: 10,
        repMax: 15,
        restMinSec: 90,
        restMaxSec: 90,
        defaultRestSec: 90,
        bodyRegion: 'upper',
        muscleDisplay: 'Bíceps (Brazos)',
        volumeMuscles: ['brazos'],
        execution:
          'Codos pegados al torso, eleva la barra o cuerda con control contrayendo bíceps y desciende lentamente. Descansa 90 s al completar la pareja tríceps + bíceps.',
        technicalNote:
          'Superserie antagonista junto a Extensión de Tríceps en Polea: ahorra tiempo y mantiene el volumen (Krzysztofik et al., 2019).',
        advancedTechnique: {
          name: 'Superserie antagonista',
          shortLabel: 'Superserie',
          description: 'Descansar 90 s únicamente después de completar Extensión de Tríceps + Curl de Bíceps.',
        },
        optional: true,
        defaultEnabled: true,
        supersetWithId: 'extension-triceps',
        alternative: {
          name: 'Curl de Bíceps con Mancuernas',
          equipmentLabel: 'Sin polea · Mancuernas',
          execution:
            'De pie con codos pegados a las costillas, flexiona ambos antebrazos con control contrayendo bíceps y desciende en ~2 s sin balancear la cadera.',
          technicalNote:
            'Sustituto directo de la polea baja para mantener la superserie antagonista con tríceps.',
          visualId: 'alt-curl-biceps',
        },
      },
    ],
  },
];

export const ALL_EXERCISES: ExerciseTemplate[] = ROUTINE_DAYS.flatMap((day) => day.exercises);

export const EXERCISE_BY_ID: Record<string, ExerciseTemplate> = Object.fromEntries(
  ALL_EXERCISES.map((ex) => [ex.id, ex])
);

export const DAY_BY_ID: Record<DayId, WorkoutDayTemplate> = Object.fromEntries(
  ROUTINE_DAYS.map((day) => [day.id, day])
) as Record<DayId, WorkoutDayTemplate>;

export const MUSCLE_META: Record<
  MuscleGroupKey,
  {
    label: string;
    targetMin: number;
    targetMax: number;
    priority: 'alta' | 'media' | 'complementaria';
  }
> = {
  cuadriceps: { label: 'Cuádriceps', targetMin: 10, targetMax: 14, priority: 'alta' },
  isquiotibiales: { label: 'Isquiotibiales', targetMin: 10, targetMax: 12, priority: 'alta' },
  gluteos: { label: 'Glúteos', targetMin: 10, targetMax: 12, priority: 'alta' },
  pecho: { label: 'Pecho', targetMin: 10, targetMax: 12, priority: 'alta' },
  espalda: { label: 'Espalda', targetMin: 8, targetMax: 11, priority: 'alta' },
  hombros: { label: 'Hombros', targetMin: 6, targetMax: 8, priority: 'media' },
  brazos: { label: 'Brazos', targetMin: 6, targetMax: 9, priority: 'complementaria' },
};

export function isExerciseEnabled(
  exercise: ExerciseTemplate,
  exerciseConfigs: Record<string, ExerciseCustomConfig>
): boolean {
  if (!exercise.optional) return true;
  const custom = exerciseConfigs[exercise.id];
  if (custom && typeof custom.enabled === 'boolean') {
    return custom.enabled;
  }
  return exercise.defaultEnabled ?? false;
}

export function getEffectiveRestSec(
  exercise: ExerciseTemplate,
  exerciseConfigs: Record<string, ExerciseCustomConfig>
): number {
  const custom = exerciseConfigs[exercise.id];
  if (custom && typeof custom.restSec === 'number' && custom.restSec > 0) {
    return custom.restSec;
  }
  return exercise.defaultRestSec;
}
