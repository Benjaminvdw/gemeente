import floraHollandImg from '../assets/aalsmeer-floraholland.jpg'
import fortKudelstaartImg from '../assets/aalsmeer-fort-kudelstaart.jpg'
import historischeTuinImg from '../assets/aalsmeer-historische-tuin.jpg'
import westeinderplassenImg from '../assets/aalsmeer-westeinderplassen.jpg'
import type {
  AgendaItem,
  DirectoryCategory,
  FaqItem,
  InfoDialogContent,
  InfoDialogId,
  NewsArticle,
  PageId,
  ProjectItem,
  ProjectKern,
  SearchEntry,
  TopTask,
} from '../types'

export const MEDIA = {
  westeinderplassen: westeinderplassenImg,
  floraHolland: floraHollandImg,
  historischeTuin: historischeTuinImg,
  fortKudelstaart: fortKudelstaartImg,
} as const

export const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Start' },
  { id: 'inwoners', label: 'Inwoners' },
  { id: 'ondernemers', label: 'Ondernemers' },
  { id: 'bestuur', label: 'Bestuur' },
  { id: 'projecten', label: 'Projecten & Wijken' },
  { id: 'contact', label: 'Contact' },
]

export const QUICK_CHIPS: { label: string; page: PageId }[] = [
  { label: 'Paspoort', page: 'paspoort' },
  { label: 'Afspraak maken', page: 'afspraak' },
  { label: 'Melding openbare ruimte', page: 'melding' },
  { label: 'Afvalkalender', page: 'inwoners' },
]

export const SEARCH_INDEX: SearchEntry[] = [
  {
    title: 'Paspoort aanvragen (kosten, meenemen, spoed)',
    category: 'Inwoners',
    page: 'paspoort',
  },
  {
    title: 'Afspraak maken in het raadhuis (Raadhuisplein 1)',
    category: 'Direct regelen',
    page: 'afspraak',
  },
  {
    title: 'Melding openbare ruimte (straatverlichting, afval, tegels)',
    category: 'Melden',
    page: 'melding',
  },
  {
    title: 'Verhuizing doorgeven in Aalsmeer of Kudelstaart',
    category: 'Inwoners',
    page: 'inwoners',
  },
  {
    title: 'Afvalkalender & Milieustraat openingstijden',
    category: 'Inwoners',
    page: 'inwoners',
  },
  {
    title: 'Omgevingsvergunning & Ondernemen in de sierteelt',
    category: 'Ondernemers',
    page: 'ondernemers',
  },
  {
    title: 'Gemeenteraad, College & Officiële bekendmakingen',
    category: 'Bestuur',
    page: 'bestuur',
  },
  {
    title: 'Projecten Westeinderplassen, Kudelstaart & N196',
    category: 'Projecten',
    page: 'projecten',
  },
  {
    title: 'Contact, telefoonnummer 0297 38 75 75 & openingstijden',
    category: 'Contact',
    page: 'contact',
  },
]

