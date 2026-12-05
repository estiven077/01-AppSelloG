// src/modules/home/model/homeModel.js

export const REPORTS = [
  {
    id: "r1",
    title: "Canino en abandono",
    name: "Apolo",
    location: "Calle 45 #23-10, Popayán",
    breed: "Mestizo (Canino)",
    age: "Aprox. 2 años",
    gender: "Macho",
    status: "Urgente",
    vaccines: "Rabia (Sí), Pentavalente (Incompleta)",
    medicalHistory:
      "Desnutrición leve, heridas superficiales tratadas. Sin parásitos internos.",
    history:
      "Fue rescatado vagando cerca de una vía principal tras ser abandonado...",
    image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80",
    tags: [
      { label: "URGENTE", color: "#ef4444" },
      { label: "MALTRATO", color: "#f97316" },
    ],
  },
];

export const PETS = [
  {
    id: "p1",
    name: "Luna",
    info: "Labrador • 2 años • Popayán",
    breed: "Labrador Retriever",
    type: "Perros",
    age: "2 años",
    gender: "Hembra",
    location: "Popayán",
    status: "En Adopción",
    vaccines: "Al día (Rabia, Parvovirus)",
    medicalHistory: "Esterilizada, excelente salud general.",
    history:
      "Es una perrita muy juguetona, cariñosa y llena de energía.",
    image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80",
    tag: { label: "URGENTE", color: "#ef4444" },
  },
  {
    id: "p2",
    name: "Max",
    info: "Bulldog • 1.5 años • Popayán",
    breed: "Bulldog Francés",
    type: "Perros",
    age: "1 año y medio",
    gender: "Macho",
    location: "Popayán",
    status: "En Adopción",
    vaccines: "Al día (Antirrábica, Polivalente)",
    medicalHistory:
      "Desparasitado, sin antecedentes de salud graves.",
    history:
      "Max es un perrito muy amigable, le encanta correr y convive muy bien con niños.",
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80",
    tag: { label: "NUEVO", color: "#10b981" },
  },
  {
    id: "p3",
    name: "Milo",
    info: "Gato • 8 meses • Popayán",
    breed: "Europeo Común",
    type: "Gatos",
    age: "8 meses",
    gender: "Macho",
    location: "Popayán",
    status: "En Adopción",
    vaccines: "Vacuna triple felina al día",
    medicalHistory:
      "Castrado, exámenes de laboratorio negativos a leucemia.",
    history:
      "Milo es un tierno gatito hogareño, muy tranquilo y le gusta dormir acompañado.",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80",
    tag: { label: "DESTACADO", color: "#7c3aed" },
  },
];

export const SOS_CONTACT = {
  phoneNumber: "573001234567",
  callUrl: "tel:+573001234567",
  whatsappMessage:
    "¡Hola! Necesito reportar una emergencia o caso de maltrato animal urgente en Popayán.",
};