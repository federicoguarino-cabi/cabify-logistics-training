import type { TrainingStep } from '../types/training';

export const trainingSteps: TrainingStep[] = [
  // ── Step 1: Welcome ───────────────────────────────────────────────────────
  {
    id: 'welcome',
    type: 'info',
    title: '¡Estás aprobado/a!',
    instruction: '',
    screenKey: 'welcome',
    buttonInside: true,
  },

  // ── Step 2: Correct app ───────────────────────────────────────────────────
  {
    id: 'correct-app',
    type: 'info',
    title: 'Usa la app correcta',
    instruction: '',
    screenKey: 'correct-app',
    buttonInside: true,
  },

  // ── Step 3: Accept location permissions ───────────────────────────────────
  {
    id: 'accept-permissions',
    type: 'tap-target',
    title: 'Acepta los permisos de ubicación',
    instruction: 'Los permisos registran tu actividad y horas. Toca "PERMITIR SIEMPRE".',
    screenKey: 'permission',
    highlight: { x: 8, y: 28, width: 84, height: 52 },
    correctTarget: { x: 10, y: 50, width: 80, height: 9 },
    feedback: {
      success: '¡Correcto! Tu actividad y horas quedan registradas.',
      error: 'Toca "PERMITIR SIEMPRE" — es la primera opción del diálogo.',
    },
  },

  // ── Step 4: Find available offers (Home screen) ───────────────────────────
  {
    id: 'find-offers',
    type: 'tap-target',
    title: 'Encuentra las ofertas disponibles',
    instruction: 'Toca la tarjeta "Confirmar ofertas →" para ver los servicios disponibles.',
    screenKey: 'home',
    highlight: { x: 3, y: 39, width: 94, height: 19 },
    correctTarget: { x: 3, y: 39, width: 94, height: 19 },
    feedback: {
      success: '¡Bien! Aquí verás todos los servicios disponibles para ti.',
      error: 'Toca la tarjeta morada "Confirmar ofertas →".',
    },
  },

  // ── Step 5: Browse calendar to find the offer ────────────────────────────
  {
    id: 'select-day',
    type: 'tap-target',
    title: 'Busca la oferta en el calendario',
    instruction: 'Las ofertas pueden ser para cualquier día. Toca "VI" para ver las del viernes.',
    screenKey: 'offer-list-calendar',
    highlight: { x: 22, y: 13, width: 22, height: 12 },
    correctTarget: { x: 23, y: 14, width: 20, height: 10 },
    feedback: {
      success: '¡Correcto! Revisa todos los días para no perderte ninguna oferta.',
      error: 'Toca el día "VI" (viernes) en el calendario.',
    },
  },

  // ── Step 6: Review offer details ──────────────────────────────────────────
  {
    id: 'review-offer',
    type: 'tap-target',
    title: 'Revisa los detalles de la oferta',
    instruction: 'Toca "Me interesa" en la primera oferta para ver todos los detalles.',
    screenKey: 'offer-list',
    highlight: { x: 3, y: 29, width: 94, height: 36 },
    correctTarget: { x: 8, y: 53, width: 80, height: 11 },
    feedback: {
      success: '¡Correcto! Revisa siempre los detalles antes de confirmar.',
      error: 'Toca el botón "Me interesa" en la oferta.',
    },
  },

  // ── Step 7: Confirm the offer ─────────────────────────────────────────────
  {
    id: 'confirm-offer',
    type: 'tap-target',
    title: 'Confirma la oferta',
    instruction: 'Revisa fecha, duración y origen. Cuando estés seguro/a, toca "Confirmar".',
    screenKey: 'offer-detail',
    highlight: { x: 3, y: 53, width: 94, height: 43 },
    correctTarget: { x: 4, y: 87, width: 72, height: 7 },
    feedback: {
      success: '¡Servicio confirmado! Aparecerá en tu sección de Servicios.',
      error: 'Toca el botón morado "Confirmar" en la parte inferior.',
    },
  },

  // ── Step 8: Go en route (day of service) ─────────────────────────────────
  {
    id: 'voy-en-camino',
    type: 'tap-target',
    title: 'Voy en camino',
    instruction: 'El día del servicio, abre la app y toca "Voy en camino" para avisar que te diriges al almacén.',
    screenKey: 'en-route',
    highlight: { x: 3, y: 70, width: 94, height: 14 },
    correctTarget: { x: 3, y: 71, width: 94, height: 12 },
    feedback: {
      success: '¡Perfecto! El sistema registra que estás en camino al almacén.',
      error: 'Toca el botón "Voy en camino" para avisar tu salida.',
    },
  },

  // ── Step 9: Find support ──────────────────────────────────────────────────
  {
    id: 'find-support',
    type: 'tap-target',
    title: '¿Dónde pedir ayuda?',
    instruction: 'Si tienes dudas, toca el botón "?" en la parte superior derecha.',
    screenKey: 'support',
    highlight: { x: 80, y: 4, width: 17, height: 11 },
    correctTarget: { x: 81, y: 5, width: 15, height: 9 },
    feedback: {
      success: '¡Exacto! Desde ahí contactas con un agente que resolverá tus dudas.',
      error: 'Toca el icono "?" en la esquina superior derecha.',
    },
  },

  // ── Step 10: Final quiz ───────────────────────────────────────────────────
  {
    id: 'quiz-final',
    type: 'quiz',
    title: 'Quiz final',
    instruction: 'Responde las 4 preguntas para completar el Bloque 1.',
    quiz: [
      {
        id: 'q1',
        question: '¿Qué app debes usar para operar servicios Logistics?',
        options: [
          {
            id: 'a',
            label: 'Cabify (app de pasajeros)',
            isCorrect: false,
            feedback: 'Incorrecto. La app de pasajeros es para viajes, no Logistics.',
          },
          {
            id: 'b',
            label: 'Cabify Logistics App',
            isCorrect: true,
            feedback: '¡Correcto! Siempre usa Cabify Logistics App.',
          },
          {
            id: 'c',
            label: 'WhatsApp',
            isCorrect: false,
            feedback: 'Incorrecto. WhatsApp no es la herramienta operativa.',
          },
        ],
      },
      {
        id: 'q2',
        question: '¿Qué debes hacer al recibir una oferta que te interesa?',
        options: [
          {
            id: 'a',
            label: 'Revisar los detalles y confirmarla en la app',
            isCorrect: true,
            feedback: '¡Correcto! Revisa siempre los detalles antes de confirmar.',
          },
          {
            id: 'b',
            label: 'Ir directo al almacén sin confirmar',
            isCorrect: false,
            feedback: 'Incorrecto. Debes confirmar en la app primero.',
          },
          {
            id: 'c',
            label: 'Esperar a que el cliente te llame',
            isCorrect: false,
            feedback: 'Incorrecto. Confirmas tú en la app, no esperas llamadas.',
          },
        ],
      },
      {
        id: 'q3',
        question: '¿Qué debes hacer el día del servicio antes de ir al almacén?',
        options: [
          {
            id: 'a',
            label: 'Tocar "Voy en camino" en la app',
            isCorrect: true,
            feedback: '¡Correcto! Así el sistema registra que te diriges al almacén.',
          },
          {
            id: 'b',
            label: 'Llamar al almacén para avisar',
            isCorrect: false,
            feedback: 'Incorrecto. El aviso se hace desde la app, no por teléfono.',
          },
          {
            id: 'c',
            label: 'Ir directamente sin avisar',
            isCorrect: false,
            feedback: 'Incorrecto. Siempre debes avisar en la app antes de salir.',
          },
        ],
      },
      {
        id: 'q4',
        question: '¿Dónde pides ayuda si tienes un problema?',
        options: [
          {
            id: 'a',
            label: 'La sección de ayuda en la app (icono ?)',
            isCorrect: true,
            feedback: '¡Correcto! El "?" en la parte superior te conecta con soporte.',
          },
          {
            id: 'b',
            label: 'Cerrar la app y esperar',
            isCorrect: false,
            feedback: 'Incorrecto. Nunca cierres la app sin resolver el problema.',
          },
          {
            id: 'c',
            label: 'Esperar hasta llegar al almacén',
            isCorrect: false,
            feedback: 'Incorrecto. Resuelve las dudas antes de salir.',
          },
        ],
      },
    ],
  },
];
