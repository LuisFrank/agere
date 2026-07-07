import {
  BandInfo,
  BookingDoc,
  GalleryItem,
  NavLink,
  Release,
  SocialLink,
  TourDate,
} from '../models/content.model';

export const NAV_LINKS: NavLink[] = [
  { label: 'Universo', sectionId: 'bio' },
  { label: 'Música', sectionId: 'music' },
  { label: 'Fechas', sectionId: 'tour' },
  { label: 'Galería', sectionId: 'gallery' },
  { label: 'Contacto', sectionId: 'contact' },
];

export const BAND_INFO: BandInfo = {
  name: 'Agere',
  tagline: 'Navegantes de emociones, guardianes de raíces',
  founded: 2021,
  origin: 'Lima, Perú',
  genres: ['Reggae', 'R&B', 'Bossa Nova', 'Landó', 'Funk', 'Soul'],
  bio: [
    'Agere nace en 2021 con la visión de crear un sonido auténtico. Cada integrante aporta su talento y su pasión por la música a un proyecto pensado para explorar y experimentar con distintos estilos.',
    'Mantenemos un compromiso con la autenticidad y la innovación que nos impulsa a compartir nuestra música con el mundo, buscando conectar con audiencias de todas las culturas y generar un impacto positivo a través del arte.',
    'En 2025 salimos a la luz con nuestro primer single, ALUD, disponible en todas las plataformas desde enero. Nuestra búsqueda constante de un sonido propio nos impulsa a seguir explorando, creando y compartiendo música, con la esperanza de inspirar a otros y dejar una huella.',
  ],
  members: [
    { name: 'Frank Florentino', nickname: 'Gorrón', role: 'Guitarra' },
    { name: 'José Miguel Aponte', nickname: 'De Sousa', role: 'Bajo' },
    { name: 'Jose Carbonell', nickname: 'Perro', role: 'Batería' },
    { name: 'Luciano Garrico', nickname: 'Luciano', role: 'Voz' },
    { name: 'Luigui Airos', nickname: 'Luigi', role: 'Viento' },
    { name: 'Juan Sanchez', nickname: 'Teclado', role: 'Voz' },
  ],
};

export const RELEASES: Release[] = [
  {
    title: 'Alud',
    year: 2025,
    kind: 'Single',
    description:
      'Nuestro primer sencillo, disponible desde enero de 2025 en todas las plataformas. Un cruce de reggae, funk y raíz latinoamericana grabado para sanar y explorar nuestras emociones.',
    listenUrl: 'https://open.spotify.com/artist/2E18xJx0WumPB58TCFGrN9',
    texture: 'moss',
    cover: 'assets/photos/gallery-salto.jpg',
  },
  {
    title: 'Próximo sencillo',
    year: 2026,
    kind: 'Single',
    description: 'Seguimos explorando nuevos sonidos. Síguenos en redes para ser el primero en escucharlo.',
    listenUrl: '#',
    texture: 'bark',
    comingSoon: true,
  },
  {
    title: 'Próximo sencillo',
    year: 2026,
    kind: 'Single',
    description: 'Cada canción es una excavación. La siguiente ya está tomando forma en el estudio.',
    listenUrl: '#',
    texture: 'stone',
    comingSoon: true,
  },
];

export const TOUR_DATES: TourDate[] = [];

export const BOOKING_DOCS: BookingDoc[] = [
  {
    label: 'Presskit 2025',
    description: 'Biografía, identidad y contacto en un solo documento.',
    url: 'assets/docs/AGERE-Presskit-2025.pdf',
  },
  {
    label: 'Rider técnico',
    description: 'Requerimientos de sonido y escenario para programar un show.',
    url: 'assets/docs/AGERE-Rider-Tecnico.pdf',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { caption: 'Luigui — el aliento que abre el ritual', image: 'assets/photos/gallery-flauta.jpg' },
  { caption: 'Ofrenda al horizonte', image: 'assets/photos/gallery-ofrenda.jpg' },
  { caption: 'Antes de salir a escena', image: 'assets/photos/gallery-cueva.jpg' },
  { caption: 'La travesía entre rocas', image: 'assets/photos/gallery-travesia.jpg' },
  { caption: 'Pausa en el acantilado', image: 'assets/photos/gallery-acantilado.jpg' },
  { caption: 'Raíces nuevas, la banda', image: 'assets/photos/gallery-banda.jpg' },
  { caption: 'Miradas de frente', image: 'assets/photos/gallery-duo.jpg' },
  { caption: 'Cinco siluetas, una raíz', image: 'assets/photos/gallery-duna.jpg' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'Instagram', url: 'https://www.instagram.com/agere.newroots/', icon: 'instagram' },
  { label: 'Spotify', url: 'https://open.spotify.com/artist/2E18xJx0WumPB58TCFGrN9', icon: 'spotify' },
  { label: 'YouTube', url: 'https://www.youtube.com/@Agere.newroots', icon: 'youtube' },
  { label: 'TikTok', url: 'https://www.tiktok.com/@ageremusica', icon: 'tiktok' },
  { label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61560553165103', icon: 'facebook' },
  { label: 'Correo', url: 'mailto:agereroots.contacto@gmail.com', icon: 'mail' },
];
