/* ================================================================
   TUTA WAYTA - BASE DE DATOS DE PRODUCTOS Y LÓGICA DE DETALLES
   ================================================================
*/

const productos = {
  // --- DERIVADOS Y PACKS ---
  1: {
    id: 1,
    nombre: "Pitahaya Fresca",
    etiqueta: "Pitahaya Orgánica",
    titulo: "El Tesoro del Valle",
    descripcion: "Cultivada bajo el sol eterno del valle peruano, cada fruto es una pieza de artesanía botánica recolectada en su punto exacto de madurez. Disfruta de un equilibrio sublime entre dulzura profunda y acidez vibrante.",
    imagen: "/static/img/Pitahaya_fresca.avif",
    origen: "Cañete, Perú",
    certificacion: "100% Orgánico",
    variedad: "American Beauty",
    temporada: "Octubre - Enero",
    bondades: ["Rica en Vitamina C", "Apto para Diabéticos", "Antioxidantes Naturales", "Laxante Natural"]
  },
2: {
    id: 2,
    nombre: "Mermelada Artesanal",
    etiqueta: "Derivado",
    titulo: "Tradición Artesanal",
    descripcion: "Elaborada sin conservantes con pitahaya orgánica 100% peruana. Cada frasco captura la esencia de nuestra cosecha.",
    imagen: "/static/img/mermelada artesanal.png",
    origen: "Perú",
    certificacion: "Artesanal",
    variedad: "Clásica",
    temporada: "Todo el año",
    bondades: ["100% Natural", "Sin Conservantes", "Rica en Fibra", "Ideal para Desayunos"]
  },
  3: {
    id: 3,
    nombre: "Mermelada Premium",
    etiqueta: "Premium",
    titulo: "Edición Especial",
    descripcion: "Edición especial con mayor concentración de fruta y sabor intenso. El lujo en cada cuchara.",
    imagen: "/static/img/MermeladaP.png",
    origen: "Perú",
    certificacion: "Premium",
    variedad: "Alta concentración",
    temporada: "Limitado",
    bondades: ["Alta Concentración", "Sabor Intenso", "Edición Limitada", "Regalo Perfecto"]
  },
  4: {
    id: 4,
    nombre: "Néctar Natural",
    etiqueta: "Bebida",
    titulo: "Refrescancia Pura",
    descripcion: "Bebida refrescante con jugo puro de pitahaya, sin azúcar añadida. Frescura natural en cada sorbo.",
    imagen: "/static/img/Nectar Natural.png",
    origen: "Perú",
    certificacion: "100% Natural",
    variedad: "Sin azúcar",
    temporada: "Todo el año",
    bondades: ["Sin Azúcar Añadida", "Baja en Calorías", "Vitamina C Natural", "Hidratante"]
  },
  5: {
    id: 5,
    nombre: "Pack Especial",
    etiqueta: "Combo",
    descripcion: "Combinación curada de nuestros mejores productos en una caja regalo.",
    imagen: "/static/img/packEspecial.jpeg",
    origen: "Perú",
    certificacion: "Especial",
    variedad: "Mix Variado",
    temporada: "Campaña"
  },
  6: {
    id: 6,
    nombre: "Pulpa Deshidratada",
    etiqueta: "Ingrediente",
    descripcion: "Concentrado de pitahaya para smoothies, postres y recetas saludables.",
    imagen: "/static/img/pulpa deshidratada.png",
    origen: "Perú",
    certificacion: "Natural",
    variedad: "Concentrada",
    temporada: "Todo el año"
  },
  7: {
    id: 7,
    nombre: "Yogurt de Pitahaya",
    etiqueta: "Lácteo",
    descripcion: "Cremoso, natural y lleno del sabor único de nuestra pitahaya orgánica.",
    imagen: "/static/img/yogurt_de_pitahaya.png",
    origen: "Perú",
    certificacion: "Natural",
    variedad: "Frutado",
    temporada: "Semanal"
  },
  8: {
    id: 8,
    nombre: "Yogurt Premium",
    etiqueta: "Premium",
    descripcion: "Con trozos reales de pitahaya fresca y sin colorantes artificiales.",
    imagen: "/static/img/yogurt_Premium.png",
    origen: "Perú",
    certificacion: "Premium",
    variedad: "Con fruta Real",
    temporada: "Especial"
  },
  9: {
    id: 9,
    nombre: "Helado de Pitahaya",
    etiqueta: "Postre",
    descripcion: "Refrescante helado artesanal elaborado con pulpa natural de pitahaya.",
    imagen: "https://th.bing.com/th/id/OIP.fyAW1D2x-d39bdZqlx2vpQHaHW",
    origen: "Perú",
    certificacion: "Artesanal",
    variedad: "Natural",
    temporada: "Todo el año"
  },

  // --- FRUTAS (VARIEDADES) ---
  101: {
    id: 101,
    nombre: "Pitahaya American Beauty",
    etiqueta: "Fruta Premium",
    descripcion: "Exquisito sabor dulce con notas de bayas y pulpa fucsia vibrante.",
    imagen: "https://lh3.googleusercontent.com/aida-public/AB6AXuBTLl4KKCtKnRGcUeNP5qNdx7WRjHmnV51rVXS151Ip9njCyFVtLRPT4b7DyTPUx7nigF84uMAWr1L4LZTxb-N8hOlAijHK63NqhJT7Ehe9tg4Gpof66-6GH9zBiaS12dc-nBT6W4iOpR8EulfrIrWdBwB5lMqYlVWzKWVACCb82ORfhp8YriGCfCMhIco4pOY0AIPnvsh9KwQWLD0ViLMmgItfJXiLZudKEKPYsVUt3m2WDl9hqAaRZ7OqxJwk1ji-tDLznbV03fk",
    origen: "Perú",
    certificacion: "Orgánico",
    variedad: "American Beauty",
    temporada: "Todo el año"
  },
  102: {
    id: 102,
    nombre: "Pitahaya Amarilla Palora",
    etiqueta: "Fruta Dulce",
    descripcion: "La variedad más dulce del mercado, ideal para la digestión.",
    imagen: "https://lh3.googleusercontent.com/aida-public/AB6AXuAxYpi47FKQRfWw5aPqzrreHCxh7DwwePAsrOdBe3yl3XXFt3KOHssG9iVx_NwgEr_hzs0UDzYMW7rRjfm_qQnjqh2_u18eYbNt0QzyupwbNcu2Pz4Y4BeTa2ieHrovv67l4yPc3m2hDfhTjnBtfj7X_BwPLlUkR0d_0F9VZAZjsE-h7vSorrzxpB_kRgARmM0zXv8lZXWse9F3AM_iLG0CG9oKTtqUD2PQHFhQoibbTGRv9_LdQBhgpegySyeMmw8kB2LGL3kvKSc",
    origen: "Perú",
    certificacion: "Orgánico",
    variedad: "Palora",
    temporada: "Todo el año"
  },
  103: {
    id: 103,
    nombre: "Pitahaya Híbrida Tesoro",
    etiqueta: "Fruta Especial",
    descripcion: "Equilibrio perfecto entre dulzor y acidez con textura firme.",
    imagen: "https://lh3.googleusercontent.com/aida-public/AB6AXuAp78Dy7xuziHHbgpfG3C1hCO2rUvVn8vsCU6mzpGYwBmlaxKR-aiF1oSVhIhhaS14rj4hWfADc8T6jULRzn9YQSOhLqCTU8IRiSST3RtSWVuNAn6-qTVnphjeUr2kJ8MgWjTwfWhwHhvy7XjzpJUTtw_ckwrNCmr6mChZkGbHgnCRvMw_dQwp6bfLaPQeC0h_3nhVM3z0fII8LkJ2crMdm3J87FdncE__PqhXGGC_l-cMqVkwgklcpcW6A85qkdgHZbLGZMUTCexM",
    origen: "Perú",
    certificacion: "Orgánico",
    variedad: "Híbrida",
    temporada: "Todo el año"
  },
  104: {
    id: 104,
    nombre: "Pitahaya Blanca",
    etiqueta: "Fruta Ligera",
    descripcion: "Ligera, refrescante y perfecta para ensaladas o dietas saludables.",
    imagen: "https://lh3.googleusercontent.com/aida-public/AB6AXuB2Gdhm_nNnW7xRQryDb1rhexDVw4h1rB_9iCgBjbppoVc881vtH-OOco9WCGusY8w1h2r0o9nRvEH3hMnjUClcExqffnf1ItS18-ERcTlkKz-h222hL1HKhIRS0BY8L5omEsi2cHrwQxx6pg0U219S6FTltl6aNPA3k4qrt0HQyUqoeKhLDChBPlIl8JEfBXFg2gG_RpS2WiOTm9TFCYmVkBcGJOiSsi0J7jXd98SwY0IVhjBzzP6ts5E4XpIp8MK8RxbhcIOQihU",
    origen: "Perú",
    certificacion: "Orgánico",
    variedad: "Blanca",
    temporada: "Todo el año"
  },
  105: {
    id: 105,
    nombre: "Pitahaya Roja",
    etiqueta: "Alta en antioxidantes",
    descripcion: "Piel roja intensa y pulpa blanca, cargada de vitamina C.",
    imagen: "https://lh3.googleusercontent.com/aida-public/AB6AXuA-ygU9KqOH-eyE8AVPUSGPb3tGz42X24pA092E59IlM7zYrSlXqwysod6JzTbu1iaEPX_AwjrbYDqZ5e7z37Ue-XlrkENBjlRyDnNj-IJbHKy-pDDW0bxo1Nb00-ddzwWl_I3WNhFvAyZUA_J2ABjlISMZubbih5G2RKwr57lZ1fxagmU8lbx0OL4x0w9vW8O3tCUqZzM8ImXxGpMfvv3gVyOtCmyyq4yWhO0n13VmZG6-Erfj-p8N4bRl0WsOulAwJlB-8dtg8e8",
    origen: "Perú",
    certificacion: "Orgánico",
    variedad: "Roja",
    temporada: "Todo el año"
  },
  106: {
    id: 106,
    nombre: "Pitahaya Golden Dragon",
    etiqueta: "Fruta Exótica",
    descripcion: "Variedad dorada de piel lisa, apreciada por su aroma floral.",
    imagen: "https://imgmedia.larepublica.pe/1000x590/larepublica/original/2024/11/10/6423a555f8db2c6ea92e5e4d.webp",
    origen: "Perú",
    certificacion: "Orgánico",
    variedad: "Golden",
    temporada: "Todo el año"
  },
  107: {
    id: 107,
    nombre: "Pitahaya Purpúrea",
    etiqueta: "Color Natural",
    descripcion: "Rica en antocianinas, con un color morado profundo y dulce sabor.",
    imagen: "https://lh3.googleusercontent.com/aida-public/AB6AXuBr-20sfjy3JAxY4neb7IhNTEpXf54ckmB9BUrXSelyzOYjPOdkkN7OF-1AMN7fPVqRubrVsqtWFuOEGMjmZ2nwg1irFDELVj3NA4oA0XAI21_lf3dWkzgJvoyfWld4YI-Apx3lR8VQ1bmiwhAZzd53vid_CVz6FGYtj4jJ3yVEjWfpf_E49eQwSyQgAr5-bITs_uaybNyI3O_JzPRk4GYO82pjM-d3aZxwyKUuArbH9gYa7w2Mx6zARJnhWC4Am7k-To1KSbXt9_Y",
    origen: "Perú",
    certificacion: "Orgánico",
    variedad: "Púrpura",
    temporada: "Todo el año"
  },
  108: {
    id: 108,
    nombre: "Pitahaya Vietnam",
    etiqueta: "Alta Frescura",
    descripcion: "Excelente tiempo de conservación post-cosecha y gran tamaño.",
    imagen: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_TpOYjLi1KxvjYKKz7F8TJlmxxdCGp6HO-eXJ3K6l-Wd1RXvUVYt9VeluNh1eMdqHAqbHYc4Glt3pycAPjjXI_qGxgilA0QLNK22eAcqHYUVvp0ciGw-LNbvdeoxlhlaXqu49q9jFSkJ-2L201Sw2XR5VrGuraDXD7Uum5PTrAtX0oUkY-0V4ySTdX57j7qKh7x_HqXRlmyE6_vu1YusuCRsi6h_4trulQCQ7VHfbBFD5bPQhJahOLE0ignv3qreGbYAN9rwQ8iY",
    origen: "Importado",
    certificacion: "Calidad Premium",
    variedad: "Vietnamita",
    temporada: "Todo el año"
  },
  120: {
    id: 120,
    nombre: "Pitahaya Costa Rica",
    etiqueta: "Fruta Premium",
    descripcion: "Frutos grandes y carnosos con un sabor sumamente intenso.",
    imagen: "https://lh3.googleusercontent.com/aida-public/AB6AXuAKrtTfvsz_REcJ9rzVSemYgPKWoi7jFA8hZi1XgRFbaB_2AfT76kUyJtIrz0_88HUjG3uYXWXBYHAGz0P5neLZcWAsrjp1oIkGDSHkhdjz9BYtcBJK2qNIvkmMcLFr1kwYzYGKdWlC-OLE4QXEQp3aTr5I9AZgilup4km7vjvcFNBZ8lrUpSWExDP7SaSf0pbrzEtt5PEVxNOk56MS6IZJO6aOpxfww97ey7AkWBDHKE3tNcn0NCvm7zmzRwhCyk14PuubPd9dkx4",
    origen: "Costa Rica",
    certificacion: "Orgánico",
    variedad: "Costa Rica",
    temporada: "Todo el año"
  },

  // --- LÍNEA ORGÁNICA CERTIFICADA ---
  109: {
    id: 109,
    nombre: "Néctar Orgánico",
    etiqueta: "100% Natural",
    descripcion: "Bebida prensada en frío, conservando todas sus propiedades.",
    imagen: "https://lh3.googleusercontent.com/aida-public/AB6AXuDyLdQsSKmOn5tNNkYnfKgHhOkMzxUB65yP5LU2GA-pgD8CbbqVefOcKv5fSIJAwTbdkFm0qU_P46kHUowN2sFqMs2IW_tMJliw33Fnzj2OcyckZSPIxo82DXRSuFL71w7GvnHJRxfR-mXxXDdytlTX9pLjvSB8BXxFNlB0obqx73evHLK1rPhZgDr6EWB8kzhduomat5-ScPLml29pqiklwAaklYStMj0e8l3R97yI32zdfO4WL9dL-6AMIAszye-CGL_krO11Yg8",
    origen: "Perú",
    certificacion: "Orgánico",
    variedad: "Líquido Natural",
    temporada: "Todo el año"
  },
  110: {
    id: 110,
    nombre: "Mermelada Orgánica",
    etiqueta: "Artesanal",
    descripcion: "Endulzada con panela orgánica para un perfil más saludable.",
    imagen: "https://lh3.googleusercontent.com/aida-public/AB6AXuD4AZ1vco6baTcCSfV44wqJnR1IGVu57Y8ZYTLUwSRuEY_ZVTneMVBGTlyqQbgDfnwlDH57VTZATmOQYWsO9CF2IeC5h3tpbB8_Nmg90kQTnvaRh_6lgVi-OuRZcKlrqF6cOaAXpGlcCt2QJr6UaIFaRXFTMT6IutpRnGElQjLBSthbvfAnHBE_kng0SUQjnoExDHy3ReE9qCZQt3CCKS6ziRbwEmAhesgQ9w_Xva0qDIZ3Xbn-3Swtzl4ErP5ShBPunzAcONtt6Es",
    origen: "Perú",
    certificacion: "Orgánico",
    variedad: "Artesanal Panela",
    temporada: "Todo el año"
  },
  111: {
    id: 111,
    nombre: "Yogur Orgánico",
    etiqueta: "Probiótico",
    descripcion: "Yogur griego estilo artesanal con base de pitahaya orgánica.",
    imagen: "https://lh3.googleusercontent.com/aida-public/AB6AXuA8bnrCbtULtFesD2EKjO2vNFoBof8rdWR5pnRK15HcjmXETWTIknvQR6zEiipO_PSQce-uj3yqXqpYVP86NlfOKALJCInBkLzzNPvYdSmQ5TYLUGmToYdjNu1MvJrUE0XIFpt777o12LyC3CLRBcDXI4_CEtTwIDnDhQAgiIJsg1RCr4buo8ABiFXig9rQhnYj8t4yUe1TzMF3oT1FGC3fFLFq9zeKKOrVsJ3oLJvH0Jw4joJ3nuZ1pJGoXoxoTwGnCMp3QDYGFnw",
    origen: "Perú",
    certificacion: "Orgánico",
    variedad: "Griego",
    temporada: "Todo el año"
  },
  112: {
    id: 112,
    nombre: "Pulpa Orgánica",
    etiqueta: "Snack Natural",
    descripcion: "Rodajas deshidratadas a baja temperatura para conservar nutrientes.",
    imagen: "https://lh3.googleusercontent.com/aida-public/AB6AXuCmKt-KfnQ0k4VkN299mokfaPeyKAx-pWLkoGJefbE1gB3drAG_N9wthVpeqz0W_bk02gutjZZVo4qT4v3VU3BgsKWKAg1oeafDqcKKZyOQacHqlLG3wLi-NLCT8CJYtbcjM2_XfegR8FGZC_FnK5py4nvSAdARpJHRwIycgFHg6tCiUiUi2AXSv4f2FP3EBVaOGgoYlIUvolu-VowO4CnH-6Q5nv_4PSnuArl3nJ8cIBsiRF6mtxSSMkKvIOuW1Ci5Cpvj3vxMPrM",
    origen: "Perú",
    certificacion: "Orgánico",
    variedad: "Deshidratada",
    temporada: "Todo el año"
  },
  113: {
    id: 113,
    nombre: "Extracto Orgánico",
    etiqueta: "Súper alimento",
    descripcion: "Shot concentrado rico en antioxidantes naturales y fibra.",
    imagen: "https://lh3.googleusercontent.com/aida-public/AB6AXuB8Fu8Y7pQZAmyCzA_Ae-KxJzuuiMLf67y47QpbHLQjJpyCJ0jl3xoDsk2o6jvKGsUk8RF7Xdd5zLUbTRj9jWuYpzgr5nqCr9jLQ9iwm5OlADn5TyT5I3OWAW1xdivUh41opQEXUx0aESrWTFJ2NYoGIBdNGJJ4jh9Mi67_HW6pnalWwsafV05XHtML23Q63O9a56vEPN6mBMfmB9OqJrXFcBhgfI4LxGPgCb4rU6u6Xdoq1_Y7kNmaA64_QONRyy5U3Ip_L3JGkm0",
    origen: "Perú",
    certificacion: "Orgánico",
    variedad: "Concentrado",
    temporada: "Todo el año"
  },
  114: {
    id: 114,
    nombre: "Pitahaya Orgánica Seleccionada",
    etiqueta: "Alta Calidad",
    descripcion: "Los mejores ejemplares de la cosecha, seleccionados por tamaño.",
    imagen: "https://lh3.googleusercontent.com/aida-public/AB6AXuDsUnB0vMadsjLjk8nW_8gk0yaSjIeHz9QifyMrNe-ZFJn0i6Kfq9ZIotP3QnVBlorWHL5d-zFxXHqQDK3396t2VgkJrtUxtI4WWnEUgXCDWsNSAJDgmG2RLblHM7dB1cbr6Wgf04Yl0yZqGEu_Br_klYRAC2tC8MzbrwyOfdGtCnOEMaNlnGbRG5U0qF3_IHFaim76P7dH_XDoBH5mFxyHWcERSJa8rDylDcNpHWDQ6RMlGCaNn3tU7iZ9OPC4xcNq3rOud4PzMzQ",
    origen: "Perú",
    certificacion: "Orgánico",
    variedad: "Híbrida Premium",
    temporada: "Todo el año"
  },
  115: {
    id: 115,
    nombre: "Néctar Premium Orgánico",
    etiqueta: "Línea Elite",
    descripcion: "Máxima pureza, extraído de la variedad American Beauty.",
    imagen: "https://lh3.googleusercontent.com/aida-public/AB6AXuDM2YgCkGfFiddjYP0PO9N7eW_q10BN5cQTvvmwOht9-rUESaUsjvrboLEP4LIHWj13ZcqQ-k7qjp0l1k_8Wnyl-tqzEiYX5rRFxmLpwWWuU09gytMjCJsT1fplfpxYB6UuRUeIp9E6ah8GbPxMvUmChTqI8h5Gf0aQzGMM_4MC_lHnqAdsJZ54mczSFUCCEag8PbLvvaOt2LaZlaEXmsU8n9FaMo1wzLwZODr_xhdbqWOUCNSYfw6uUyWQXN5wLHIWE7H9Vdibe-k",
    origen: "Perú",
    certificacion: "Orgánico",
    variedad: "Premium Gold",
    temporada: "Todo el año"
  },
  116: {
    id: 116,
    nombre: "Snacks Orgánicos",
    etiqueta: "Saludable",
    descripcion: "Crocantes láminas de pitahaya sin azúcares añadidos.",
    imagen: "https://lh3.googleusercontent.com/aida-public/AB6AXuBq43iPilE3gWbGxEFEOtRFedeEMmaY3TnlENXNIClqlPHxL-ZQKDWX_z9X_FfLrYE5hSbCT_cxkbXjbll0NzT-9edQSw0L7wQOAzjr2yOeX4uP94TjexKYG9RD1DcGeLQ9nl2EuCEGE3zlhbqTZLG8Zgzd_vtK_Xh_NDZ0PGtSogXYRL8vJW15WGNmqLe-GBmpvuFPzuBJ6-cc1fh3GMM82-2-mH40ESjrrlbfZ0ykR9R6H_-jtU7QgkJumAgqKAFzxZgyfKQQs8s",
    origen: "Perú",
    certificacion: "Orgánico",
    variedad: "Deshidratado",
    temporada: "Todo el año"
  },
  117: {
    id: 117,
    nombre: "Jarabe Orgánico",
    etiqueta: "Endulzante Natural",
    descripcion: "Jarabe botánico ideal para coctelería y postres saludables.",
    imagen: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQSNtOQHDrX_hGnTUZWdzAge5ieV3G7XruXdO4YbbjENONqFn_Pr9eLKTjY7hIZXwkFWHlEm1x4G9A41DIhyHGS1RHUVmEPLpfuekrrClBPxB2Yvf0CB3m5BVO_kpZliOJfd9x1Hf2h9lr-VUwRJMA2b4hQi-7LQgF5fdVEkJqU3_VYx0lo5Xnkpb8rVx6ax7rzx52Lfg9YsDZ7LOFJFsRcgjc5aSo51VXqYSge1P_32u0ZR_ZE8KLO6n_HuIkZwG5EyCEegqZ8fk",
    origen: "Perú",
    certificacion: "Orgánico",
    variedad: "Botánico",
    temporada: "Todo el año"
  },
  118: {
    id: 118,
    nombre: "Pulpa Concentrada",
    etiqueta: "100% Natural",
    descripcion: "Base ideal para la industria alimentaria y repostería.",
    imagen: "https://lh3.googleusercontent.com/aida-public/AB6AXuCTkfcU2_QtwwBGTIKiNLQDNikSRF-V3InAqVvvbZaICaVNMxxyQixmUzvKanMr3RDdv8kLYYNAAAhw64rZCFuONOXOU3JFEIXZKxMjPxPIIvoaJ7ZetT_wMkeaiejkjYElBCHpbZNpesEhFli6t51K_FWARohCFrCEdGCb7p5zh4fVDHBvJ5nj6We0ZUcBk0RYodSUcLAuk4RXDPep1SqRpg1R_KDLvK98b6GixB8AK5LSGLt5XW-a9DPk4EtOE4MAxWt39TEtGsk",
    origen: "Perú",
    certificacion: "Natural",
    variedad: "Concentrada",
    temporada: "Todo el año"
  },
  119: {
    id: 119,
    nombre: "Mermelada Artesanal (Lote 2)",
    etiqueta: "Hecho a mano",
    descripcion: "Elaborada en pequeños lotes siguiendo recetas tradicionales.",
    imagen: "https://lh3.googleusercontent.com/aida-public/AB6AXuCnNO_80Tck81j-fIHbLcTi0QFZO08lvMZBfehQx7Ag8KzAmzXETTtDqjOl_UQit2729PuSpUUQvqfxHRbrSlkQG2aur6s79Mg1NysVvIozlzneXtfMYpYHQgC6AEOvNV7VuD5rPpEwMPBVQnq1PJMdcxbIrMWodahoBTpzZBLyJC3wZWJjNQhXVrssal5wdo-FSOOLB9fzZHxxkwc-7n97scCFBTgLijqbTGGNIXRTzQ_0r5VskJBnqPOlWzYyLOZL9XIoz2oKvGI",
    origen: "Perú",
    certificacion: "Artesanal",
    variedad: "Clásica",
    temporada: "Todo el año"
  }
};

