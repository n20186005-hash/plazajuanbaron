/**
 * Long-tail topic guides (SEO audit, section IV).
 *
 * Spanish-first practical content that the homepage does not cover in depth:
 * how to get there, opening hours & entry, what to do, and nearby places.
 * Each topic exists in all three site locales under the same slug, so
 * reciprocal hreflang stays valid.
 */

export type TopicFaq = { q: string; a: string };
export type TopicSection = { id: string; heading: string; paragraphs: string[] };
export type TopicContent = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  card: { title: string; excerpt: string };
  sections: TopicSection[];
  faq: TopicFaq[];
};

export const TOPIC_SLUGS = [
  'como-llegar',
  'horarios-y-entrada',
  'que-hacer',
  'lugares-cercanos',
] as const;

export type TopicSlug = (typeof TOPIC_SLUGS)[number];

type TopicLocale = 'es' | 'en' | 'zh';

const esTopics: TopicContent[] = [
  {
    slug: 'como-llegar',
    title: 'Cómo llegar a la Plaza Juan Barón (Santo Domingo) | Dirección y transporte',
    description:
      'Cómo llegar a la Plaza Juan Barón en el Malecón de Santo Domingo: dirección exacta, Plus Code, taxi, transporte público, parking y ruta a pie desde la Ciudad Colonial.',
    h1: 'Cómo llegar a la Plaza Juan Barón',
    intro:
      'La Plaza Juan Barón está en el Paseo Presidente Billini (P.º Pdte. Billini), junto a la Avenida George Washington —el Malecón de Santo Domingo—, en el Distrito Nacional. Esta guía reúne la dirección exacta, las opciones de transporte y los consejos de estacionamiento para llegar sin complicaciones.',
    card: { title: 'Cómo llegar', excerpt: 'Dirección exacta, taxi, transporte público y parking' },
    sections: [
      {
        id: 'direccion',
        heading: 'Dirección exacta y Plus Code',
        paragraphs: [
          'Dirección: F474+RWW, P.º Pdte. Billini, Santo Domingo 10208, Distrito Nacional, República Dominicana. El Plus Code F474+RWW se puede pegar directamente en Google Maps o Waze y lleva exactamente a la entrada de la plaza.',
          'La plaza ocupa la esquina que forma el Paseo Presidente Billini con el paseo marítimo del Malecón, frente al Mar Caribe. Al estar a pie de la costa, es fácil de reconocer por el obelisco pintado y las atracciones que la flanquean.',
        ],
      },
      {
        id: 'taxi-coche',
        heading: 'En taxi o coche',
        paragraphs: [
          'Desde la Ciudad Colonial el trayecto en coche o taxi es corto (unos 5–10 minutos sin tráfico). Las aplicaciones de transporte como Uber y las líneas de taxis locales operan en toda la capital; pide como destino «Plaza Juan Barón, Malecón».',
          'Si conduces, circula por la Avenida George Washington y busca aparcamiento en las calles laterales del Malecón. No hay un aparcamiento exclusivo de gran tamaño dentro de la plaza; revisa la señalización antes de dejar el coche, especialmente por la noche.',
        ],
      },
      {
        id: 'transporte-publico',
        heading: 'Transporte público',
        paragraphs: [
          'Por el Malecón (Avenida George Washington) circulan guaguas y carros públicos que conectan la zona con el centro de la ciudad. Indica al conductor que vas hacia la Plaza Juan Barón o el Obelisco Hembra y pide bajar en la parada más cercana.',
          'El Metro de Santo Domingo no tiene una estación junto a la plaza: la opción más práctica es llegar en metro al punto más cercano de tu ruta y completar el trayecto en taxi o guagua.',
        ],
      },
      {
        id: 'a-pie',
        heading: 'A pie desde la Ciudad Colonial',
        paragraphs: [
          'Desde el Parque Independencia y la Puerta del Conde se puede caminar hasta la plaza en unos 20–30 minutos, combinando calles del casco histórico con el paseo costero. Es un paseo agradable al atardecer, aunque conviene llevar agua y evitar las horas de mayor calor.',
        ],
      },
    ],
    faq: [
      {
        q: '¿Cuál es la dirección exacta de la Plaza Juan Barón?',
        a: 'F474+RWW, P.º Pdte. Billini, Santo Domingo 10208, Distrito Nacional, República Dominicana, junto a la Avenida George Washington (Malecón). El Plus Code F474+RWW lleva directamente a la plaza en Google Maps.',
      },
      {
        q: '¿Hay aparcamiento cerca de la Plaza Juan Barón?',
        a: 'La plaza no cuenta con un aparcamiento exclusivo de gran capacidad. En las calles del entorno del Malecón hay plazas de aparcamiento regulado y zonas de pago; revisa la señalización y no dejes objetos visibles en el coche.',
      },
      {
        q: '¿Se puede llegar en metro?',
        a: 'No hay ninguna estación de metro junto a la plaza. La forma más práctica de llegar es en taxi, vehículo de aplicación o en las guaguas que circulan por el Malecón.',
      },
      {
        q: '¿Cuánto se tarda desde la Ciudad Colonial?',
        a: 'En coche o taxi, unos 5–10 minutos según el tráfico. A pie desde el Parque Independencia se tarda entre 20 y 30 minutos por un paseo costero agradable.',
      },
      {
        q: '¿Es fácil llegar de noche?',
        a: 'Sí: la zona es la más animada por la tarde y noche, está iluminada y suele haber movimiento de gente y tráfico en el Malecón. Aun así, usa las aplicaciones de transporte para volver al hotel y guarda las precauciones habituales de cualquier gran ciudad.',
      },
    ],
  },
  {
    slug: 'horarios-y-entrada',
    title: 'Horarios y entrada de la Plaza Juan Barón | ¿Es gratis y cuándo conviene ir?',
    description:
      'Horarios de la Plaza Juan Barón en Santo Domingo: la plaza es un espacio público de entrada gratuita; los puestos de comida y los juegos mecánicos se activan desde media tarde hasta la medianoche.',
    h1: 'Horarios y entrada de la Plaza Juan Barón',
    intro:
      'La Plaza Juan Barón es un espacio público junto al Malecón de Santo Domingo: el acceso es libre y gratuito y no existe un horario de entrada fijo. Lo que sí cambia según la hora es el ambiente y la oferta de los puestos de comida y atracciones. Aquí tienes lo que se sabe y cómo planificar tu visita.',
    card: { title: 'Horarios y entrada', excerpt: 'Gratis, sin horario fijo: cuándo ir y qué esperar' },
    sections: [
      {
        id: 'entrada-gratis',
        heading: '¿La entrada es gratuita?',
        paragraphs: [
          'Sí. La plaza es un parque público urbano administrado por el ayuntamiento del Distrito Nacional y su visita es gratuita durante todo el año, igual que el paseo marítimo que la rodea. Solo se pagan los servicios opcionales: comida, bebida, karts o juegos mecánicos.',
        ],
      },
      {
        id: 'horario-real',
        heading: '¿Qué horario tiene realmente la plaza?',
        paragraphs: [
          'Al ser un espacio público abierto, la plaza no tiene una puerta ni un horario de entrada único. Los puestos de comida, kioscos y juegos mecánicos que la animan funcionan de forma privada y suelen activarse desde media tarde (alrededor de las 16:00) hasta la medianoche, aunque cada concesionario fija su propio horario y puede variar según el día de la semana y la temporada.',
        ],
      },
      {
        id: 'mejor-momento',
        heading: 'El mejor momento para visitar',
        paragraphs: [
          'El atardecer es el momento estrella: la luz sobre el Mar Caribe es espectacular y hacia las 17:30–18:00 la plaza empieza a llenarse. Si prefieres tranquilidad, la mañana y el mediodía son más despejados, pero con la mayoría de puestos cerrados.',
        ],
      },
      {
        id: 'afluencia',
        heading: 'Días de más afluencia',
        paragraphs: [
          'Fines de semana, días festivos y las fechas de carnaval y fin de año concentran la mayor afluencia, con ferias y actividades extra. Si viajas en esas fechas, llega temprano para encontrar sitio en los puestos y mejores ángulos para las fotos.',
        ],
      },
    ],
    faq: [
      {
        q: '¿Es gratuita la entrada a la Plaza Juan Barón?',
        a: 'Sí, el acceso a la plaza es libre y gratuito todo el año. Solo se pagan los consumos y atracciones opcionales, como la comida de los puestos o los juegos mecánicos.',
      },
      {
        q: '¿A qué hora abre la Plaza Juan Barón?',
        a: 'No tiene un horario de apertura fijo: es un espacio público abierto. El ambiente comercial y las atracciones se activan desde media tarde, aproximadamente a partir de las 16:00, hasta la medianoche.',
      },
      {
        q: '¿Abren los juegos mecánicos todos los días?',
        a: 'No necesariamente. Los juegos y kioscos los gestionan concesionarios privados y su funcionamiento depende del día, la temporada y el clima; los fines de semana y fechas festivas suele haber más atracciones operativas.',
      },
      {
        q: '¿Cuál es la mejor hora para ir?',
        a: 'Al final de la tarde: así ves el atardecer sobre el mar y te quedas a cenar en los puestos cuando la plaza está en su mejor momento.',
      },
      {
        q: '¿Se puede visitar de madrugada?',
        a: 'Al ser un espacio público no hay barreras de acceso, pero de madrugada la mayoría de puestos están cerrados y hay menos movimiento. Planifica la visita por la tarde o la noche.',
      },
      {
        q: '¿Los horarios cambian en festivos?',
        a: 'En festivos, carnaval y fin de año suele haber más puestos y actividades abiertos, y también más gente. Los horarios exactos los decide cada concesionario.',
      },
    ],
  },
  {
    slug: 'que-hacer',
    title: 'Qué hacer en la Plaza Juan Barón | Atardeceres, comida y familia en Santo Domingo',
    description:
      'Qué hacer en la Plaza Juan Barón: ver el atardecer sobre el Mar Caribe, probar la comida callejera dominicana, disfrutar de los juegos mecánicos y pasear por el Malecón de Santo Domingo.',
    h1: 'Qué hacer en la Plaza Juan Barón',
    intro:
      'La Plaza Juan Barón es uno de los puntos más animados del Malecón de Santo Domingo: mezcla vistas al Mar Caribe, comida callejera, feria y vida local. Esta guía reúne las mejores cosas que hacer en la plaza y alrededores, con consejos prácticos para sacarle partido a la visita.',
    card: { title: 'Qué hacer', excerpt: 'Atardecer, comida callejera, feria y paseo junto al mar' },
    sections: [
      {
        id: 'atardecer',
        heading: 'Ver el atardecer sobre el Mar Caribe',
        paragraphs: [
          'La puesta de sol es el gran espectáculo de la plaza: el sol cae sobre el mar y tiñe de naranja el Malecón. Llega unos 30–45 minutos antes del ocaso para conseguir un buen sitio en la baranda del paseo o en la zona verde junto a la orilla.',
        ],
      },
      {
        id: 'comida',
        heading: 'Probar la comida callejera dominicana',
        paragraphs: [
          'Los puestos de la plaza y del Malecón sirven empanadas, chimichurris, pescado frito, helados y bebidas frías. Es una forma económica y auténtica de cenar como un local; elige puestos con movimiento y pide la comida recién hecha.',
        ],
      },
      {
        id: 'feria',
        heading: 'Juegos mecánicos, karts y feria',
        paragraphs: [
          'En la zona de feria hay rueda de la fortuna, montañas rusas infantiles, karts y atracciones para todas las edades, especialmente activas los fines de semana y por la noche. Los precios se pagan por atracción y no hace falta entrada general.',
        ],
      },
      {
        id: 'pasear',
        heading: 'Pasear, correr y pedalear por el Malecón',
        paragraphs: [
          'El paseo marítimo que rodea la plaza es ideal para caminar, patinar o montar en bici con vistas al mar. También hay zonas verdes con columpios frente a la costa y rincones tranquilos para sentarse a escuchar las olas.',
        ],
      },
      {
        id: 'fotografia',
        heading: 'Fotografía de día y de noche',
        paragraphs: [
          'De día destacan las palmeras, las olas rompiendo en el rompeolas y el obelisco pintado; de noche, la plaza iluminada, la feria encendida y las vistas del Malecón. Un trípode pequeño o apoyar el móvil en la baranda ayuda con las fotos nocturnas.',
        ],
      },
    ],
    faq: [
      {
        q: '¿Qué se puede comer en la Plaza Juan Barón?',
        a: 'Comida callejera dominicana: empanadas, chimichurris, pescado y mariscos fritos, y también helados y bebidas. Hay puestos dentro de la plaza y restaurantes a lo largo del Malecón.',
      },
      {
        q: '¿Hay cosas que hacer con niños?',
        a: 'Sí: juegos mecánicos, karts y espacios abiertos para correr. La feria suele estar más activa por la tarde y noche, y la orilla no es apta para el baño, así que vigila a los niños junto al rompeolas.',
      },
      {
        q: '¿Se puede nadar en la Plaza Juan Barón?',
        a: 'No. La orilla de esta zona del Malecón es rocosa y no es una playa de baño; es un lugar para pasear y contemplar el mar. Para bañarse hay playas a una distancia en coche de la ciudad.',
      },
      {
        q: '¿Cuánto tiempo se necesita para la visita?',
        a: 'Entre 1 y 3 horas es lo habitual: un paseo, el atardecer y una cena en los puestos. Si añades la feria o un recorrido por el Malecón, calcula media tarde completa.',
      },
      {
        q: '¿Hay actividades por la noche?',
        a: 'Sí, la noche es el mejor momento: puestos abiertos, feria iluminada, música y familias paseando. Es también la hora con más ambiente del Malecón en esta zona.',
      },
      {
        q: '¿La plaza es segura por la noche?',
        a: 'Es una zona concurrida y vigilada en sus horas de mayor afluencia. Aun así, aplican las precauciones de cualquier gran ciudad: cuida tus pertenencias, evita lucir objetos de valor y usa transporte de aplicación para volver.',
      },
    ],
  },
  {
    slug: 'lugares-cercanos',
    title: 'Lugares cercanos a la Plaza Juan Barón | Malecón, Obelisco y Ciudad Colonial',
    description:
      'Qué ver cerca de la Plaza Juan Barón: el Obelisco Hembra, la Plaza Güibia, el monumento a Fray Antón de Montesinos, el Malecón de Santo Domingo y la Ciudad Colonial de la UNESCO.',
    h1: 'Lugares cercanos a la Plaza Juan Barón',
    intro:
      'La Plaza Juan Barón está en pleno Malecón de Santo Domingo, así que es un buen punto de partida para recorrer los monumentos y espacios públicos de la costa y del casco histórico. Estos son los lugares más interesantes a poca distancia.',
    card: { title: 'Lugares cercanos', excerpt: 'Malecón, Obelisco Hembra y Ciudad Colonial' },
    sections: [
      {
        id: 'obelisco-hembra',
        heading: 'Obelisco Hembra',
        paragraphs: [
          'A un paso de la plaza se alza el Obelisco Hembra, un obelisco cubierto de murales que rinde homenaje a las hermanas Mirabal y a otros episodios de la historia dominicana. Es uno de los puntos de referencia del Malecón y una parada casi obligada para las fotos.',
        ],
      },
      {
        id: 'guibia-montesinos',
        heading: 'Plaza Güibia y monumento a Fray Antón de Montesinos',
        paragraphs: [
          'Siguiendo el Malecón se llegan en pocos minutos la Plaza Güibia —con su mirador sobre el mar— y el monumento a Fray Antón de Montesinos, símbolo de la defensa de los pueblos originarios. Ambos se combinan bien en un mismo paseo costero.',
        ],
      },
      {
        id: 'malecon',
        heading: 'Malecón de Santo Domingo',
        paragraphs: [
          'La Avenida George Washington es el gran paseo marítimo de la capital: kilómetros junto al mar con monumentos, esculturas, kioscos y atardeceres. Caminar un tramo al caer la tarde es la mejor forma de sentir la ciudad.',
        ],
      },
      {
        id: 'ciudad-colonial',
        heading: 'Ciudad Colonial (Patrimonio de la UNESCO)',
        paragraphs: [
          'A un corto trayecto en coche —o a pie en 20–30 minutos— está la Ciudad Colonial, la primera ciudad europea de América: calles empedradas, la Catedral Primada, el Alcázar de Colón y plazas del siglo XVI declaradas Patrimonio Mundial por la UNESCO.',
        ],
      },
      {
        id: 'independencia',
        heading: 'Parque Independencia y Puerta del Conde',
        paragraphs: [
          'En el extremo del paseo hacia el casco histórico, el Parque Independencia y la Puerta del Conde conmemoran la independencia dominicana de 1844 y son la puerta de entrada tradicional a la Zona Colonial.',
        ],
      },
    ],
    faq: [
      {
        q: '¿Qué puedo ver cerca de la Plaza Juan Barón?',
        a: 'El Obelisco Hembra, la Plaza Güibia, el monumento a Fray Antón de Montesinos, el Malecón de Santo Domingo y, a un corto trayecto, la Ciudad Colonial declarada Patrimonio de la Humanidad por la UNESCO.',
      },
      {
        q: '¿A qué distancia está la Ciudad Colonial?',
        a: 'En coche o taxi, unos 5–10 minutos; a pie desde el Parque Independencia, entre 20 y 30 minutos por un paseo que combina el casco histórico con el Malecón.',
      },
      {
        q: '¿Hay playas cerca de la plaza?',
        a: 'La orilla junto a la plaza es rocosa y no es apta para el baño. Las playas más cercanas para nadar están a una distancia en coche de la ciudad, por lo que conviene planificar esa visita por separado.',
      },
      {
        q: '¿Se pueden combinar varios lugares en un solo día?',
        a: 'Sí. Un día típico empieza en la Ciudad Colonial por la mañana, sigue por el Parque Independencia y termina en la Plaza Juan Barón al atardecer, cenando en los puestos del Malecón.',
      },
      {
        q: '¿Dónde hacer buenas fotos en la zona?',
        a: 'En la baranda del paseo de la plaza al atardecer, junto al Obelisco Hembra pintado y en el mirador de la Plaza Güibia; de noche, la feria iluminada de la plaza es el mejor fondo.',
      },
    ],
  },
];

