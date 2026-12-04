const publicFile = (path) => `${import.meta.env.BASE_URL}${path}`;
const eventStart = '2027-02-26T20:00:00-03:00';

export const invitation = {
  names: ['Paula', 'Luis'],
  start: eventStart,
  end: '2027-02-27T03:00:00-03:00',
  timeZone: 'America/Argentina/Buenos_Aires',
  ceremony: {
    at: eventStart,
    venue: 'Parroquia San Gabriel de la Dolorosa',
    address: 'Gaspar Campos 759, Vicente López',
    mapUrl: 'https://www.google.com/maps/place/Parroquia+San+Gabriel,+Vicente+L%C3%B3pez+Buenos+Aires+AR,+Gaspar+Campos+759,+B1638+ARM/data=!4m2!3m1!1s0x95bcb6b20e45e311:0xd8e9df4896f52335!18m1!1e1?utm_source=mstt_1&entry=gps&coh=192189&g_ep=CAESBzI2LjQ3LjAYACDXggMqaSwxMDA4MjY0NzksMTAwODQwMDQ1LDEwMDc5NDUwNiw5NDIwNzM5NCw5NDIwNzUwNiw5NDIwODUwNiw5NDIxODY1Myw5NDIyOTgzOSwxMDA4NDgwOTYsMTAwODI1MDI1LDEwMDgyNzk3NUICQVI%3D&skid=59854321-4e54-4f96-bb11-15a05316cd2e&g_st=aw',
  },
  party: {
    at: '2027-02-26T22:00:00-03:00',
    venue: 'Altos de Olivos',
    address: 'Francisco Borges 100, Olivos',
    mapUrl: 'https://www.google.com/maps/place/Altos+de+Olivos+Eventos,+Francisco+Borges+100,+B1636+Olivos,+Provincia+de+Buenos+Aires/data=!4m2!3m1!1s0x95bcb179e418b69d:0x91bcea26081c2913!18m1!1e1?utm_source=mstt_1&entry=gps&coh=192189&g_ep=CAESBzI2LjQ3LjAYACDXggMqaSwxMDA4MjY0NzksMTAwODQwMDQ1LDEwMDc5NDUwNiw5NDIwNzM5NCw5NDIwNzUwNiw5NDIwODUwNiw5NDIxODY1Myw5NDIyOTgzOSwxMDA4NDgwOTYsMTAwODI1MDI1LDEwMDgyNzk3NUICQVI%3D&skid=95200bd2-b6ba-48ed-a46b-1c60e96e48f3&g_st=aw',
  },
  message: 'L’amour vainc tout',
  galleryMessage: 'Un poquito de nuestra historia',
  closingImage: publicFile('images/gracias.jpeg'),
  dressCode: 'Elegante',
  dressCodeNote: 'Reservamos los tonos blanco, marfil, crema, plateado, grises y similares para la novia.',
  childrenNotice: '',
  giftMessage: 'Tu presencia es nuestro mejor regalo. Si querés tener un detalle con nosotros, te dejamos esta opción.',
  giftAlias: 'luisypaula.2027',
  additionalInfo: 'Estacionamiento disponible en el lugar del evento',
  cover: publicFile('images/portada.jpeg'),
  audio: '',
  rsvpUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSd30Ni7J5W_VDd52avy1mAQN0to6jkOnU-DVGKT9JFQexDI_Q/viewform',
  photoAlbum: {
    url: 'https://photos.google.com/share/AF1QipO8MpalrVT1JYweMhMS0ILCSDRTnKiFZpH8zUFrW3a3I5TYvCTa_mP5FmASd9dHMA?key=YVpzRHhuNXpRMGEyWDVEdEZPSTJvdGN6WlBVUzhB',
    qr: publicFile('images/album-qr.png'),
  },
  gallery: [
    { src: publicFile('images/galeria/1.jpeg'), alt: 'Paula y Luis abrazados al aire libre' },
    { src: publicFile('images/galeria/2.jpeg'), alt: 'Paula y Luis sentados en el teatro' },
    { src: publicFile('images/galeria/3.jpeg'), alt: 'Paula y Luis brindando con anteojos blancos' },
    { src: publicFile('images/galeria/4.jpeg'), alt: 'Paula y Luis junto a una baranda' },
  ],
};