export const TOP_TASKS: TopTask[] = [
  {
    id: 'paspoort',
    title: 'Paspoort of ID-kaart',
    description: 'Aanvragen, kosten bekijken en direct afspraak inplannen.',
    page: 'paspoort',
    tone: 'magenta',
    icon: 'id-card',
  },
  {
    id: 'afspraak',
    title: 'Afspraak maken',
    description: 'Kom op afspraak langs in het raadhuis op Raadhuisplein 1.',
    page: 'afspraak',
    tone: 'magenta',
    icon: 'calendar',
  },
  {
    id: 'verhuizen',
    title: 'Verhuizen doorgeven',
    description: 'Geef uw nieuwe adres in Aalsmeer of Kudelstaart door met DigiD.',
    page: 'inwoners',
    tone: 'blue',
    icon: 'home',
  },
  {
    id: 'melding',
    title: 'Melding openbare ruimte',
    description: 'Meld kapotte straatverlichting, losse tegels of zwerfafval.',
    page: 'melding',
    tone: 'blue',
    icon: 'alert',
  },
  {
    id: 'afval',
    title: 'Afval & milieustraat',
    description: 'Bekijk uw afvalkalender, grofvuil ophalen en openingstijden.',
    page: 'inwoners',
    tone: 'green',
    icon: 'trash',
  },
  {
    id: 'vergunningen',
    title: 'Bouwen & vergunningen',
    description: 'Omgevingsvergunning checken, verbouwen of evenement aanvragen.',
    page: 'ondernemers',
    tone: 'green',
    icon: 'building',
  },
  {
    id: 'rijbewijs',
    title: 'Rijbewijs aanvragen',
    description: 'Verlengen of categorie toevoegen (ook online via RDW mogelijk).',
    page: 'afspraak',
    tone: 'magenta',
    icon: 'driver-license',
  },
  {
    id: 'belastingen',
    title: 'Gemeentelijke belastingen',
    description: 'WOZ-waarde inzien, automatische incasso of kwijtschelding.',
    page: 'inwoners',
    tone: 'blue',
    icon: 'tax',
  },
]

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'wandelroute',
    date: '12 dec 2026',
    category: 'Wijken & Groen',
    title: 'Nieuwe groene wandelroute verbindt Aalsmeer-Oost met de Westeinderplassen',
    excerpt:
      'Bewoners dachten mee over extra bomen, zitbanken en veilige oversteekplaatsen.',
    image: historischeTuinImg,
    imageAlt:
      'Historische Tuin Aalsmeer met glazen kas en Korenmolen De Leeuw',
    page: 'projecten',
  },
  {
    id: 'subsidie-cultuur',
    date: '9 dec 2026',
    category: 'Cultuur & Evenementen',
    title: 'Subsidie voor lokale cultuur- en bloemenevenementen 2027 geopend',
    excerpt:
      'Verenigingen in Aalsmeer en Kudelstaart kunnen tot 1 februari aanvragen indienen.',
    image: fortKudelstaartImg,
    imageAlt: 'Fort bij Kudelstaart en boten aan het water in de avondzon',
    page: 'ondernemers',
  },
]

export const AGENDA_ITEMS: AgendaItem[] = [
  {
    id: 'raad',
    day: '17',
    month: 'dec',
    title: 'Gemeenteraadsvergadering',
    meta: '20:00 uur · Raadzaal & livestream',
  },
  {
    id: 'kudelstaart',
    day: '21',
    month: 'dec',
    title: 'Inloopavond Kudelstaart Centrum',
    meta: "19:30 uur · Dorpshuis 't Podium",
  },
  {
    id: 'flower-festival',
    day: '19',
    month: 'jun',
    title: 'Aalsmeer Flower Festival',
    meta: 'Historische Tuin & Pracht & Praam',
  },
]

