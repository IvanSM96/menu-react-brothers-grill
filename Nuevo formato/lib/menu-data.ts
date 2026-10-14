export type MenuItem = { type: 'item' | 'cafe' | 'subtitle'; name: string; price?: number; badge?: string; label?: string; subtitle?: string[] }
export type MenuSection = { id: string; title: string; subtitle?: string[]; items: MenuItem[] }

const proteins = 'Bistec · Pechuga Asada · Pechuga Empanizada · Suadero · Longaniza · Arrachera · Chorizo Argentino.'

export const menuData: { left: MenuSection[]; right: MenuSection[]; qr: { order: { url: string } } } = {
  left: [
    { id: 'huaraches', title: 'Huaraches', subtitle: ['🥬 Saludable o 🔥 Antojito'], items: [
      { type: 'item', name: 'Huarache de Nopal', price: 90, badge: '🥬', subtitle: ['Ligero · Sin grasa · Sin masa', 'Proteínas:', proteins, 'Incluye ensalada'] },
      { type: 'item', name: 'Huarache de Masa', price: 80, badge: '🔥', subtitle: ['Tradicional · Antojito mexicano', 'Proteínas:', proteins] },
    ] },
    { id: 'quesadillas', title: 'Quesadillas', subtitle: ['🔥 Antojito mexicano', 'Fritas o al comal · Hechas al momento'], items: [
      { type: 'item', name: 'Quesadilla', price: 35 }, { type: 'item', name: 'Quesadilla Combinada', price: 38 }, { type: 'subtitle', name: 'Proteína:', label: 'Proteínas:', subtitle: ['Queso · Tinga · Champiñones · Papa con Chorizo · Chicharrón prensado · Chicharrón guisado.'] },
    ] },
    { id: 'gorditas', title: 'Gorditas', subtitle: ['🔥 Rellenas y doradas', 'Antojito bien servido'], items: [
      { type: 'item', name: 'Sencilla', price: 38 }, { type: 'item', name: 'Con Queso', price: 43 }, { type: 'item', name: 'Con Proteína', price: 48, subtitle: ['Proteínas:', proteins] }, { type: 'item', name: 'Proteína con Queso', price: 53 },
    ] },
    { id: 'sopes', title: 'Sopes', subtitle: ['Fritas o al comal · Hechos al momento'], items: [
      { type: 'item', name: 'Sencillo', price: 38 }, { type: 'item', name: 'Con Queso', price: 43 }, { type: 'item', name: 'Con Proteína', price: 48, subtitle: ['Proteínas:', proteins] }, { type: 'item', name: 'Proteína con Queso', price: 53 },
    ] },
    { id: 'pambazos', title: 'Pambazos', items: [{ type: 'item', name: 'Sencillo', price: 50 }, { type: 'item', name: 'Combinado', price: 60 }] },
  ],
  right: [
    { id: 'chilaquiles', title: 'Chilaquiles', subtitle: ['🔥 Antojo o tradicional', 'Salsa roja o verde'], items: [
      { type: 'item', name: 'Chilaquiles Rellenos', price: 100, badge: '⭐', subtitle: ['Antojito especial · Hechos a mano', 'Totopos de masa rellenos uno por uno', 'Rellenos: Queso · Champiñones · Chicharrón.'] }, { type: 'item', name: 'Proteína Extra', price: 20 }, { type: 'item', name: 'Chilaquiles Tradicionales Chicos', price: 60, subtitle: ['Incluye proteína'] }, { type: 'item', name: 'Chilaquiles Tradicionales Grandes', price: 90, subtitle: ['Incluye proteína'] }, { type: 'subtitle', name: 'Proteínas:', subtitle: [proteins] },
    ] },
    { id: 'tacos', title: 'Tacos', subtitle: ['🔥 Antojo clásico', 'Todos incluyen papas'], items: ['Bistec', 'Pechuga Asada', 'Pechuga Empanizada', 'Suadero', 'Longaniza', 'Campechano', 'Arrachera', 'Chorizo Argentino'].map((name) => ({ type: 'item' as const, name, price: 30 })).concat([{ type: 'item', name: 'Queso Extra', price: 10 }]) },
    { id: 'extras', title: 'Extras', items: [{ type: 'item', name: 'Burrito', price: 90 }, { type: 'item', name: 'Club Sándwich', price: 90 }, { type: 'item', name: 'Enchiladas', price: 100 }] },
    { id: 'bebidas', title: 'Bebidas', items: [{ type: 'item', name: 'Refresco', price: 28, subtitle: ['Coca-Cola · Del Valle Mango'] }, { type: 'item', name: 'Agua Natural Medio', price: 25, subtitle: ['500 ml'] }, { type: 'item', name: 'Agua Natural Litro', price: 50, subtitle: ['1 litro'] }, { type: 'subtitle', name: 'Aguas del día:', subtitle: ['Horchata · Jamaica'] }, { type: 'item', name: 'Licuados Medio', price: 35, subtitle: ['500 ml · Mamey · Fresa · Chocolate'] }, { type: 'item', name: 'Licuados Litro', price: 70, subtitle: ['1 litro · Mamey · Fresa · Chocolate'] }, { type: 'cafe', name: 'Café', price: 25, subtitle: ['250 ml'] }] },
  ],
  qr: { order: { url: 'https://wa.me/message/KYEKFYBXR27VB1?text=Hola%20Quisiera%20hacer%20un%20pedido' } },
}
