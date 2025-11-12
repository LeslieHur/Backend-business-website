export default {
  name: 'galleryImage',
  title: 'Imagen de Galería',
  type: 'document',
  fields: [
    {
      name: 'image',
      title: 'Imagen',
      type: 'image',
      options: {hotspot: true},
    },
    {
      name: 'caption',
      title: 'Descripción',
      type: 'string',
    },
    {
      name: 'destacada',
      title: 'Mostrar en Galería',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'isCarousel',
      title: 'Mostrar en Carrusel',
      type: 'boolean',
      initialValue: false,
    },
  ],
}