export const INWONERS_DIRECTORY: DirectoryCategory[] = [
  {
    id: 'documenten',
    title: 'Paspoort, ID & Rijbewijs',
    links: [
      { label: 'Paspoort aanvragen', page: 'paspoort' },
      { label: 'Nederlandse identiteitskaart', page: 'paspoort' },
      { label: 'Rijbewijs verlengen', page: 'afspraak' },
      { label: 'Uittreksel BRP aanvragen', page: 'afspraak' },
    ],
  },
  {
    id: 'verhuizen',
    title: 'Verhuizen & Wonen',
    links: [
      { label: 'Verhuizing doorgeven (DigiD)', page: 'afspraak' },
      { label: 'Woningbouwprojecten Aalsmeer', page: 'projecten' },
      { label: 'Verbouwen & Omgevingsvergunning', page: 'ondernemers' },
      { label: 'Starterlening & duurzaam wonen', page: 'contact' },
    ],
  },
  {
    id: 'afval',
    title: 'Afval, Groen & Openbare Ruimte',
    links: [
      { label: 'Melding openbare ruimte doen', page: 'melding' },
      { label: 'Afvalkalender op postcode', page: 'contact' },
      { label: 'Milieustraat & grofvuil', page: 'contact' },
      { label: 'Westeinderplassen & ligplaatsen', page: 'projecten' },
    ],
  },
  {
    id: 'zorg',
    title: 'Zorg, Jeugd & Inkomen',
    links: [
      { label: 'Sociaal Loket Aalsmeer', page: 'contact' },
      { label: 'Wmo-ondersteuning aanvragen', page: 'contact' },
      { label: 'Bijstand & geldzorgen', page: 'contact' },
      { label: 'Jeugdhulp & onderwijs', page: 'contact' },
    ],
  },
  {
    id: 'belastingen',
    title: 'Belastingen & Parkeren',
    links: [
      { label: 'WOZ-waarde & aanslag bekijken', page: 'contact' },
      { label: 'Kwijtschelding aanvragen', page: 'contact' },
      { label: 'Parkeervergunning Centrum', page: 'afspraak' },
      { label: 'Gehandicaptenparkeerkaart', page: 'afspraak' },
    ],
  },
  {
    id: 'levensgebeurtenissen',
    title: 'Levensgebeurtenissen',
    links: [
      { label: 'Geboorte aangeven', page: 'afspraak' },
      { label: 'Trouwen in het Raadhuis of Watertoren', page: 'afspraak' },
      { label: 'Overlijden melden', page: 'contact' },
      { label: 'VOG aanvragen', page: 'afspraak' },
    ],
  },
]

export const ONDERNEMERS_DIRECTORY: DirectoryCategory[] = [
  {
    id: 'vergunningen',
    title: 'Vergunningen & Vestigen',
    links: [
      { label: 'Omgevingsvergunning aanvragen (eHerkenning)' },
      { label: 'Evenementenvergunning (o.a. Feestweek / water)' },
      { label: 'Horeca- en terrasvergunning' },
      { label: 'Bedrijventerreinen Green Park Aalsmeer' },
    ],
  },
  {
    id: 'sierteelt',
    title: 'Sierteelt & Innovatie',
    links: [
      { label: 'Samenwerking Royal FloraHolland' },
      { label: 'Duurzame energietransitie in de glastuinbouw' },
      { label: 'Huisvesting internationale medewerkers' },
      { label: 'Logistiek & bereikbaarheid N196 / N201' },
    ],
  },
  {
    id: 'ondernemersloket',
    title: 'Ondernemersloket',
    links: [
      { label: 'Direct contact met accountmanager bedrijven', page: 'contact' },
      { label: 'Bedrijveninvesteringszone (BIZ)' },
      { label: 'Subsidies verduurzaming MKB' },
      { label: 'Inkoop & aanbestedingen gemeente' },
    ],
  },
]

export const BESTUUR_DIRECTORY: DirectoryCategory[] = [
  {
    id: 'gemeenteraad',
    title: 'Gemeenteraad',
    links: [
      { label: 'Raadsvergaderingen live kijken & agenda' },
      { label: 'Inspreken tijdens een vergadering' },
      { label: 'Fracties en raadsleden' },
      { label: 'Griffie contacteren', page: 'contact' },
    ],
  },
  {
    id: 'college',
    title: 'College van B&W',
    links: [
      { label: 'Burgemeester en wethouders (portefeuilles)' },
      { label: 'Besluitenlijsten wekelijks inzien' },
      { label: 'Coalitieakkoord & begroting' },
      { label: 'Samenwerking Amstelland-Meerlanden' },
    ],
  },
  {
    id: 'openbaarheid',
    title: 'Openbaarheid & Meedoen',
    links: [
      { label: 'Officiële bekendmakingen (Overheid.nl)' },
      { label: 'Woo-verzoek (Wet open overheid) indienen' },
      { label: 'Bezwaar of klacht indienen', page: 'contact' },
      { label: 'Werken bij de gemeente Aalsmeer' },
    ],
  },
]

