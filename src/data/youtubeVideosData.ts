export interface YouTubeVideoItem {
  id: string;
  youtubeId: string;
  title: string;
  url: string;
  category?: 'Video' | 'Canción';
}

/**
 * Extrae el ID de 11 caracteres de cualquier enlace válido de YouTube
 * (watch?v=, youtu.be/, shorts/, embed/, live/).
 */
export function extractYouTubeId(urlOrId: string): string {
  const trimmed = urlOrId.trim();
  const match = trimmed.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  if (match?.[1]) {
    return match[1];
  }
  return trimmed;
}

/**
 * Listado oficial de 25 videos del canal de YouTube de Mauricio El Sibarita.
 */
export const youtubeVideosData: YouTubeVideoItem[] = [
  {
    id: 'yt-01',
    youtubeId: '8_EnbslW3Ag',
    title: 'El mundo en una copa',
    url: 'https://youtu.be/8_EnbslW3Ag?si=QbYD_Pf3AScP2kBT',
  },
  {
    id: 'yt-02',
    youtubeId: 'XarR9mHJC6A',
    title: 'La disminución del consumo del vino en el mundo … ¿qué está pasando? … ¡hablemos claro!',
    url: 'https://youtu.be/XarR9mHJC6A?si=ZOkiAvqJLqtB2OLA',
  },
  {
    id: 'yt-03',
    youtubeId: 'PlhuNm8j3hY',
    title: 'Regiones ideales para producir vinos',
    url: 'https://youtu.be/PlhuNm8j3hY?si=r6Q4KS7nupufcwMF',
  },
  {
    id: 'yt-04',
    youtubeId: 'WivpZOyYSfk',
    title: 'Taponamiento de las botellas de vino',
    url: 'https://youtu.be/WivpZOyYSfk?si=iKicQ0Sme7Uk_OPz',
  },
  {
    id: 'yt-05',
    youtubeId: 'DiD4wpZvBHc',
    title: 'Hablemos de Malbec',
    url: 'https://youtu.be/DiD4wpZvBHc?si=rGVgnPqpROxPlNip',
  },
  {
    id: 'yt-06',
    youtubeId: 'ayGCqT5S_pM',
    title: 'El Lambrusco Grasparrosa Di Castelvetro cultivado y producido en Argentina',
    url: 'https://youtu.be/ayGCqT5S_pM?si=ljbEwmZyvO6rPZ0U',
  },
  {
    id: 'yt-07',
    youtubeId: 'iPgP56fKJ6k',
    title: 'Los aromas del vino',
    url: 'https://youtu.be/iPgP56fKJ6k?si=nuHJ413kIV4JqMnZ',
  },
  {
    id: 'yt-08',
    youtubeId: 'IiRm8ASeS2U',
    title: 'Percepciones organolépticas de vino',
    url: 'https://youtu.be/IiRm8ASeS2U?si=cPQoF_twzrXLwcoR',
  },
  {
    id: 'yt-09',
    youtubeId: 'uaHh0hWp1ww',
    title: 'Temperatura ideal para tomar vino',
    url: 'https://youtu.be/uaHh0hWp1ww?si=QNNE6nxzpnP13gZG',
  },
  {
    id: 'yt-10',
    youtubeId: 'J6O7hjfdEms',
    title: 'Maridaje de la gastronomía colombiana navideña con el vino',
    url: 'https://youtu.be/J6O7hjfdEms?si=KNjlBMzXaI6I1et9',
  },
  {
    id: 'yt-11',
    youtubeId: 'NE7J5Zwy5m8',
    title: 'Vinos espumantes',
    url: 'https://youtu.be/NE7J5Zwy5m8?si=zsx4S8Jn_1ghMYtP',
  },
  {
    id: 'yt-12',
    youtubeId: 'DV9F_prqKdE',
    title: 'Vinos de colores',
    url: 'https://youtu.be/DV9F_prqKdE?si=OTvK-qp4a-6nCk1n',
  },
  {
    id: 'yt-13',
    youtubeId: '4ab31Qylh5g',
    title: '¿Qué vino regalar?',
    url: 'https://youtu.be/4ab31Qylh5g?si=2mNhFLuKPAEYKa6P',
  },
  {
    id: 'yt-14',
    youtubeId: 'dYWfwnI_a50',
    title: 'Obsequiar vinos para sorprender',
    url: 'https://youtu.be/dYWfwnI_a50?si=sxSnhVMf4o_SUwJk',
  },
  {
    id: 'yt-15',
    youtubeId: 'girmgsqVTmc',
    title: 'Consejos para guardar y conservar vinos',
    url: 'https://youtu.be/girmgsqVTmc?si=oun4mL9bh2Cprwx9',
  },
  {
    id: 'yt-16',
    youtubeId: 'whmaonSCtEI',
    title: 'El decantador de vinos y sus usos',
    url: 'https://youtu.be/whmaonSCtEI?si=Yb2MiIpb2rZdpPlC',
  },
  {
    id: 'yt-17',
    youtubeId: 'IBX2I5wCSXI',
    title: 'Vino joven & vino con paso por madera',
    url: 'https://youtu.be/IBX2I5wCSXI?si=d-8MKpY_66fyIHzx',
  },
  {
    id: 'yt-18',
    youtubeId: 'IvA57aqgFRI',
    title: 'Entendamos el maridaje',
    url: 'https://youtu.be/IvA57aqgFRI?si=zl5MY0z3WvAHGyXh',
  },
  {
    id: 'yt-19',
    youtubeId: 'sK9aO9Q3ZHA',
    title: 'Fases de la cata de vinos',
    url: 'https://youtu.be/sK9aO9Q3ZHA?si=h-aid13ChD0o06rO',
  },
  {
    id: 'yt-20',
    youtubeId: '5Od-R2YSK1I',
    title: 'Bebidas a base de vino',
    url: 'https://youtu.be/5Od-R2YSK1I?si=MrG9YB40-cl2HQir',
  },
  {
    id: 'yt-21',
    youtubeId: 'JXTIaUBinWA',
    title: 'De turismo por los viñedos',
    url: 'https://youtube.com/shorts/JXTIaUBinWA?si=OSNu8kuht3Z2uUFC',
  },
  {
    id: 'yt-22',
    youtubeId: 'op-jE7CwOyo',
    title: 'Visitar cavas subterráneas de vinos',
    url: 'https://youtube.com/shorts/op-jE7CwOyo?si=HDuGeG5l-SKXBqgy',
  },
  {
    id: 'yt-23',
    youtubeId: '60h-Rcu9tgM',
    title: 'Entre reinas y viñedos … cómo el reinado de la vendimia potencia y visibiliza el mundo del vino',
    url: 'https://youtu.be/60h-Rcu9tgM',
  },
  {
    id: 'yt-24',
    youtubeId: 'w0xBM6jq9go',
    title: 'La canción de Mauricio El Sibarita',
    url: 'https://youtu.be/w0xBM6jq9go?si=W5GNer-nD7CZDghi',
    category: 'Canción',
  },
  {
    id: 'yt-25',
    youtubeId: 'M5fPvJF_r6w',
    title: 'Conquistando fronteras sibaritas',
    url: 'https://youtube.com/shorts/M5fPvJF_r6w?si=zMzntOom3nU6-iBc',
    category: 'Canción',
  },
];
