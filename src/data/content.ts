// Contenido de la portada. Lo marcado // EJEMPLO se sustituye por el dato real de Claudia.

export type SpecialtyId = "manual" | "cronico" | "invasiva" | "ejercicio";

export const specialties: { id: SpecialtyId; name: string; what: string; forWho: string }[] = [
  {
    id: "manual",
    name: "Terapia manual",
    what: "Con las manos valoro y trato articulaciones, músculos y fascia: suelto lo que está bloqueado y devuelvo el movimiento que has perdido.",
    forWho: "Contracturas, cervicales, lumbalgias, hombros rígidos, dolor de mandíbula.",
  },
  {
    id: "cronico",
    name: "Dolor crónico",
    what: "Cuando el dolor dura meses, aliviarlo un día no basta. Buscamos de dónde viene, lo tratamos y aprendes a manejarlo para que deje de mandar en tu día a día.",
    forWho: "Dolor de espalda o cuello que vuelve una y otra vez, dolor que no termina de irse.",
  },
  {
    id: "invasiva",
    name: "Fisioterapia invasiva",
    what: "Electropunción: una aguja muy fina y una corriente suave llegan justo al músculo o al nervio que da el problema. Preciso, rápido y siempre explicado antes.",
    forWho: "Puntos gatillo, tendinopatías, dolor que no responde al tratamiento manual.",
  },
  {
    id: "ejercicio",
    name: "Ejercicio terapéutico",
    what: "En el gimnasio de la consulta aprendes los ejercicios que necesitas y a hacerlos bien. Así sigues mejorando en casa, entre sesión y sesión.",
    forWho: "Recuperar fuerza tras una lesión, prevenir recaídas, volver a moverte con confianza.",
  },
];

export const alsoTreat = [
  "Fisioterapia traumatológica",
  "Mandíbula y ATM",
  "Rehabilitación tras un ictus",
  "Fisioterapia para personas mayores",
  "Pérdida de movilidad",
  "Contracturas",
];

/** Zonas del mapa corporal "¿Dónde te duele?". x/y en % sobre la silueta (viewBox 200×440, brazos abiertos 9°). */
export const zones: { id: string; label: string; x: number; y: number; behind: string; how: string; uses: SpecialtyId[] }[] = [
  { id: "mandibula", label: "Mandíbula", x: 56, y: 12.2, behind: "Bruxismo, chasquidos al abrir la boca, tensión que sube a la cabeza.", how: "Terapia manual de la articulación y de los músculos de la masticación, y ejercicios de control para casa.", uses: ["manual", "ejercicio"] },
  { id: "cervical", label: "Cuello", x: 50, y: 15.9, behind: "Contracturas, rigidez al girar la cabeza, dolor que baja al brazo.", how: "Terapia manual para recuperar movilidad y, si hay puntos gatillo, electropunción. Luego, ejercicios de postura y fuerza.", uses: ["manual", "invasiva", "ejercicio"] },
  { id: "hombro", label: "Hombro", x: 31, y: 21.6, behind: "Tendinopatías, hombro rígido, dolor al levantar el brazo.", how: "Movilización manual, electropunción en el tendón o el músculo implicado y ejercicio progresivo para recuperar fuerza.", uses: ["manual", "invasiva", "ejercicio"] },
  { id: "dorsal", label: "Espalda alta", x: 50, y: 28, behind: "Tensión entre los omoplatos, dolor al respirar hondo, horas de ordenador.", how: "Terapia manual de la columna y las costillas, y ejercicios para que la postura no vuelva a cargarte.", uses: ["manual", "ejercicio"] },
  { id: "codo", label: "Codo y muñeca", x: 17.4, y: 40.8, behind: "Epicondilitis, sobrecarga por trabajo manual o deporte.", how: "Electropunción en la zona sobrecargada, terapia manual y ejercicio para que el tendón aguante la carga.", uses: ["invasiva", "manual", "ejercicio"] },
  { id: "lumbar", label: "Lumbar", x: 50, y: 44, behind: "Lumbalgia, ciática, dolor que dura meses o vuelve cada poco.", how: "Valoración a fondo, terapia manual, electropunción si hace falta y un plan de ejercicio para que no vuelva.", uses: ["cronico", "manual", "invasiva", "ejercicio"] },
  { id: "cadera", label: "Cadera", x: 35.5, y: 52, behind: "Dolor al caminar o al subir escaleras, rigidez por la mañana.", how: "Movilización manual de la articulación y fortalecimiento de glúteos y piernas en el gimnasio.", uses: ["manual", "ejercicio"] },
  { id: "rodilla", label: "Rodilla", x: 42.3, y: 73, behind: "Lesiones, postoperatorio, dolor al bajar escaleras.", how: "Ejercicio terapéutico progresivo, terapia manual y electropunción en los tejidos que dan dolor.", uses: ["ejercicio", "manual", "invasiva"] },
  { id: "tobillo", label: "Tobillo y pie", x: 44, y: 91.4, behind: "Esguinces que no terminan de curar, fascitis plantar.", how: "Terapia manual, electropunción en la fascia o el músculo y ejercicios de equilibrio y fuerza.", uses: ["manual", "invasiva", "ejercicio"] },
];