export const PROJECT_FILTERS: { id: ProjectKern; label: string }[] = [
  { id: 'alle', label: 'Alle kernen' },
  { id: 'centrum', label: 'Aalsmeer-Centrum' },
  { id: 'kudelstaart', label: 'Kudelstaart' },
  { id: 'water', label: 'Westeinderplassen' },
  { id: 'oosteinde', label: 'Oosteinde' },
]

export const PROJECTS: ProjectItem[] = [
  {
    id: 'westeinder',
    kern: 'water',
    kernLabel: 'Westeinderplassen',
    title: 'Recreatievisie & Waterkwaliteit',
    description:
      'Verbetering van wandeloevers bij de Watertoren, natuurlijke rietkragen en duurzame aanlegplaatsen voor elektrische boten.',
    status: 'In uitvoering',
    image: westeinderplassenImg,
    imageAlt: 'Uitzicht over de Westeinderplassen en de Watertoren van Aalsmeer',
  },
  {
    id: 'dorpshart-kudelstaart',
    kern: 'kudelstaart',
    kernLabel: 'Kudelstaart',
    title: 'Versterking Dorpshart Kudelstaart',
    description:
      'Meer groen, veilige fietsverbindingen en vernieuwing rond het winkelcentrum en Fort bij Kudelstaart.',
    status: 'Inspraak geopend',
    image: fortKudelstaartImg,
    imageAlt: 'Fort bij Kudelstaart aan het water in de avondzon',
  },
  {
    id: 'n196-zijdstraat',
    kern: 'centrum',
    kernLabel: 'Aalsmeer-Centrum',
    title: 'Herinrichting N196 & Zijdstraat',
    description:
      'Vlottere doorstroming, nieuwe groene middenberm en gastvrij winkelen in het historische dorpscentrum.',
    status: 'Werkzaamheden actief',
    image: historischeTuinImg,
    imageAlt: 'Historische Tuin en groen in Aalsmeer-Centrum',
  },
  {
    id: 'oosteinde-wonen',
    kern: 'oosteinde',
    kernLabel: 'Oosteinde',
    title: 'Nieuwe Woningen & Klimaatadaptatie',
    description:
      'Betaalbare woningen gecombineerd met extra waterberging en bloemrijke wijkparken nabij Royal FloraHolland.',
    status: 'Ontwerpfase',
    image: floraHollandImg,
    imageAlt: 'Sierteelt en omgeving nabij Royal FloraHolland in Aalsmeer',
  },
]

export const PASPOORT_FAQS: FaqItem[] = [
  {
    id: 'kinderen',
    question: 'Paspoort voor kinderen tot 18 jaar',
    answer:
      'Het kind moet zelf meekomen naar de afspraak. Daarnaast is schriftelijke toestemming én een geldig identiteitsbewijs nodig van beide ouders of gezaghouders. Een kinderpaspoort is 5 jaar geldig.',
  },
  {
    id: 'spoed',
    question: 'Spoedaanvraag (volgende werkdag klaar)',
    answer:
      'Heeft u uw paspoort snel nodig? Als u vóór 14:00 uur een spoedaanvraag doet, ligt het paspoort meestal de volgende werkdag klaar. De extra spoedkosten bedragen € 60,30.',
  },
  {
    id: 'kwijt',
    question: 'Paspoort kwijt of gestolen',
    answer:
      'U hoeft geen aangifte bij de politie te doen. U meldt de vermissing direct online met DigiD of tijdens uw afspraak in het raadhuis om misbruik te voorkomen.',
  },
]

export const AFSPRAAK_PRODUCTS: string[] = [
  'Paspoort aanvragen (1 persoon)',
  'Nederlandse identiteitskaart aanvragen',
  'Rijbewijs aanvragen of verlengen',
  'Verhuizing of eerste inschrijving uit buitenland',
  'Document ophalen (paspoort / ID / rijbewijs)',
]

