export default {
  name: 'businessInfo',
  title: 'Información del Negocio',
  type: 'document',
  fields: [
    {name: 'name', title: 'Nombre del negocio', type: 'string'},
    {name: 'logo', title: 'Logotipo', type: 'image'},
    {name: 'description', title: 'Descripción', type: 'text'},
    {
      name: 'history',
      title: 'Historia o sobre nosotros',
      type: 'object',
      fields: [
        {name: 'title', title: 'Título', type: 'string'},
        {name: 'text', title: 'Texto', type: 'text'},
        {name: 'image', title: 'Imagen', type: 'image'},
      ],
    },
    {
      name: 'socials',
      title: 'Redes Sociales',
      type: 'object',
      fields: [
        {name: 'facebook', title: 'Facebook', type: 'url'},
        {name: 'instagram', title: 'Instagram', type: 'url'},
        {name: 'whatsapp', title: 'WhatsApp', type: 'url'},
      ],
    },
    {
      name: 'contact',
      title: 'Contacto',
      type: 'object',
      fields: [
        {name: 'whatsappPhone', title: 'Número de WhatsApp', type: 'string'},
        {name: 'callPhone', title: 'Teléfono para llamada', type: 'string'},
      ],
    },
    {
      name: 'hours',
      title: 'Horarios',
      type: 'array',
      of: [{type: 'string'}],
    },
  ],
}
