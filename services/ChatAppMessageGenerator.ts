import type { IMessageGenerator } from "./interfaces/IMessageGenerator";

const SENDERS = [
  "María",
  "Carlos",
  "Ana",
  "Javi",
  "Lucía",
  "Paco",
  "Marta",
  "Dani",
];

const MESSAGES = [
  "oye tío, quedamos esta noche? estaba pensando ir a cenar algo por el centro, el sitio ese nuevo de ramen que abrieron. avisame cuando puedas 🍜",
  "jajajajaja me acabo de caer en medio de la calle con la bolsa del super, todo el mundo mirándome, quiero morirme 😭😂",
  "perdonaa que no te contesté antes, estaba en una reunión que duró como dos horas más de lo normal, un horror. qué me decías?",
  "buenas!!! cómo estás? hace siglos que no sé nada de ti. el finde que viene hay plan o qué? dime algo",
  "tío te juro que lo que me pasó ayer no me lo había pasado en la vida, te lo cuento luego en persona porque por aquí no lo puedo explicar bien 😂",
  "llego en unos 15 minutillos, aparcar por aquí es un desastre, si queréis pedid ya que yo pillo lo de siempre",
  "oye cuando puedas me mandas el pdf ese del que me hablaste el otro día? es que lo necesito para esta tarde si puede ser",
  "acabo de ver la foto que subiste, estás irreconocible jajaj en plan para bien eh! cuándo fue eso?",
  "mira mira mira lo que me acaba de pasar en el trabajo... el jefe en una reunión delante de todos se ha confundido de nombre y me ha llamado por el nombre de otro. silencio sepulcral 💀",
  "sabes si mañana abre el gimnasio? es que en la app no me deja reservar clase y no sé si es un fallo o es que está cerrado",
  "buenas noches!! espero que hayas podido descansar, que ayer ibas muy liado. mañana si quieres quedamos a comer algo tranquilamente 🌙",
  "ya estoy en casa por fin, qué día más largo. estoy reventado. mañana hablamos con más calma que hoy no puedo ni pensar",
  "enserio no te lo puedes creer... me acabo de enterar de lo de Ana y Pablo. no sé cómo no me lo habías contado antes!!",
  "oye perdona que te moleste, pero sabes si el bar ese del paseo cierra los lunes? es que queremos ir este finde con un par de amigos",
  "te acuerdas del tipo ese del que te hablé el mes pasado? pues resulta que ahora trabaja en la misma empresa que mi primo. el mundo es un pañuelo de verdad",
  "jajaj tío tienes toda la razón, eso mismo le dije yo pero no hay manera. a ver si esta vez hace caso que ya me tiene loco con lo mismo",
  "oye, el sábado es el cumple de Marta, le estamos organizando una sorpresa en casa de Paco. puedes venir? avísame antes del jueves si puedes",
  "me he comprado unas zapatillas nuevas y ya me están haciendo rozadura en el talón, con lo que me costaron. vida 🙃",
  "buenas! perdona por escribir tan tarde, es que he estado todo el día sin batería. mañana te llamo y quedamos para ponernos al día",
  "oye recuérdame que te tenía que devolver dinero de lo de la cena, creo que eran como 14 euros no? dime el número de cuenta cuando puedas",
  "acabo de ver que van a hacer una segunda temporada!!! ya era hora, llevábamos esperando casi dos años. la vemos juntos o qué? 🎉",
  "tío en el super de abajo tienen el pack de cervezas a mitad de precio esta semana. por si a alguien le interesa la info 🍺",
  "me acabo de despertar con dolor de cabeza tremendo, creo que el aire acondicionado de la oficina me tiene frito. a ver si esta tarde mejora",
  "oye nos juntamos este finde para ver el partido? el domingo a las 5. en casa de Carlos hay sitio de sobra y pone él las cañas",
  "ya sé que es tarde para preguntar esto pero... tienes por ahí el número de ese mecánico del que me hablaste? es que el coche me está dando guerra otra vez",
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]!;
}

export class ChatAppMessageGenerator implements IMessageGenerator {
  generate(): { title: string; body: string } {
    return {
      title: pick(SENDERS),
      body: pick(MESSAGES),
    };
  }
}