export const steps = [
  { title: "Valoración", text: "La primera sesión empieza por entender qué te pasa: cómo empezó, qué lo empeora y cómo te mueves. Sales sabiendo qué tienes y qué vamos a hacer." },
  { title: "Tratamiento", text: "Terapia manual, electropunción o lo que tu caso necesite. Antes de cada técnica te explico qué es y por qué la uso." },
  { title: "Ejercicio en el gimnasio", text: "En el gimnasio de la consulta practicamos tus ejercicios hasta que los haces bien. Es lo que hace que el resultado dure." },
  { title: "Autonomía en casa", text: "Te llevas tu plan de ejercicios para casa y lo vamos ajustando. El objetivo es que no me necesites." },
];

/** Plan de ejemplo que aparece en la "pizarra" del paso 4. */
export const homePlan = [
  // EJEMPLO
  "Movilidad de cadera · 2 × 10",
  "Puente de glúteo · 3 × 12",
  "Plancha lateral · 3 × 20 s",
  "Sentadilla a la silla · 3 × 10",
  "Caminar 20 min",
];

export const modalities = {
  consulta: {
    label: "En la consulta",
    price: "45 €", // EJEMPLO
    duration: "sesión de 50 min", // EJEMPLO
    includes: ["Valoración completa", "Terapia manual y electropunción", "Ejercicio en el gimnasio de la consulta", "Plan de ejercicios para casa"],
    bestFor: "Lesiones, dolor crónico o de espalda, deportistas y cualquiera que pueda desplazarse.",
    extra: "Bono de 5 sesiones: 200 €", // EJEMPLO
  },
  domicilio: {
    label: "A domicilio",
    price: "55 €", // EJEMPLO
    duration: "sesión de 50 min", // EJEMPLO
    includes: ["Valoración en tu casa", "Terapia manual", "Ejercicio adaptado a tu casa y tu material", "Pautas para la familia o el cuidador"],
    bestFor: "Personas mayores, rehabilitación tras un ictus, movilidad reducida o postoperatorios.",
    extra: "Sin coste de desplazamiento dentro de la zona", // EJEMPLO
  },
};

/** true cuando las opiniones sean reales y Claudia tenga permiso de los pacientes. Mientras sea false,
 *  la sección solo se muestra en la demo (site.fictitious) y desaparece al publicar. */
export const reviewsVerified = false;

export const reviews = [
  // EJEMPLO: sustituir por opiniones reales (con permiso) de Google o de sus pacientes
  { name: "Marta G.", text: "Llevaba dos años con dolor lumbar y pensaba que era lo que me tocaba. Claudia me explicó qué pasaba y con los ejercicios del gimnasio por fin hago vida normal." },
  { name: "Javier R.", text: "Viene a casa a tratar a mi padre después del ictus. Su paciencia y su buen humor se notan: mi padre la espera toda la semana." },
  { name: "Elena P.", text: "La electropunción me daba respeto, pero me lo explicó todo antes y fue mucho más fácil de lo que pensaba. El hombro, mucho mejor." },
  { name: "Carlos D.", text: "Profesional de verdad: no se limita a darte un masaje, te enseña a cuidarte. Y siempre con una sonrisa." },
];

export const faq = [
  { q: "¿Necesito receta o informe médico?", a: "No. Puedes venir directamente. Si tienes informes o pruebas (radiografías, resonancias), tráelos a la primera sesión: me ayudan a valorar mejor." },
  { q: "¿Cuánto dura una sesión?", a: "Unos 50 minutos. La primera incluye la valoración, así que la aprovechamos entera para entender qué te pasa y empezar a tratarlo." },
  { q: "¿Qué tengo que llevar?", a: "Ropa cómoda con la que puedas moverte y, si los tienes, tus informes médicos. Del resto me encargo yo." },
  { q: "¿Vas a domicilio a mi zona?", a: "Atiendo en La Laguna, Santa Cruz, Tegueste y El Rosario. Si vives cerca pero fuera de esa zona, escríbeme y lo vemos." }, // EJEMPLO: zona
  { q: "¿Cómo se paga?", a: "En efectivo, con tarjeta o por Bizum al terminar la sesión. Si lo necesitas, te hago factura para tu seguro." }, // EJEMPLO
  { q: "¿Cada cuánto tengo que venir?", a: "Depende de tu caso. Al principio suele ser una vez por semana y, según mejoras, más espaciado. Siempre con un plan claro desde la primera sesión." },
];
