window.CLIENTES = {
  "demo": {
    esDemo: true,
    nombre: "El Buen Comer",
    subtitulo: "Cocina chilena casera",
    direccion: "Av. Providencia 1234, Santiago",
    horario: "12:00 a 23:00",
    ciudad: "Santiago, Chile",
    telefono: "+56932958468",
    whatsapp: "56932958468",
    logoLetra: "E",
    despacho: 2500,
    despachoGratisDesde: 15000,
    mesasDefault: 10,
    redes: {
      instagram: "https://www.instagram.com/",
      facebook: "https://www.facebook.com/",
      tiktok: "https://www.tiktok.com/"
    },
    menu: [
      {
        id: 1, cat: "Entradas", name: "Empanada de pino",
        desc: "Carne de vacuno picada, cebolla, huevo, aceituna y pasas. Horneada al momento.",
        price: 2500, tag: "Más pedido", hot: true,
        img: "https://i.ibb.co/m55bfT8g/pino.jpg"
      },
      {
        id: 2, cat: "Entradas", name: "Empanada de queso",
        desc: "Queso mantecoso derretido en masa tradicional horneada.",
        price: 2300,
        img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=640&q=70"
      },
      {
        id: 3, cat: "Entradas", name: "Sopaipillas con pebre",
        desc: "4 sopaipillas de zapallo crujientes con pebre casero.",
        price: 2200, tag: "Casero",
        img: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fit=crop&w=640&q=70"
      },
      {
        id: 4, cat: "Principales", name: "Completo italiano",
        desc: "Vienesa premium, palta, tomate en cubos y mayonesa casera en pan amasado.",
        price: 3200, tag: "Favorito", hot: true,
        img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=640&q=70"
      },
      {
        id: 5, cat: "Principales", name: "Cazuela de vacuno",
        desc: "Caldo casero con carne, papa, zapallo, choclo, arroz y cilantro.",
        price: 6900,
        img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=640&q=70"
      },
      {
        id: 6, cat: "Principales", name: "Lomo a lo pobre",
        desc: "Lomo a la plancha, papas fritas doradas, cebolla caramelizada y 2 huevos.",
        price: 8900, tag: "Recomendado",
        img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=640&q=70"
      },
      {
        id: 7, cat: "Principales", name: "Pastel de choclo",
        desc: "Pino de carne y pollo, aceituna, huevo duro y cubierta dorada de choclo.",
        price: 7200,
        img: "https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=640&q=70"
      },
      {
        id: 8, cat: "Bebidas", name: "Bebida en lata",
        desc: "Lata 350 ml bien helada: Coca-Cola, Sprite, Fanta o Bilz.",
        price: 1500,
        img: "https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=640&q=70"
      },
      {
        id: 9, cat: "Bebidas", name: "Mote con huesillo",
        desc: "Vaso grande bien helado con mote de trigo y huesillos en su jugo.",
        price: 2000, tag: "Tradicional",
        img: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=640&q=70"
      },
      {
        id: 10, cat: "Bebidas", name: "Jugo natural",
        desc: "Vaso 350 ml: frambuesa, frutilla, mango o chirimoya.",
        price: 2400,
        img: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=640&q=70"
      },
      {
        id: 11, cat: "Postres", name: "Leche asada",
        desc: "Porción casera con caramelo tradicional y textura cremosa.",
        price: 2200,
        img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=640&q=70"
      },
      {
        id: 12, cat: "Postres", name: "Kuchen de manzana",
        desc: "Masa quebrada dulce, manzanas con canela y azúcar flor.",
        price: 2800,
        img: "https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?auto=format&fit=crop&w=640&q=70"
      }
    ]
  },

  "la-picada": {
    esDemo: false,
    nombre: "La Picada de Don Juan",
    subtitulo: "Comida casera al paso",
    direccion: "Av. Matta 850, Santiago",
    horario: "11:30 a 22:30",
    ciudad: "Santiago, Chile",
    telefono: "+56988887777",
    whatsapp: "56988887777",
    logoLetra: "L",
    despacho: 2500,
    despachoGratisDesde: 15000,
    mesasDefault: 10,
    redes: {
      instagram: "https://www.instagram.com/",
      facebook: "https://www.facebook.com/",
      tiktok: ""
    },
    menu: [
      {
        id: 1, cat: "Principales", name: "Churrasco italiano",
        desc: "Lomo de vacuno, palta, tomate y mayonesa en pan amasado.",
        price: 5900, tag: "Más pedido", hot: true,
        img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=640&q=70"
      },
      {
        id: 2, cat: "Principales", name: "Cazuela del día",
        desc: "Carne, papa, zapallo, choclo y arroz. Caldo casero.",
        price: 6500,
        img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=640&q=70"
      },
      {
        id: 3, cat: "Principales", name: "Lomo a lo pobre",
        desc: "Lomo a la plancha, papas fritas, cebolla caramelizada y 2 huevos.",
        price: 8500,
        img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=640&q=70"
      },
      {
        id: 4, cat: "Entradas", name: "Empanada de pino",
        desc: "Carne picada, cebolla, huevo, aceituna y pasas. Horneada al momento.",
        price: 2500,
        img: "https://i.ibb.co/m55bfT8g/pino.jpg"
      },
      {
        id: 5, cat: "Bebidas", name: "Bebida en lata",
        desc: "Lata 350 ml bien helada.",
        price: 1500,
        img: "https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=640&q=70"
      },
      {
        id: 6, cat: "Bebidas", name: "Jugo natural",
        desc: "Vaso 350 ml preparado al momento.",
        price: 2200,
        img: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=640&q=70"
      },
      {
        id: 7, cat: "Postres", name: "Leche asada",
        desc: "Porción casera con caramelo.",
        price: 2200,
        img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=640&q=70"
      }
    ]
  }
};