const enTopics: TopicContent[] = [
  {
    slug: 'como-llegar',
    title: 'How to Get to Plaza Juan Barón (Santo Domingo) | Address & Transport',
    description:
      'How to get to Plaza Juan Barón on the Malecón of Santo Domingo: exact address, Plus Code, taxi, public transport, parking and a walking route from the Colonial City.',
    h1: 'How to Get to Plaza Juan Barón',
    intro:
      'Plaza Juan Barón sits on Paseo Presidente Billini (P.º Pdte. Billini), right beside Avenida George Washington — Santo Domingo\'s Malecón seafront — in the Distrito Nacional. This guide covers the exact address, transport options and parking tips so you can arrive without hassle.',
    card: { title: 'How to get there', excerpt: 'Exact address, taxi, public transport and parking' },
    sections: [
      {
        id: 'direccion',
        heading: 'Exact address and Plus Code',
        paragraphs: [
          'Address: F474+RWW, P.º Pdte. Billini, Santo Domingo 10208, Distrito Nacional, Dominican Republic. The Plus Code F474+RWW can be pasted directly into Google Maps or Waze and takes you exactly to the plaza entrance.',
          'The plaza occupies the corner where Paseo Presidente Billini meets the Malecón seafront promenade, facing the Caribbean Sea. Being right on the coast, it is easy to spot thanks to the painted obelisk and the fairground rides beside it.',
        ],
      },
      {
        id: 'taxi-coche',
        heading: 'By taxi or car',
        paragraphs: [
          'From the Colonial City the ride by car or taxi is short (about 5–10 minutes without traffic). Ride-hailing apps such as Uber and local taxi lines operate across the capital; set your destination to "Plaza Juan Barón, Malecón".',
          'If you drive, take Avenida George Washington and look for parking on the side streets around the Malecón. There is no large dedicated car park inside the plaza; check signage before leaving your car, especially at night.',
        ],
      },
      {
        id: 'transporte-publico',
        heading: 'Public transport',
        paragraphs: [
          'Guaguas and public carros run along the Malecón (Avenida George Washington) connecting this stretch with downtown. Tell the driver you are heading to Plaza Juan Barón or the Obelisco Hembra and ask for the closest stop.',
          'Santo Domingo\'s Metro has no station next to the plaza: the most practical option is to take the metro to the nearest point on your route and finish the trip by taxi or guagua.',
        ],
      },
      {
        id: 'a-pie',
        heading: 'On foot from the Colonial City',
        paragraphs: [
          'From Parque Independencia and the Puerta del Conde you can walk to the plaza in about 20–30 minutes, combining historic-centre streets with the coastal promenade. It is a pleasant walk at sunset, but bring water and avoid the hottest hours.',
        ],
      },
    ],
    faq: [
      {
        q: 'What is the exact address of Plaza Juan Barón?',
        a: 'F474+RWW, P.º Pdte. Billini, Santo Domingo 10208, Distrito Nacional, Dominican Republic, beside Avenida George Washington (the Malecón). The Plus Code F474+RWW takes you straight to the plaza in Google Maps.',
      },
      {
        q: 'Is there parking near Plaza Juan Barón?',
        a: 'The plaza has no large dedicated car park of its own. Around the Malecón you will find metered bays and paid lots; check the signage and do not leave valuables visible in the car.',
      },
      {
        q: 'Can you get there by metro?',
        a: 'There is no metro station next to the plaza. The most practical way to arrive is by taxi, ride-hailing app or the guaguas that run along the Malecón.',
      },
      {
        q: 'How long does it take from the Colonial City?',
        a: 'By car or taxi, about 5–10 minutes depending on traffic. On foot from Parque Independencia it takes 20–30 minutes along a pleasant coastal walk.',
      },
      {
        q: 'Is it easy to get there at night?',
        a: 'Yes: the area is at its liveliest in the late afternoon and evening, it is lit up and there is usually footfall and traffic on the Malecón. Still, use ride-hailing apps to return to your hotel and take the normal precautions of any big city.',
      },
    ],
  },
  {
    slug: 'horarios-y-entrada',
    title: 'Plaza Juan Barón Hours & Entry | Is It Free and When Should You Go?',
    description:
      'Hours of Plaza Juan Barón in Santo Domingo: the plaza is a free public space; food stalls and amusement rides come alive from mid-afternoon until around midnight.',
    h1: 'Plaza Juan Barón Hours & Entry',
    intro:
      'Plaza Juan Barón is a public space on the Malecón of Santo Domingo: access is free and there is no fixed admission schedule. What changes with the time of day is the atmosphere and the offer of food stalls and rides. Here is what is known and how to plan your visit.',
    card: { title: 'Hours & entry', excerpt: 'Free, no fixed hours: when to go and what to expect' },
    sections: [
      {
        id: 'entrada-gratis',
        heading: 'Is entry free?',
        paragraphs: [
          'Yes. The plaza is a public urban park managed by the Distrito National city government and visiting is free all year round, just like the seafront promenade around it. You only pay for optional services: food, drinks, go-karts or amusement rides.',
        ],
      },
      {
        id: 'horario-real',
        heading: 'What are the plaza\'s real opening hours?',
        paragraphs: [
          'Because it is an open public space, the plaza has no gate and no single admission schedule. The food stalls, kiosks and amusement rides that bring it to life are privately run and usually start up from mid-afternoon (around 16:00) until about midnight, although each concessionaire sets its own hours and they can vary by day of the week and season.',
        ],
      },
      {
        id: 'mejor-momento',
        heading: 'The best time to visit',
        paragraphs: [
          'Sunset is the star moment: the light over the Caribbean Sea is spectacular and around 17:30–18:00 the plaza starts filling up. If you prefer it quiet, mornings and midday are calmer, but most stalls are closed.',
        ],
      },
      {
        id: 'afluencia',
        heading: 'Busiest days',
        paragraphs: [
          'Weekends, public holidays and the Carnival and New Year season draw the biggest crowds, with extra fairs and activities. If you travel at those times, arrive early to get a spot at the stalls and the best photo angles.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is entry to Plaza Juan Barón free?',
        a: 'Yes, access to the plaza is free all year round. You only pay for optional purchases and attractions, such as food from the stalls or the amusement rides.',
      },
      {
        q: 'What time does Plaza Juan Barón open?',
        a: 'It has no fixed opening time: it is an open public space. The commercial buzz and the rides start from mid-afternoon, roughly from 16:00 until around midnight.',
      },
      {
        q: 'Are the amusement rides open every day?',
        a: 'Not necessarily. The rides and kiosks are run by private concessionaires and whether they operate depends on the day, the season and the weather; weekends and holidays usually have more attractions running.',
      },
      {
        q: 'What is the best time to go?',
        a: 'Late afternoon: you catch the sunset over the sea and stay for dinner at the stalls while the plaza is at its best.',
      },
      {
        q: 'Can you visit in the small hours?',
        a: 'As a public space there are no access barriers, but in the early morning most stalls are closed and the area is quiet. Plan your visit for the afternoon or evening.',
      },
      {
        q: 'Do the hours change on holidays?',
        a: 'On holidays, Carnival and New Year there are usually more stalls and activities open, and bigger crowds too. Exact hours are decided by each concessionaire.',
      },
    ],
  },
  {
    slug: 'que-hacer',
    title: 'What to Do at Plaza Juan Barón | Sunsets, Food & Family Fun in Santo Domingo',
    description:
      'What to do at Plaza Juan Barón: watch the sunset over the Caribbean Sea, try Dominican street food, enjoy the amusement rides and stroll along the Malecón of Santo Domingo.',
    h1: 'What to Do at Plaza Juan Barón',
    intro:
      'Plaza Juan Barón is one of the liveliest spots on the Malecón of Santo Domingo: it mixes Caribbean sea views, street food, a small fair and local life. This guide gathers the best things to do in and around the plaza, with practical tips to make the most of your visit.',
    card: { title: 'What to do', excerpt: 'Sunsets, street food, fairground rides and a seafront stroll' },
    sections: [
      {
        id: 'atardecer',
        heading: 'Watch the sunset over the Caribbean Sea',
        paragraphs: [
          'The sunset is the plaza\'s great show: the sun drops over the sea and paints the Malecón orange. Arrive 30–45 minutes before dusk to get a good spot on the promenade railing or on the green area by the shore.',
        ],
      },
      {
        id: 'comida',
        heading: 'Try Dominican street food',
        paragraphs: [
          'Stalls at the plaza and along the Malecón serve empanadas, chimichurris burgers, fried fish, ice cream and cold drinks. It is an inexpensive, authentic way to eat like a local; choose busy stalls and ask for food made fresh.',
        ],
      },
      {
        id: 'feria',
        heading: 'Amusement rides, go-karts and the fair',
        paragraphs: [
          'The fairground area has a Ferris wheel, children\'s roller coasters, go-karts and rides for all ages, busiest at weekends and at night. Prices are paid per ride and no general admission ticket is needed.',
        ],
      },
      {
        id: 'pasear',
        heading: 'Walk, jog and pedal along the Malecón',
        paragraphs: [
          'The seafront promenade around the plaza is perfect for walking, skating or cycling with sea views. There are also green areas with swings facing the coast and quiet corners to sit and listen to the waves.',
        ],
      },
      {
        id: 'fotografia',
        heading: 'Photography by day and night',
        paragraphs: [
          'By day, highlights include the palm trees, waves breaking on the breakwater and the painted obelisk; at night, the lit-up plaza, the glowing fair and the Malecón views. A small tripod or resting your phone on the railing helps with night shots.',
        ],
      },
    ],
    faq: [
      {
        q: 'What can you eat at Plaza Juan Barón?',
        a: 'Dominican street food: empanadas, chimichurris, fried fish and seafood, plus ice cream and drinks. There are stalls inside the plaza and restaurants along the Malecón.',
      },
      {
        q: 'Is there anything to do with kids?',
        a: 'Yes: amusement rides, go-karts and open spaces to run around. The fair is usually liveliest in the late afternoon and evening, and the shore is not suitable for swimming, so keep an eye on children near the breakwater.',
      },
      {
        q: 'Can you swim at Plaza Juan Barón?',
        a: 'No. The shoreline in this part of the Malecón is rocky and not a swimming beach; it is a place to stroll and watch the sea. For swimming there are beaches a drive away from the city.',
      },
      {
        q: 'How much time does a visit take?',
        a: 'Between 1 and 3 hours is typical: a stroll, the sunset and dinner at the stalls. If you add the fair or a longer Malecón walk, plan for half an afternoon.',
      },
      {
        q: 'Are there things to do at night?',
        a: 'Yes, night is the best moment: open stalls, the illuminated fair, music and families strolling. It is also the liveliest time on this stretch of the Malecón.',
      },
      {
        q: 'Is the plaza safe at night?',
        a: 'It is a busy, well-attended area during peak hours. Still, the usual big-city precautions apply: watch your belongings, avoid flashing valuables and use ride-hailing apps to get back.',
      },
    ],
  },
  {
    slug: 'lugares-cercanos',
    title: 'Places Near Plaza Juan Barón | Malecón, Obelisk & Colonial City',
    description:
      'What to see near Plaza Juan Barón: the Obelisco Hembra, Plaza Güibia, the Fray Antón de Montesinos monument, the Malecón of Santo Domingo and the UNESCO Colonial City.',
    h1: 'Places Near Plaza Juan Barón',
    intro:
      'Plaza Juan Barón sits in the middle of the Malecón of Santo Domingo, which makes it a great starting point for exploring the coastal monuments and public spaces, plus the historic centre. These are the most interesting places within easy reach.',
    card: { title: 'Nearby places', excerpt: 'Malecón, Obelisco Hembra and the Colonial City' },
    sections: [
      {
        id: 'obelisco-hembra',
        heading: 'Obelisco Hembra',
        paragraphs: [
          'A step away from the plaza stands the Obelisco Hembra, an obelisk covered in murals honouring the Mirabal sisters and other chapters of Dominican history. It is one of the Malecón\'s reference points and a nearly obligatory photo stop.',
        ],
      },
      {
        id: 'guibia-montesinos',
        heading: 'Plaza Güibia and the Fray Antón de Montesinos monument',
        paragraphs: [
          'A few minutes along the Malecón you reach Plaza Güibia — with its lookout over the sea — and the monument to Fray Antón de Montesinos, a symbol of the defence of the island\'s indigenous peoples. Both combine well in one coastal walk.',
        ],
      },
      {
        id: 'malecon',
        heading: 'Malecón of Santo Domingo',
        paragraphs: [
          'Avenida George Washington is the capital\'s great seafront promenade: kilometres by the sea with monuments, sculptures, kiosks and sunsets. Walking a stretch at dusk is the best way to feel the city.',
        ],
      },
      {
        id: 'ciudad-colonial',
        heading: 'Colonial City (UNESCO World Heritage)',
        paragraphs: [
          'A short drive away — or a 20–30 minute walk — is the Colonial City, the first European city in the Americas: cobblestone streets, the Primada Cathedral, the Alcázar de Colón and 16th-century squares declared World Heritage by UNESCO.',
        ],
      },
      {
        id: 'independencia',
        heading: 'Parque Independencia and Puerta del Conde',
        paragraphs: [
          'At the edge of the historic centre, Parque Independencia and the Puerta del Conde commemorate Dominican independence in 1844 and are the traditional gateway to the Zona Colonial.',
        ],
      },
    ],
    faq: [
      {
        q: 'What can I see near Plaza Juan Barón?',
        a: 'The Obelisco Hembra, Plaza Güibia, the Fray Antón de Montesinos monument, the Malecón of Santo Domingo and, a short ride away, the UNESCO World Heritage Colonial City.',
      },
      {
        q: 'How far is the Colonial City?',
        a: 'By car or taxi, about 5–10 minutes; on foot from Parque Independencia, 20–30 minutes along a walk that combines the historic centre with the Malecón.',
      },
      {
        q: 'Are there beaches near the plaza?',
        a: 'The shoreline next to the plaza is rocky and not suitable for swimming. The nearest beaches for swimming are a drive away from the city, so plan that visit separately.',
      },
      {
        q: 'Can several places be combined in one day?',
        a: 'Yes. A typical day starts in the Colonial City in the morning, continues through Parque Independencia and ends at Plaza Juan Barón at sunset, with dinner at the Malecón stalls.',
      },
      {
        q: 'Where are the best photo spots nearby?',
        a: 'On the plaza\'s promenade railing at sunset, next to the painted Obelisco Hembra and at the Plaza Güibia lookout; at night, the plaza\'s illuminated fair makes the best backdrop.',
      },
    ],
  },
];

const zhTopics: TopicContent[] = [
  {
    slug: 'como-llegar',
    title: 'Plaza Juan Barón 怎么去（圣多明戈）｜地址与交通指南',
    description:
      '如何前往圣多明戈 Malecón 海滨大道上的 Plaza Juan Barón：精确地址、Plus Code、出租车、公共交通、停车与从殖民老城步行路线。',
    h1: 'Plaza Juan Barón（胡安·巴隆广场）怎么去',
    intro:
      'Plaza Juan Barón 位于 Paseo Presidente Billini（P.º Pdte. Billini），紧邻圣多明戈的滨海大道乔治·华盛顿大道（Malecón），属于国家区。本页汇总精确地址、交通方式与停车建议，帮你顺利抵达。',
    card: { title: '交通指南', excerpt: '精确地址、出租车、公共交通与停车' },
    sections: [
      {
        id: 'direccion',
        heading: '精确地址与 Plus Code',
        paragraphs: [
          '地址：F474+RWW, P.º Pdte. Billini, Santo Domingo 10208, Distrito Nacional, 多米尼加共和国。把 Plus Code「F474+RWW」直接粘贴到 Google Maps 或 Waze，即可精确导航到广场入口。',
          '广场位于 Paseo Presidente Billini 与滨海步道交界、正对加勒比海的位置，靠海一侧很容易辨认：彩绘方尖碑和游乐设施就在旁边。',
        ],
      },
      {
        id: 'taxi-coche',
        heading: '出租车或自驾',
        paragraphs: [
          '从殖民老城（Ciudad Colonial）乘车约 5–10 分钟（不堵车时）。Uber 等打车软件和本地出租车覆盖全城，目的地可设为「Plaza Juan Barón, Malecón」。',
          '自驾可沿乔治·华盛顿大道行驶，在 Malecón 附近的横向街道寻找停车位。广场内部没有大型专属停车场，停车前请看清标志，夜间尤其注意。',
        ],
      },
      {
        id: 'transporte-publico',
        heading: '公共交通',
        paragraphs: [
          'Malecón 沿线有 guagua 和公共小车（carros públicos）连接市中心。告诉司机你要去 Plaza Juan Barón 或 Obelisco Hembra，在最近的站点下车即可。',
          '圣多明戈地铁在广场附近没有站点：最实用的做法是乘地铁到离目的地最近的站，再打车或换乘小巴完成最后一程。',
        ],
      },
      {
        id: 'a-pie',
        heading: '从殖民老城步行前往',
        paragraphs: [
          '从独立公园（Parque Independencia）和 Conde 门步行到广场约 20–30 分钟，一路会经过老城街巷和滨海步道。傍晚步行非常惬意，但建议带水并避开正午高温。',
        ],
      },
    ],
    faq: [
      {
        q: 'Plaza Juan Barón 的精确地址是什么？',
        a: 'F474+RWW, P.º Pdte. Billini, Santo Domingo 10208, Distrito Nacional, 多米尼加共和国，紧邻乔治·华盛顿大道（Malecón）。Plus Code「F474+RWW」可在 Google Maps 直接导航到广场。',
      },
      {
        q: '广场附近有停车场吗？',
        a: '广场内部没有大型专属停车场。Malecón 周边街道有计时车位和收费停车场；停车前注意路标，也不要在车内放置显眼财物。',
      },
      {
        q: '可以坐地铁到吗？',
        a: '广场附近没有地铁站。最实用的方式是出租车、打车软件，或乘坐沿 Malecón 行驶的小巴/公共小车。',
      },
      {
        q: '从殖民老城过去要多久？',
        a: '乘车约 5–10 分钟（视交通而定）；从独立公园步行约 20–30 分钟，沿海步道风景不错。',
      },
      {
        q: '晚上好到达吗？',
        a: '可以：傍晚到夜间是这片区域最热闹的时候，照明充足，Malecón 沿线人流和车流都不少。返回酒店仍建议使用打车软件，并保持大城市的一般安全习惯。',
      },
    ],
  },
  {
    slug: 'horarios-y-entrada',
    title: 'Plaza Juan Barón 开放时间与门票｜免费吗、什么时候去最好',
    description:
      '圣多明戈 Plaza Juan Barón 的开放时间：广场是免费开放的公共空间；美食摊位与游乐设施通常从下午到午夜运转，无固定入场时间。',
    h1: 'Plaza Juan Barón 开放时间与门票',
    intro:
      'Plaza Juan Barón 是圣多明戈 Malecón 海滨的公共空间：免费出入、没有固定的入场时间。随时间变化的是氛围和小吃摊、游乐设施的营业状态。本页汇总已知信息，帮你安排游览时间。',
    card: { title: '开放时间与门票', excerpt: '免费、无固定时间：什么时候去、能期待什么' },
    sections: [
      {
        id: 'entrada-gratis',
        heading: '门票是免费的吗？',
        paragraphs: [
          '是的。广场是由国家区市政府管理的城市公园，全年免费开放，周边的海滨步道同样免费。只有餐饮、卡丁车或游乐设施等可选消费需要付费。',
        ],
      },
      {
        id: 'horario-real',
        heading: '广场到底几点开放？',
        paragraphs: [
          '作为开放的公共空间，广场没有大门也没有统一的入场时间。让它热闹起来的小吃摊、售货亭和游乐设施由私人经营，通常从下午（约 16:00）一直运转到午夜左右，但每个摊主的营业时间不同，会随星期与季节变化。',
        ],
      },
      {
        id: 'mejor-momento',
        heading: '最佳游览时间',
        paragraphs: [
          '日落时分最精彩：加勒比海上的光线非常美，17:30–18:00 左右广场开始热闹。如果偏好清静，上午和中午人少，但大部分摊位还没开。',
        ],
      },
      {
        id: 'afluencia',
        heading: '人流高峰日',
        paragraphs: [
          '周末、节假日以及狂欢节和跨年期间人流量最大，还会有额外的集市和活动。如果在这些日子前往，建议早点到，方便找到摊位座位和拍照角度。',
        ],
      },
    ],
    faq: [
      {
        q: 'Plaza Juan Barón 门票免费吗？',
        a: '免费。广场全年免费开放，只需为可选消费付费，例如摊位美食或游乐设施。',
      },
      {
        q: '广场几点开门？',
        a: '没有固定开门时间：它是开放的公共空间。商业氛围和游乐设施从下午（约 16:00）活跃到午夜左右。',
      },
      {
        q: '游乐设施每天都开吗？',
        a: '不一定。游乐设施和摊位由私人经营，是否营业取决于星期、季节和天气；周末和节假日通常开放得更多。',
      },
      {
        q: '几点去最好？',
        a: '傍晚时分：既可以看到海上日落，又能在广场状态最好的时候留下来吃晚饭。',
      },
      {
        q: '深夜可以进去吗？',
        a: '作为公共空间没有出入限制，但深夜大部分摊位已关门、人流稀少，建议把游览安排在下午或晚上。',
      },
      {
        q: '节假日时间会变吗？',
        a: '节假日、狂欢节和跨年期间通常有更多摊位和活动开放，人也更多；具体时间由各摊主自行决定。',
      },
    ],
  },
  {
    slug: 'que-hacer',
    title: 'Plaza Juan Barón 玩什么｜圣多明戈的日落、美食与亲子去处',
    description:
      'Plaza Juan Barón 玩什么：看加勒比海日落、品尝多米尼加街头美食、体验游乐设施，以及漫步圣多明戈 Malecón 海滨大道。',
    h1: 'Plaza Juan Barón 玩什么',
    intro:
      'Plaza Juan Barón 是圣多明戈 Malecón 沿线最热闹的地点之一：海景、街头美食、小型游乐场和本地生活交织在一起。本页汇总广场及周边最值得做的事，并附实用建议。',
    card: { title: '游玩指南', excerpt: '日落、街头美食、游乐设施与海滨漫步' },
    sections: [
      {
        id: 'atardecer',
        heading: '看加勒比海日落',
        paragraphs: [
          '日落是广场的重头戏：太阳落入海面，把 Malecón 染成橙色。建议在日落前 30–45 分钟到达，占好海滨步道栏杆旁或岸边绿地的好位置。',
        ],
      },
      {
        id: 'comida',
        heading: '品尝多米尼加街头美食',
        paragraphs: [
          '广场和 Malecón 沿线的摊位供应 empanadas 炸饺、chimichurris 汉堡、炸鱼、冰淇淋和冷饮。这是像本地人一样解决晚餐的经济方式：选人气旺的摊位，并要求现做。',
        ],
      },
      {
        id: 'feria',
        heading: '游乐设施、卡丁车与小型游乐场',
        paragraphs: [
          '游乐区有摩天轮、儿童过山车、卡丁车和适合各年龄段的设施，周末和夜间最热闹。按项目单独付费，不需要购买通用门票。',
        ],
      },
      {
        id: 'pasear',
        heading: '在 Malecón 散步、跑步和骑行',
        paragraphs: [
          '广场周边的海滨步道适合散步、滑轮和骑行，一路都是海景。还有面向大海的绿地和秋千，以及适合安静坐下来听海的角落。',
        ],
      },
      {
        id: 'fotografia',
        heading: '白天与夜间摄影',
        paragraphs: [
          '白天值得拍棕榈树、拍打在防波堤上的海浪和彩绘方尖碑；夜里则是灯火通明的广场、游乐场和 Malecón 夜景。拍夜景时带个小三脚架，或把手机架在步道栏杆上。',
        ],
      },
    ],
    faq: [
      {
        q: '在 Plaza Juan Barón 可以吃什么？',
        a: '多米尼加街头美食：empanadas、chimichurris、炸鱼和海鲜，还有冰淇淋和饮品。广场内有摊位，Malecón 沿线也有餐厅。',
      },
      {
        q: '适合带孩子去吗？',
        a: '适合：有游乐设施、卡丁车和开阔的场地可以跑动。游乐场在傍晚和夜间最活跃；海边不能游泳，请在防波堤附近看护好孩子。',
      },
      {
        q: '可以在广场边游泳吗？',
        a: '不可以。这一段 Malecón 的岸边是礁石，不是泳滩；这里是散步看海的地方。想游泳需要开车到市外的海滩。',
      },
      {
        q: '游览需要多长时间？',
        a: '通常 1–3 小时：散步、看日落、在摊位吃晚饭。如果再加上游乐场或沿 Malecón 长走，请预留半个下午。',
      },
      {
        q: '晚上有什么活动？',
        a: '有，夜晚是最好的时段：摊位营业、游乐场亮灯、有音乐也有散步的家庭，这也是这一段 Malecón 最有氛围的时候。',
      },
      {
        q: '晚上去安全吗？',
        a: '高峰时段人流密集、相对安全。但仍需遵守大城市的一般注意事项：看好随身物品、避免炫耀贵重物品，返程使用打车软件。',
      },
    ],
  },
  {
    slug: 'lugares-cercanos',
    title: 'Plaza Juan Barón 周边景点｜Malecón、方尖碑与殖民老城',
    description:
      'Plaza Juan Barón 附近有什么：Obelisco Hembra 方尖碑、Plaza Güibia、Fray Antón de Montesinos 纪念碑、圣多明戈 Malecón 与 UNESCO 殖民老城。',
    h1: 'Plaza Juan Barón 周边景点',
    intro:
      'Plaza Juan Barón 正处于圣多明戈 Malecón 的中心地段，是游览海岸地标、公共空间和老城的好起点。以下是距离不远、最值得顺路一看的地点。',
    card: { title: '周边景点', excerpt: 'Malecón、Obelisco Hembra 与殖民老城' },
    sections: [
      {
        id: 'obelisco-hembra',
        heading: 'Obelisco Hembra 方尖碑',
        paragraphs: [
          '离广场几步之遥就是 Obelisco Hembra：碑身布满壁画，致敬米拉巴尔姐妹和多米尼加历史的其他篇章。它是 Malecón 的地标之一，几乎是必拍的打卡点。',
        ],
      },
      {
        id: 'guibia-montesinos',
        heading: 'Plaza Güibia 与 Fray Antón de Montesinos 纪念碑',
        paragraphs: [
          '沿 Malecón 步行几分钟可达 Plaza Güibia（有面向大海的观景平台）和纪念保护原住民的 Fray Antón de Montesinos 纪念碑，两处适合安排在同一段海滨漫步中。',
        ],
      },
      {
        id: 'malecon',
        heading: '圣多明戈 Malecón 海滨大道',
        paragraphs: [
          '乔治·华盛顿大道是首都最重要的滨海大道：数公里长的海岸线上分布着纪念碑、雕塑、售货亭和日落景致。傍晚走上一段，是感受这座城市的最好方式。',
        ],
      },
      {
        id: 'ciudad-colonial',
        heading: '殖民老城（UNESCO 世界遗产）',
        paragraphs: [
          '乘车几分钟（或步行 20–30 分钟）即可到达美洲第一座欧洲城市——殖民老城：石板街道、主教座堂、哥伦布城堡（Alcázar de Colón）和 16 世纪的广场群，已被列入 UNESCO 世界遗产。',
        ],
      },
      {
        id: 'independencia',
        heading: '独立公园与 Conde 门',
        paragraphs: [
          '在老城一端，独立公园（Parque Independencia）与 Conde 门纪念 1844 年多米尼加独立，是进入殖民区的传统门户。',
        ],
      },
    ],
    faq: [
      {
        q: 'Plaza Juan Barón 附近可以看什么？',
        a: 'Obelisco Hembra 方尖碑、Plaza Güibia、Fray Antón de Montesinos 纪念碑、圣多明戈 Malecón，以及车程不远的 UNESCO 世界遗产殖民老城。',
      },
      {
        q: '殖民老城离广场多远？',
        a: '乘车约 5–10 分钟；从独立公园步行 20–30 分钟，沿途串联老城与 Malecón。',
      },
      {
        q: '广场附近有海滩吗？',
        a: '广场旁的岸边是礁石，不适合下水。适合游泳的最近海滩在市区以外、需要开车前往，建议单独安排行程。',
      },
      {
        q: '一天内可以串联多个景点吗？',
        a: '可以。典型的一日路线：上午逛殖民老城，中午经过独立公园，傍晚到 Plaza Juan Barón 看日落并在 Malecón 摊位吃晚饭。',
      },
      {
        q: '这一带哪里适合拍照？',
        a: '傍晚的广场步道栏杆边、彩绘的 Obelisco Hembra 旁和 Plaza Güibia 观景平台都很出片；夜里广场亮灯的游乐场则是最佳背景。',
      },
    ],
  },
];

const TOPICS: Record<TopicLocale, TopicContent[]> = {
  es: esTopics,
  en: enTopics,
  zh: zhTopics,
};

export function getTopic(locale: string, slug: string): TopicContent | undefined {
  const list = TOPICS[locale as TopicLocale];
  return list?.find((t) => t.slug === slug);
}

export function getTopicList(locale: string): TopicContent[] {
  return TOPICS[locale as TopicLocale] || TOPICS.es;
}