/* ===== FUNCIONES DE AYUDA ===== */

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = value;
  }
}

function setAttr(id, attribute, value) {
  const element = document.getElementById(id);
  if (element) {
    element.setAttribute(attribute, value);
  }
}

/* ===== LÓGICA PRINCIPAL ===== */

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const productId = Number(params.get("p") || 1);
  
  // Buscar producto o por defecto el ID 1
  const producto = productos[productId] || productos[1];

  // Obtener 3 productos relacionados (excluyendo el actual)
  const allIds = Object.keys(productos).map(Number);
  const relatedIds = allIds
    .filter(id => id !== producto.id)
    .sort(() => 0.5 - Math.random()) // Aleatorio
    .slice(0, 3);

  // Actualizar Meta y Título
  document.title = "Tuta Wayta - " + producto.nombre;

// Renderizar información del producto principal
  setAttr("img", "src", producto.imagen);
  setAttr("img", "alt", producto.nombre);
  setText("etiqueta", producto.etiqueta);
  setText("titulo", producto.titulo || "");
  setText("nombre", producto.nombre);
  setText("descripcion", producto.descripcion);
  setText("origen", producto.origen);
  setText("certificacion", producto.certificacion);
  setText("variedad", producto.variedad);
  setText("temporada", producto.temporada);

  // Renderizar bondades (benefits)
  const bondadesList = document.getElementById("bondades");
  if (bondadesList && producto.bondades) {
    bondadesList.innerHTML = producto.bondades
      .map(bondad => `<li>${bondad}</li>`)
      .join("");
  }

  // Renderizar sección de productos relacionados
  const relatedBox = document.getElementById("related");
  if (relatedBox) {
    relatedBox.innerHTML = relatedIds.map((id) => {
      const item = productos[id];
      return `
        <article class="related-item">
          <img src="${item.imagen}" alt="${item.nombre}">
          <div class="body">
            <h3>${item.nombre}</h3>
            <p>${item.descripcion.substring(0, 60)}...</p>
            <a href="/detalles?p=${item.id}">Ver detalles</a>
          </div>
        </article>
      `;
    }).join("");
  }
});
