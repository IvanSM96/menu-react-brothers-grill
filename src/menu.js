export const menu = {
  left: [
    {
      id: "quesadillas",
      title: "Quesadillas",
      subtitle: ["Hechas al momento", "Fritas o al Comal"],
      items: [
        { name: "Quesadilla de Queso", price: 33 },
        { name: "Quesadilla de Tinga", price: 33 },
        { name: "Quesadilla de Champiñones", price: 33 },
        { name: "Quesadilla de Papa con Chorizo", price: 33 },
      ],
    },
    {
      id: "gorditas",
      title: "Gorditas",
      subtitle: ["Rellenas y doradas"],
      items: [
        { name: "Gordita Sencilla", price: 33 },
        { name: "Gordita con Queso", price: 37 },
        { name: "Gordita con Bistec", price: 43 },
        { name: "Gordita con Bistec y Queso", price: 47 },
      ],
    },
  ],
  right: [
    {
      id: "tacos",
      title: "Tacos",
      subtitle: ["Con tortilla recién hecha"],
      items: [
        { name: "Taco de Bistec", price: 43 },
        { name: "Taco de Longaniza", price: 43 },
        { name: "Taco de Campechano", price: 43 },
        { name: "Taco con Queso", price: 47 },
      ],
    },
    {
      id: "bebidas",
      title: "Bebidas",
      subtitle: ["Bien frías"],
      items: [
        { name: "Refresco", price: 25 },
        { name: "Agua natural", subtitle: [""], price: 25 },
      ],
    },
  ],
};
