export interface Service {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    id: '1',
    icon: 'flower-outline',
    title: 'Manicuría Rusa',
    description: 'Técnica avanzada de cuidado cuticular con acabado impecable y duradero.',
  },
  {
    id: '2',
    icon: 'color-fill-outline',
    title: 'Semipermanente',
    description: 'Esmaltado de larga duración con brillo intenso hasta por 3 semanas.',
  },
  {
    id: '3',
    icon: 'shield-checkmark-outline',
    title: 'Kapping',
    description: 'Refuerzo natural con gel builder para uñas fuertes y elegantes.',
  },
  {
    id: '4',
    icon: 'sparkles-outline',
    title: 'Nail Art',
    description: 'Diseños artísticos personalizados con detalles y acabados premium.',
  },
  {
    id: '5',
    icon: 'hand-left-outline',
    title: 'Acrílico',
    description: 'Extensión y modelado con acrílico de alta calidad y resistencia.',
  },
  {
    id: '6',
    icon: 'water-outline',
    title: 'Gel',
    description: 'Uñas de gel semipermanentes con acabado natural y brillante.',
  },
];
