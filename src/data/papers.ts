import type { ScientificPaper } from '../types';

export const SCIENTIFIC_PAPERS: ScientificPaper[] = [
  {
    id: 'bernardez-2022',
    authors: 'Bernárdez-Vázquez et al.',
    year: 2022,
    title: 'Resistance Training Variables for Optimization of Muscle Hypertrophy: An Umbrella Review',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9302196/',
    variableControlled: 'Volumen por ejercicio, músculos biarticulares y cadencia',
    appApplication:
      'Combina multiarticulares grandes (Prensa, RDL, Press Plano, Jalón, Remo) con monoarticulares fijos (Extensión de Cuádriceps y Curl Femoral) para músculos biarticulares, 3–4 series por ejercicio y cadencia controlada (0.5–8 s).',
    keyTakeaway:
      'El volumen semanal (≥10 series por grupo grande) es la variable clave para sostener y estimular la masa muscular incluso al bajar de peso.',
  },
  {
    id: 'schoenfeld-2017',
    authors: 'Schoenfeld, Ogborn & Krieger',
    year: 2017,
    title: 'Dose-response relationship between weekly resistance training volume and increases in muscle mass',
    url: 'https://pubmed.ncbi.nlm.nih.gov/27433992/',
    variableControlled: 'Volumen semanal por grupo muscular (dosis-respuesta)',
    appApplication:
      'Asegura ≥10 series semanales en Cuádriceps (11–14), Isquios (10), Glúteos (11) y Pecho (10), más 8–11 en Espalda, para blindar la masa muscular frente a la pérdida de grasa sin pasarse de volumen fatigosos en déficit.',
    keyTakeaway:
      'Superar las 10 series semanales por grupo muscular maximiza la retención/ganancia de músculo (+0.37% por serie adicional, P = 0.002), cuidando el límite tolerable en déficit.',
  },
  {
    id: 'schoenfeld-2016',
    authors: 'Schoenfeld, Ogborn & Krieger',
    year: 2016,
    title: 'Effects of Resistance Training Frequency on Measures of Muscle Hypertrophy',
    url: 'https://pubmed.ncbi.nlm.nih.gov/27102172/',
    variableControlled: 'Frecuencia semanal (≥2 estímulos) y descargas (deload)',
    appApplication:
      'Distribuye el volumen en Frecuencia 2 real para todos los grupos grandes (D1/D3 piernas y D2/D4 superior), reduciendo fatiga por sesión en déficit calórico, junto con alertas automáticas de estancamiento para programar descargas.',
    keyTakeaway:
      'Entrenar cada músculo ≥2 veces por semana supera a 1 vez (6.8% vs 3.7%, P = 0.003) y facilita mantener la calidad de las cargas durante la pérdida de grasa.',
  },
  {
    id: 'roberts-2023',
    authors: 'Roberts et al.',
    year: 2023,
    title: 'Mechanisms of mechanical overload-induced skeletal muscle hypertrophy',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10625844/',
    variableControlled: 'Sobrecarga mecánica, recuperación 48–72 h y capilarización',
    appApplication:
      'Sustenta el motor de doble progresión (mTORC1) como señal anti-catabólica en déficit, la ventana de 48–72 h entre sesiones de pierna (biogénesis ribosomal rRNA), el cardio suave Zona 2 del miércoles (capilarización) y evitar hielo o AINEs dosis altas post-entreno.',
    keyTakeaway:
      'La tensión mecánica progresiva junto con proteína suficiente preserva el tejido magro; los cambios estructurales sólidos se consolidan tras 6–10 semanas (15–20 sesiones).',
  },
  {
    id: 'krzysztofik-2019',
    authors: 'Krzysztofik et al.',
    year: 2019,
    title: 'Maximizing Muscle Hypertrophy: A Systematic Review of Advanced Resistance Training Techniques and Methods',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6950543/',
    variableControlled: 'RIR 1–2, tempo ~2 s, superseries antagonistas y Drop Sets',
    appApplication:
      'Evita llegar al fallo en todas las series (RIR 1–2 protege la recuperación en déficit), utiliza excéntrica controlada de ~2 s, integra superseries antagonistas (Tríceps + Bíceps en D4) para elevar la densidad metabólica (kg/min) y reserva los Drop Sets solo para romper mesetas.',
    keyTakeaway:
      'Las superseries antagonistas aumentan la eficiencia temporal y el gasto energético por minuto sin sacrificar volumen ni rendimiento.',
  },
];
