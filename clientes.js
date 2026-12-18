// Configuración de clientes DAYV
// Para agregar un restaurante nuevo, copia el bloque de "la-picada" y cambia los datos.
// Las imágenes disponibles son: pino, queso, sopa, completo, cazuela, lomo, pastel,
// bebida, mote, jugo, leche, kuchen.

window.CLIENTES = {
  "demo": {
    esDemo: true,
    nombre: "El Buen Comer",
    subtitulo: "Cocina chilena casera",
    direccion: "Av. Providencia 1234, Santiago",
    horario: "12:00 a 23:00",
    whatsapp: "56932958468", // tu número de prueba actual
    logoLetra: "E",
    despacho: 2500,
    despachoGratisDesde: 15000,
    mesasDefault: 10,
    mostrarCtaDayv: true,
    menu: [
      {id:1, cat:"Entradas", name:"Empanada de pino", desc:"Carne de vacuno picada, cebolla, huevo, aceituna y pasas. Horneada al momento.", price:2500, tag:"Más pedido", hot:true, "img": "https://i.ibb.co/m55bfT8g/pino.jpg"

"},
      {id:2, cat:"Entradas", name:"Empanada de queso", desc:"Queso mantecoso derretido en masa tradicional horneada.", price:2300, img:"queso"},
      {id:3, cat:"Entradas", name:"Sopaipillas con pebre", desc:"4 sopaipillas de zapallo crujientes con pebre casero.", price:2200, tag:"Casero", img:"sopa"},
      {id:4, cat:"Principales", name:"Completo italiano", desc:"Vienesa premium, palta, tomate en cubos y mayonesa casera en pan amasado.", price:3200, tag:"Favorito", hot:true, img:"completo"},
      {id:5, cat:"Principales", name:"Cazuela de vacuno", desc:"Caldo casero con carne, papa, zapallo, choclo, arroz y cilantro.", price:6900, img:"cazuela"},
      {id:6, cat:"Principales", name:"Lomo a lo pobre", desc:"Lomo a la plancha, papas fritas doradas, cebolla caramelizada y 2 huevos.", price:8900, tag:"Recomendado", img:"lomo"},
      {id:7, cat:"Principales", name:"Pastel de choclo", desc:"Pino de carne y pollo, aceituna, huevo duro y cubierta dorada de choclo.", price:7200, img:"pastel"},
      {id:8, cat:"Bebidas", name:"Bebida en lata", desc:"Lata 350 ml bien helada: Coca-Cola, Sprite, Fanta o Bilz.", price:1500, img:"bebida"},
      {id:9, cat:"Bebidas", name:"Mote con huesillo", desc:"Vaso grande bien helado con mote de trigo y huesillos en su jugo.", price:2000, tag:"Tradicional", img:"mote"},
      {id:10, cat:"Bebidas", name:"Jugo natural", desc:"Vaso 350 ml: frambuesa, frutilla, mango o chirimoya.", price:2400, img:"jugo"},
      {id:11, cat:"Postres", name:"Leche asada", desc:"Porción casera con caramelo tradicional y textura cremosa.", price:2200, img:"leche"},
      {id:12, cat:"Postres", name:"Kuchen de manzana", desc:"Masa quebrada dulce, manzanas con canela y azúcar flor.", price:2800, img:"kuchen"}
    ]
  },

  // Cliente de prueba para validar antes de ir a un restaurante real
  "la-picada": {
    esDemo: false,
    nombre: "La Picada de Don Juan",
    subtitulo: "Comida casera al paso",
    direccion: "Av. Matta 850, Santiago",
    horario: "11:30 a 22:30",
    whatsapp: "56988887777", // REEMPLAZAR por el WhatsApp real del cliente
    logoLetra: "L",
    despacho: 2500,
    despachoGratisDesde: 15000,
    mesasDefault: 10,
    mostrarCtaDayv: false,
    menu: [
      {id:1, cat:"Principales", name:"Churrasco italiano", desc:"Lomo de vacuno, palta, tomate y mayonesa en pan amasado.", price:5900, tag:"Más pedido", hot:true, img:"completo"},
      {id:2, cat:"Principales", name:"Cazuela del día", desc:"Carne, papa, zapallo, choclo y arroz. Caldo casero.", price:6500, img:"cazuela"},
      {id:3, cat:"Principales", name:"Lomo a lo pobre", desc:"Lomo a la plancha, papas fritas, cebolla caramelizada y 2 huevos.", price:8500, img:"lomo"},
      {id:4, cat:"Entradas", name:"Empanada de pino", desc:"Carne picada, cebolla, huevo, aceituna y pasas. Horneada al momento.", price:2500, img:"pino"},
      {id:5, cat:"Bebidas", name:"Bebida en lata", desc:"Lata 350 ml bien helada.", price:1500, img:"bebida"},
      {id:6, cat:"Bebidas", name:"Jugo natural", desc:"Vaso 350 ml preparado al momento.", price:2200, img:"jugo"},
      {id:7, cat:"Postres", name:"Leche asada", desc:"Porción casera con caramelo.", price:2200, img:"leche"}
    ]
  }

  // Para agregar otro cliente:
  // "mi-restaurante": { esDemo:false, nombre:"...", whatsapp:"569...", menu:[...] }
};
