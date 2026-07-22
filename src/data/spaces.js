import bedroom from '../assets/images/spaces/dormitorio.png'
import kitchen from '../assets/images/spaces/cocina.png'
import bathroom from '../assets/images/spaces/bathroom.png'
import yard from '../assets/images/spaces/patio.jpg'

export const spaces = [
  {
    id: 1,
    name: 'Habitación Principal',
    image: bedroom,
    capacity: 2,
    items: ['cama matrimonial','televisión','Aire acondicionado'],
  },
  {
    id: 2,
    name: 'Cocina y Sala de Estar',
    image: kitchen,
    items: ['Estufa eléctrica', 'Refrigerador','Internet Wi-Fi', 'Utensilios de cocina', 'Comedor'],
  },
  {
    id: 3,
    name: 'Baño',
    image: bathroom,
    items: ['Articulos de aseo Básicos', 'Ducha de agua caliente', 'Toallas'],
  },
  {
    id: 4,
    name: 'Patio',
    image: yard,
    items: ['Área de descanzo', 'Vegetación Natural', 'Espacio para Autos'],
  },
]