export const AFSPRAAK_SLOTS: string[] = [
  'Di 15 dec · 09:30',
  'Di 15 dec · 11:15',
  'Wo 16 dec · 14:00',
  'Wo 16 dec · 18:30 (avond)',
  'Do 17 dec · 10:00',
  'Vr 18 dec · 09:00',
]

export const MELDING_CATEGORIES: string[] = [
  'Straatverlichting kapot',
  'Losse stoeptegel of gat in de weg',
  'Zwerfafval of volle afvalcontainer',
  'Groen, bomen of waterkant / Westeinderplassen',
  'Verkeersbord of onveilige situatie',
]

export const MELDING_KERNEN: string[] = [
  'Aalsmeer-Centrum',
  'Kudelstaart',
  'Aalsmeer-Oost / Oosteinde',
  'Hornmeer / Stommeer',
  'Westeinderplassen / Uiterweg',
]

export const INFO_DIALOGS: Record<InfoDialogId, InfoDialogContent> = {
  'lees-voor': {
    kicker: 'Toegankelijkheid · Voorleesfunctie',
    title: 'Lees voor (ReadSpeaker)',
    paragraphs: [
      'Gemeente Aalsmeer maakt informatie voor iedereen begrijpelijk en toegankelijk. Met de voorleesfunctie kunt u iedere pagina op aalsmeer.nl laten voorlezen.',
      'Alle teksten zijn geschreven op taalniveau B1 en volledig te bedienen met het toetsenbord en schermlezers.',
    ],
    highlight: 'Tip: gebruik de Tab-toets om direct naar de hoofdinhoud te springen.',
  },
  english: {
    kicker: 'International Residents & Businesses',
    title: 'Welcome to Municipality of Aalsmeer',
    paragraphs: [
      'Are you moving to Aalsmeer, Kudelstaart, or Oosteinde from abroad, or doing business near Royal FloraHolland? You can register your first address, apply for municipal services, or schedule an appointment at Raadhuisplein 1.',
      'For assistance in English, call +31 297 38 75 75 (Mon–Thu 08:30–17:00, Fri 08:30–12:30) or visit our Town Hall by appointment.',
    ],
    highlight: 'Town Hall address: Raadhuisplein 1, 1431 EH Aalsmeer.',
  },
  toegankelijkheid: {
    kicker: 'Digitoegankelijk · Overheid',
    title: 'Toegankelijkheidsverklaring (WCAG 2.1 AA)',
    paragraphs: [
      'Gemeente Aalsmeer wil dat iedereen deze website goed kan gebruiken. Deze website is opgebouwd volgens de Nederlandse richtlijnen van het NL Design System en voldoet aan WCAG 2.1 niveau AA.',
      'Komt u toch een toegankelijkheidsprobleem tegen? Neem contact op via 0297 38 75 75 of info@aalsmeer.nl.',
    ],
  },
  privacy: {
    kicker: 'AVG · Persoonsgegevens',
    title: 'Privacyverklaring Gemeente Aalsmeer',
    paragraphs: [
      'Gemeente Aalsmeer gaat zorgvuldig om met uw persoonsgegevens en houdt zich aan de Algemene Verordening Gegevensbescherming (AVG).',
      'Gegevens die u invult voor een afspraak of melding worden uitsluitend gebruikt voor de afhandeling van uw aanvraag.',
    ],
  },
  cookies: {
    kicker: 'Websitebeleid',
    title: 'Cookies & Proclaimer',
    paragraphs: [
      'Op deze website staan standaard alleen noodzakelijke functionele cookies actief. Wij plaatsen geen advertentie- of trackingcookies.',
      'Gemeente Aalsmeer is verantwoordelijk voor de inhoud van deze website en streeft naar actuele en juiste informatie.',
    ],
  },
}
