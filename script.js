"use strict";
// NOVEDADES: añadir objetos { titulo: {ca: "...", es: "...", ...}, texto: {ca: "...", es: "...", ...} }.
// Incluir las ocho traducciones para cada publicación. Vacío = sin anuncios.
const novedades = [{
 titulo: {ca:"Menú italià · 3 passos", es:"Menú italiano · 3 pasos", it:"Menù italiano · 3 portate", en:"Italian menu · 3 courses", fr:"Menu italien · 3 étapes", de:"Italienisches Menü · 3 Gänge", ru:"Итальянское меню · 3 блюда", pt:"Menu italiano · 3 etapas"},
 texto: {ca:"Antipasto, pasta casolana amb salsa a escollir, postres i beguda. Mínim dues persones. Consulta el preu i la disponibilitat al local.", es:"Antipasto, pasta casera con salsa a elección, postre y bebida. Mínimo dos personas. Consulta el precio y la disponibilidad en el local.", it:"Antipasto, pasta fatta in casa con salsa a scelta, dolce e bevanda. Minimo due persone. Chiedi prezzo e disponibilità al locale.", en:"Antipasto, homemade pasta with your choice of sauce, dessert and a drink. Minimum two people. Ask in the restaurant for price and availability.", fr:"Antipasto, pâtes maison avec sauce au choix, dessert et boisson. Minimum deux personnes. Prix et disponibilité à demander sur place.", de:"Antipasto, hausgemachte Pasta mit Sauce nach Wahl, Dessert und Getränk. Mindestens zwei Personen. Preis und Verfügbarkeit bitte im Lokal erfragen.", ru:"Антипасто, домашняя паста с соусом на выбор, десерт и напиток. Минимум два человека. Цену и наличие уточняйте в заведении.", pt:"Antipasto, massa caseira com molho à escolha, sobremesa e bebida. Mínimo duas pessoas. Consulte o preço e a disponibilidade no local."}
}];
const interfaz = {
 ca: ["Novetats", "Escriu una ressenya a Google", "Torna a dalt", "Aviat hi haurà novetats."],
 es: ["Novedades", "Escribe una reseña en Google", "Volver arriba", "Próximamente habrá novedades."],
 it: ["Novità", "Scrivi una recensione su Google", "Torna su", "Presto nuove notizie."],
 en: ["News", "Write a Google review", "Back to top", "News coming soon."],
 fr: ["Actualités", "Laisser un avis sur Google", "Retour en haut", "Des nouvelles prochainement."],
 de: ["Neuigkeiten", "Bei Google bewerten", "Nach oben", "Bald gibt es Neuigkeiten."],
 ru: ["Новости", "Оставить отзыв в Google", "Наверх", "Скоро здесь появятся новости."],
 pt: ["Novidades", "Escrever uma avaliação no Google", "Voltar ao topo", "Novidades em breve."]
};



// =====================================
// DODITALY - MENÚ MULTILINGÜE
// =====================================

// IMPORTANTE:
// Este orden corresponde a las traducciones
// de cada producto. NO modificar.
const idiomas = [
  "es", "it", "en", "fr",
  "de", "ca", "ru", "pt"
];

let idioma = "ca";
let categoriaActual = "todos";

// Crear traducciones en ocho idiomas.
function T(...valores) {
  return valores;
}

// Obtener traducción según idioma.
function traducir(valor) {
  if (typeof valor === "string") {
    return valor;
  }

  if (!Array.isArray(valor)) {
    return "";
  }

  return valor[idiomas.indexOf(idioma)]
    || valor[0]
    || "";
}

// =====================================
// TEXTOS GENERALES
// =====================================

const textos = {

  portada: T(
    "Sabores auténticos de Italia",
    "Sapori autentici d'Italia",
    "Authentic flavours of Italy",
    "Saveurs authentiques d'Italie",
    "Authentische Aromen Italiens",
    "Sabors autèntics d'Itàlia",
    "Настоящие вкусы Италии",
    "Sabores autênticos de Itália"
  ),

  idioma: T(
    "Elegí tu idioma",
    "Scegli la tua lingua",
    "Choose your language",
    "Choisissez votre langue",
    "Wählen Sie Ihre Sprache",
    "Tria el teu idioma",
    "Выберите язык",
    "Escolha o seu idioma"
  ),

  buscar: T(
    "¿Qué te apetece hoy?",
    "Cosa ti va oggi?",
    "What would you like today?",
    "Qu'est-ce qui vous tente ?",
    "Worauf haben Sie heute Lust?",
    "Què et ve de gust avui?",
    "Что бы вы хотели сегодня?",
    "O que lhe apetece hoje?"
  ),

  placeholder: T(
    "Buscar productos...",
    "Cerca prodotti...",
    "Search products...",
    "Rechercher des produits...",
    "Produkte suchen...",
    "Cerca productes...",
    "Поиск блюд...",
    "Pesquisar produtos..."
  ),

  todos: T(
    "Todo",
    "Tutto",
    "All",
    "Tout",
    "Alle",
    "Tot",
    "Все",
    "Tudo"
  ),

  sinResultados: T(
    "No encontramos productos con ese nombre.",
    "Nessun prodotto trovato.",
    "No matching products found.",
    "Aucun produit trouvé.",
    "Keine passenden Produkte gefunden.",
    "No hem trobat cap producte.",
    "Ничего не найдено.",
    "Nenhum produto encontrado."
  ),

  llevar: T(
    "Para llevar",
    "Da asporto",
    "Takeaway",
    "À emporter",
    "Zum Mitnehmen",
    "Per emportar",
    "С собой",
    "Para levar"
  ),

  botella: T(
    "Botella",
    "Bottiglia",
    "Bottle",
    "Bouteille",
    "Flasche",
    "Ampolla",
    "Бутылка",
    "Garrafa"
  ),

  copa: T(
    "Copa",
    "Calice",
    "Glass",
    "Verre",
    "Glas",
    "Copa",
    "Бокал",
    "Copo"
  ),

  aviso: T(
    "Información y alérgenos",
    "Informazioni e allergeni",
    "Information and allergens",
    "Informations et allergènes",
    "Informationen und Allergene",
    "Informació i al·lèrgens",
    "Информация и аллергены",
    "Informações e alergénios"
  ),

  avisoTexto: T(
    "Consultá con nuestro personal antes de pedir si tenés alergias o intolerancias alimentarias.",
    "In caso di allergie o intolleranze alimentari, consulta il personale prima di ordinare.",
    "If you have food allergies or intolerances, please ask our staff before ordering.",
    "En cas d'allergies ou d'intolérances alimentaires, consultez notre personnel avant de commander.",
    "Bei Lebensmittelallergien oder Unverträglichkeiten fragen Sie bitte vor der Bestellung unser Personal.",
    "Si tens al·lèrgies o intoleràncies alimentàries, consulta el personal abans de demanar.",
    "Если у вас есть пищевая аллергия или непереносимость, сообщите персоналу перед заказом.",
    "Se tiver alergias ou intolerâncias alimentares, consulte a nossa equipa antes de pedir."
  ),
  gluten: T(
    "Tenemos opciones sin gluten, pero no garantizamos la ausencia de trazas por contaminación cruzada en cocina. Las pinsas y focaccias sin gluten llevan suplemento. Consulta al personal antes de ordenar.",
    "Abbiamo opzioni senza glutine, ma non garantiamo l’assenza di tracce dovute a contaminazione crociata in cucina. Le pinse e focacce senza glutine prevedono un supplemento. Consulta il personale prima di ordinare.",
    "Gluten-free options are available, but we cannot guarantee the absence of traces from cross-contamination in the kitchen. A surcharge applies to gluten-free pinsas and focaccias. Ask staff before ordering.",
    "Des options sans gluten sont proposées, mais l’absence de traces dues à la contamination croisée en cuisine n’est pas garantie. Un supplément s’applique aux pinsas et focaccias sans gluten. Consultez le personnel avant de commander.",
    "Glutenfreie Optionen sind erhältlich, die Abwesenheit von Spuren durch Kreuzkontamination in der Küche ist jedoch nicht garantiert. Für glutenfreie Pinsa und Focaccia fällt ein Aufpreis an. Bitte vor der Bestellung das Personal fragen.",
    "Tenim opcions sense gluten, però no garantim l’absència de traces per contaminació encreuada a la cuina. Les pinses i focaccies sense gluten porten suplement. Consulta el personal abans de demanar.",
    "Есть безглютеновые варианты, но отсутствие следов из-за перекрёстного загрязнения на кухне не гарантируется. За безглютеновые пинсу и фокаччу взимается доплата. Уточняйте у персонала до заказа.",
    "Temos opções sem glúten, mas não garantimos a ausência de vestígios por contaminação cruzada na cozinha. Pinsas e focaccias sem glúten têm suplemento. Consulte a equipa antes de pedir."
  )
  
};
// =====================================
// FUNCIÓN PARA CREAR PRODUCTOS
// =====================================

function P(
  nombre,
  descripcion,
  precio,
  llevar = null
) {
  return {
    nombre,
    descripcion,
    precio,
    llevar
  };
}

// =====================================
// CARTA DODITALY
// =====================================

// Las categorías comienzan en el bloque 2.

const carta = [

  // =====================================
  // 1. ENTRANTES
  // =====================================

  {
    id: "antipasti",

    nombre: T(
      "Entrantes",
      "Antipasti",
      "Starters",
      "Entrées",
      "Vorspeisen",
      "Entrants",
      "Закуски",
      "Entradas"
    ),

    imagen: "images/antipasti.jpeg",

    productos: [

      P("Burrata Pugliese", T(
        "Queso burrata acompañado de hojas verdes y tomates.",
        "Burrata pugliese accompagnata da insalata mista e pomodori.",
        "Puglian burrata cheese served with mixed greens and tomatoes.",
        "Burrata des Pouilles accompagnée de salade verte et de tomates.",
        "Burrata aus Apulien mit Blattsalat und Tomaten.",
        "Burrata de la Pulla amb fulles verdes i tomàquets.",
        "Буррата из Апулии с зеленью и помидорами.",
        "Burrata da Apúlia acompanhada de salada verde e tomate."
      ), "14,50 €"),

      P("Carpaccio de Bresaola", T(
        "Ternera curada, rúcula, parmesano y aderezo de limón.",
        "Bresaola di manzo, rucola, parmigiano e condimento al limone.",
        "Cured beef bresaola, rocket, Parmesan and lemon dressing.",
        "Bresaola de bœuf, roquette, parmesan et vinaigrette au citron.",
        "Luftgetrocknetes Rindfleisch, Rucola, Parmesan und Zitronendressing.",
        "Vedella curada, ruca, parmesà i amaniment de llimona.",
        "Вяленая говядина, руккола, пармезан и лимонная заправка.",
        "Carne de vaca curada, rúcula, parmesão e molho de limão."
      ), "14,50 €"),

      P("Ensalada Caprese", T(
        "Tomate, mozzarella de búfala, hojas verdes, aceitunas y pesto.",
        "Pomodoro, mozzarella di bufala, insalata mista, olive e pesto.",
        "Tomato, buffalo mozzarella, mixed greens, olives and pesto.",
        "Tomate, mozzarella de bufflonne, salade verte, olives et pesto.",
        "Tomate, Büffelmozzarella, Blattsalat, Oliven und Pesto.",
        "Tomàquet, mozzarella de búfala, fulles verdes, olives i pesto.",
        "Помидоры, буйволиная моцарелла, зелень, оливки и песто.",
        "Tomate, mozzarella de búfala, salada verde, azeitonas e pesto."
      ), "14,50 €"),

      P("Melanzane alla Parmigiana", T(
        "Berenjenas con salsa de tomate, mozzarella y parmesano.",
        "Melanzane con salsa di pomodoro, mozzarella e parmigiano.",
        "Aubergines with tomato sauce, mozzarella and Parmesan.",
        "Aubergines à la sauce tomate, mozzarella et parmesan.",
        "Auberginen mit Tomatensauce, Mozzarella und Parmesan.",
        "Albergínies amb salsa de tomàquet, mozzarella i parmesà.",
        "Баклажаны с томатным соусом, моцареллой и пармезаном.",
        "Beringela com molho de tomate, mozzarella e parmesão."
      ), "14,50 €")

    ]
  },

  // =====================================
  // 2. TABLAS ITALIANAS
  // =====================================

  {
    id: "tablas",

    nombre: T(
      "Tablas italianas",
      "Taglieri",
      "Italian sharing boards",
      "Planches italiennes",
      "Italienische Platten",
      "Taules italianes",
      "Итальянские ассорти",
      "Tábuas italianas"
    ),

    imagen: "images/tablas.jpeg",

    productos: [

      P(T(
        "Embutidos",
        "Salumi",
        "Cured meats",
        "Charcuteries",
        "Wurstwaren",
        "Embotits",
        "Мясные деликатесы",
        "Enchidos"
      ), T(
        "Selección de embutidos italianos, aceitunas y pan de focaccia casera.",
        "Selezione di salumi italiani, olive e focaccia fatta in casa.",
        "Selection of Italian cured meats, olives and homemade focaccia bread.",
        "Sélection de charcuteries italiennes, olives et focaccia maison.",
        "Auswahl italienischer Wurstwaren, Oliven und hausgemachte Focaccia.",
        "Selecció d'embotits italians, olives i focaccia casolana.",
        "Ассорти итальянских мясных деликатесов, оливки и домашняя фокачча.",
        "Seleção de enchidos italianos, azeitonas e focaccia caseira."
      ), "17,50 €"),

      P("Formaggi", T(
        "Selección de quesos italianos, aceitunas y pan de focaccia casera.",
        "Selezione di formaggi italiani, olive e focaccia fatta in casa.",
        "Selection of Italian cheeses, olives and homemade focaccia bread.",
        "Sélection de fromages italiens, olives et focaccia maison.",
        "Auswahl italienischer Käsesorten, Oliven und hausgemachte Focaccia.",
        "Selecció de formatges italians, olives i focaccia casolana.",
        "Ассорти итальянских сыров, оливки и домашняя фокачча.",
        "Seleção de queijos italianos, azeitonas e focaccia caseira."
      ), "18,00 €"),

      P("Tagliere Misto", T(
        "Selección de embutidos y quesos italianos, aceitunas y pan de focaccia casera.",
        "Selezione di salumi e formaggi italiani, olive e focaccia fatta in casa.",
        "Selection of Italian cured meats and cheeses, olives and homemade focaccia bread.",
        "Sélection de charcuteries et fromages italiens, olives et focaccia maison.",
        "Auswahl italienischer Wurst- und Käsesorten, Oliven und hausgemachte Focaccia.",
        "Selecció d'embotits i formatges italians, olives i focaccia casolana.",
        "Ассорти итальянских мясных деликатесов и сыров, оливки и домашняя фокачча.",
        "Seleção de enchidos e queijos italianos, azeitonas e focaccia caseira."
      ), "29,00 €")

    ]
  },


  // =====================================
  // 3. FOCACCIAS
  // =====================================

  {
    id: "focaccias",

    nombre: T(
      "Focaccias", "Focacce", "Focaccias",
      "Focaccias", "Focaccias", "Focaccies",
      "Фокачча", "Focaccias"
    ),

    imagen: "images/focaccias.jpeg",

    productos: [

      P("Danilo", T(
        "Bresaola de ternera, alcachofas en aceite, stracciatella de burrata y crema de pesto.",
        "Bresaola di manzo, carciofi sott'olio, stracciatella di burrata e crema al pesto.",
        "Beef bresaola, artichokes in oil, burrata stracciatella and pesto cream.",
        "Bresaola de bœuf, artichauts à l'huile, stracciatella de burrata et crème au pesto.",
        "Rinderbresaola, Artischocken in Öl, Burrata-Stracciatella und Pesto-Creme.",
        "Bresaola de vedella, carxofes en oli, stracciatella de burrata i crema de pesto.",
        "Вяленая говядина брезаола, артишоки в масле, страчателла из бурраты и крем песто.",
        "Bresaola de vaca, alcachofras em azeite, stracciatella de burrata e creme de pesto."
      ), "13,00 €", "10,00 €"),

      P("Domenico", T(
        "Mortadela con trufa, stracciatella de burrata, rúcula, pistacho crocante y ricotta cremosa.",
        "Mortadella al tartufo, stracciatella di burrata, rucola, pistacchio croccante e ricotta cremosa.",
        "Truffle mortadella, burrata stracciatella, rocket, crunchy pistachios and creamy ricotta.",
        "Mortadelle à la truffe, stracciatella de burrata, roquette, pistaches croquantes et ricotta crémeuse.",
        "Trüffelmortadella, Burrata-Stracciatella, Rucola, knusprige Pistazien und cremiger Ricotta.",
        "Mortadel·la amb tòfona, stracciatella de burrata, ruca, festucs cruixents i ricotta cremosa.",
        "Мортаделла с трюфелем, страчателла из бурраты, руккола, хрустящие фисташки и нежная рикотта.",
        "Mortadela com trufa, stracciatella de burrata, rúcula, pistácio crocante e ricota cremosa."
      ), "13,00 €", "10,00 €"),

      P("Fabrizio", T(
        "Coppa italiana, queso de búfala, tomate, rúcula y crema de trufa.",
        "Coppa italiana, mozzarella di bufala, pomodoro, rucola e crema al tartufo.",
        "Italian coppa, buffalo mozzarella, tomato, rocket and truffle cream.",
        "Coppa italienne, mozzarella de bufflonne, tomate, roquette et crème de truffe.",
        "Italienische Coppa, Büffelmozzarella, Tomate, Rucola und Trüffelcreme.",
        "Coppa italiana, mozzarella de búfala, tomàquet, ruca i crema de tòfona.",
        "Итальянская коппа, моцарелла из буйволиного молока, помидор, руккола и трюфельный крем.",
        "Coppa italiana, mozzarella de búfala, tomate, rúcula e creme de trufa."
      ), "13,00 €", "10,00 €"),

      P("Giacomo", T(
        "Calabacín a la parrilla, berenjenas asadas, tomate, rúcula, crema de trufa y queso de búfala.",
        "Zucchine grigliate, melanzane arrosto, pomodoro, rucola, crema al tartufo e mozzarella di bufala.",
        "Grilled courgette, roasted aubergine, tomato, rocket, truffle cream and buffalo mozzarella.",
        "Courgettes grillées, aubergines rôties, tomate, roquette, crème de truffe et mozzarella de bufflonne.",
        "Gegrillte Zucchini, geröstete Auberginen, Tomate, Rucola, Trüffelcreme und Büffelmozzarella.",
        "Carbassó a la graella, albergínies rostides, tomàquet, ruca, crema de tòfona i mozzarella de búfala.",
        "Цукини на гриле, запечённые баклажаны, помидор, руккола, трюфельный крем и буйволиная моцарелла.",
        "Curgete grelhada, beringela assada, tomate, rúcula, creme de trufa e mozzarella de búfala."
      ), "13,00 €", "10,00 €"),

      P("Giovanni", T(
        "Salami Milano, tomates secos, berenjenas asadas y crema de pecorino.",
        "Salame Milano, pomodori secchi, melanzane arrosto e crema di pecorino.",
        "Milano salami, sun-dried tomatoes, roasted aubergines and pecorino cream.",
        "Salami Milano, tomates séchées, aubergines rôties et crème de pecorino.",
        "Mailänder Salami, getrocknete Tomaten, geröstete Auberginen und Pecorino-Creme.",
        "Salami Milano, tomàquets secs, albergínies rostides i crema de pecorino.",
        "Салями Милано, вяленые томаты, запечённые баклажаны и крем из пекорино.",
        "Salame Milano, tomate seco, beringela assada e creme de pecorino."
      ), "13,00 €", "10,00 €"),

      P("Giuseppe", T(
        "Porchetta de Ariccia, berenjenas asadas, tomates secos y ricotta cremosa.",
        "Porchetta di Ariccia, melanzane arrosto, pomodori secchi e ricotta cremosa.",
        "Ariccia porchetta, roasted aubergines, sun-dried tomatoes and creamy ricotta.",
        "Porchetta d'Ariccia, aubergines rôties, tomates séchées et ricotta crémeuse.",
        "Porchetta aus Ariccia, geröstete Auberginen, getrocknete Tomaten und cremiger Ricotta.",
        "Porchetta d'Ariccia, albergínies rostides, tomàquets secs i ricotta cremosa.",
        "Поркетта из Ариччи, запечённые баклажаны, вяленые томаты и нежная рикотта.",
        "Porchetta de Ariccia, beringela assada, tomate seco e ricota cremosa."
      ), "13,50 €", "10,50 €"),

      P("Pietro", T(
        "Speck italiano, queso de búfala, rúcula y olivas negras.",
        "Speck italiano, mozzarella di bufala, rucola e olive nere.",
        "Italian speck, buffalo mozzarella, rocket and black olives.",
        "Speck italien, mozzarella de bufflonne, roquette et olives noires.",
        "Italienischer Speck, Büffelmozzarella, Rucola und schwarze Oliven.",
        "Speck italià, mozzarella de búfala, ruca i olives negres.",
        "Итальянский шпек, буйволиная моцарелла, руккола и чёрные оливки.",
        "Speck italiano, mozzarella de búfala, rúcula e azeitonas pretas."
      ), "13,00 €", "10,00 €"),

      P("Salvatore", T(
        "Spianata picante, pimientos asados, aceitunas negras y crema de 'nduja de Calabria.",
        "Spianata piccante, peperoni arrostiti, olive nere e crema di 'nduja calabrese.",
        "Spicy spianata salami, roasted peppers, black olives and Calabrian 'nduja cream.",
        "Spianata piquante, poivrons grillés, olives noires et crème de 'nduja calabraise.",
        "Scharfe Spianata-Salami, geröstete Paprika, schwarze Oliven und kalabrische 'Nduja-Creme.",
        "Spianata picant, pebrots escalivats, olives negres i crema de 'nduja calabresa.",
        "Острая салями спьяната, запечённый перец, чёрные оливки и калабрийский крем ндуя.",
        "Spianata picante, pimentos assados, azeitonas pretas e creme de 'nduja da Calábria."
      ), "13,00 €", "10,00 €"),


    ]
  },

  // =====================================
  // 4. PINSAS
  // =====================================

  {
    id: "pinsas",

    nombre: T(
      "Pinsas",
      "Pinse",
      "Roman pinsas",
      "Pinsas romaines",
      "Römische Pinsa",
      "Pinses romanes",
      "Римская пинса",
      "Pinsas romanas"
    ),

    imagen: "images/pinsas.jpeg",

    productos: [

      P("Danilo", "", "15,00 €"),
      P("Domenico", "", "15,00 €"),
      P("Fabrizio", "", "15,00 €"),
      P("Pietro", "", "15,00 €"),
      P("Giacomo", "", "15,00 €"),
      P("Giovanni", "", "15,00 €"),
      P("Salvatore", "", "15,00 €"),
      P("Giuseppe", "", "16,00 €"),

      // PENDIENTE:
      // Confirmar ingredientes y precio de Margherita.
      P("Margherita", "", "15,00 €"),

      // PENDIENTE:
      // Confirmar ingredientes y tipo de prosciutto.
      P(
        "Margherita con prosciutto",
        "",
        "15,00 €"
      )

    ]
  },

  // =====================================
  // 5. PASTAS
  // =====================================

  {
    id: "pastas",

    nombre: T(
      "Pastas",
      "Le Paste",
      "Pasta",
      "Pâtes",
      "Pasta",
      "Pastes",
      "Паста",
      "Massas"
    ),

    imagen: "images/pastas.jpeg",

    nota: T(
      "Salsas a elección: Pomodoro classica · Pesto · Puttanesca · Scarparo a’ll uso nostro · Carbonara italiana · Amalfitana · Ragù alla bolognese · Quattro formaggi.",
      "Salse a scelta: Pomodoro classica · Pesto · Puttanesca · Scarparo a’ll uso nostro · Carbonara italiana · Amalfitana · Ragù alla bolognese · Quattro formaggi.",
      "Choice of sauces: Pomodoro classica · Pesto · Puttanesca · Scarparo a’ll uso nostro · Carbonara italiana · Amalfitana · Ragù alla bolognese · Quattro formaggi.",
      "Sauces au choix : Pomodoro classica · Pesto · Puttanesca · Scarparo a’ll uso nostro · Carbonara italiana · Amalfitana · Ragù alla bolognese · Quattro formaggi.",
      "Saucen zur Wahl: Pomodoro classica · Pesto · Puttanesca · Scarparo a’ll uso nostro · Carbonara italiana · Amalfitana · Ragù alla bolognese · Quattro formaggi.",
      "Salses a escollir: Pomodoro classica · Pesto · Puttanesca · Scarparo a’ll uso nostro · Carbonara italiana · Amalfitana · Ragù alla bolognese · Quattro formaggi.",
      "Соусы на выбор: Pomodoro classica · Pesto · Puttanesca · Scarparo a’ll uso nostro · Carbonara italiana · Amalfitana · Ragù alla bolognese · Quattro formaggi.",
      "Molhos à escolha: Pomodoro classica · Pesto · Puttanesca · Scarparo a’ll uso nostro · Carbonara italiana · Amalfitana · Ragù alla bolognese · Quattro formaggi."
    ),

    productos: [

      P("Ravioli", T(
        "Pasta fresca rellena de ricotta y espinacas.",
        "Pasta fresca ripiena di ricotta e spinaci.",
        "Fresh pasta filled with ricotta and spinach.",
        "Pâtes fraîches farcies à la ricotta et aux épinards.",
        "Frische Pasta mit Ricotta-Spinat-Füllung.",
        "Pasta fresca farcida de ricotta i espinacs.",
        "Свежая паста с начинкой из рикотты и шпината.",
        "Massa fresca recheada com ricota e espinafres."
      ), "15,00 €"),

      P("Mezzaluna neri di sepia", T(
        "Pasta fresca rellena de salmón y queso robiola.",
        "Pasta fresca ripiena di salmone e robiola.",
        "Fresh pasta filled with salmon and robiola cheese.",
        "Pâtes fraîches farcies au saumon et au fromage robiola.",
        "Frische Pasta mit Lachs und Robiola-Käse gefüllt.",
        "Pasta fresca farcida de salmó i formatge robiola.",
        "Свежая паста с начинкой из лосося и сыра робиола.",
        "Massa fresca recheada com salmão e queijo robiola."
      ), "17,00 €"),

      P("Capelaccio", T(
        "Pasta fresca rellena de carne braseada.",
        "Pasta fresca ripiena di carne brasata.",
        "Fresh pasta filled with braised meat.",
        "Pâtes fraîches farcies à la viande braisée.",
        "Frische Pasta mit geschmortem Fleisch gefüllt.",
        "Pasta fresca farcida de carn brasejada.",
        "Свежая паста с начинкой из тушёного мяса.",
        "Massa fresca recheada com carne braseada."
      ), "17,00 €"),

      P("Rigatoni", T(
        "Pasta seca cocida en su punto.",
        "Pasta secca cotta al punto giusto.",
        "Dried pasta cooked al dente.",
        "Pâtes sèches cuites à point.",
        "Getrocknete Pasta, auf den Punkt gekocht.",
        "Pasta seca cuita al punt.",
        "Сухая паста, приготовленная до нужной степени.",
        "Massa seca cozida no ponto."
      ), "14,50 €"),

      P("Lasagna", T(
        "Lasaña con ragú y bechamel.",
        "Lasagna con ragù e besciamella.",
        "Lasagne with ragù and béchamel.",
        "Lasagnes au ragù et à la béchamel.",
        "Lasagne mit Ragout und Béchamelsauce.",
        "Lasanya amb ragú i beixamel.",
        "Лазанья с рагу и соусом бешамель.",
        "Lasanha com ragu e bechamel."
      ), "16,50 €"),

      P("Spaghetti", T(
        "Pasta seca cocida en su punto.",
        "Pasta secca cotta al punto giusto.",
        "Dried pasta cooked al dente.",
        "Pâtes sèches cuites à point.",
        "Getrocknete Pasta, auf den Punkt gekocht.",
        "Pasta seca cuita al punt.",
        "Сухая паста, приготовленная до нужной степени.",
        "Massa seca cozida no ponto."
      ), "15,50 €"),

      P("Fusilli", T(
        "Pasta seca cocida en su punto.",
        "Pasta secca cotta al punto giusto.",
        "Dried pasta cooked al dente.",
        "Pâtes sèches cuites à point.",
        "Getrocknete Pasta, auf den Punkt gekocht.",
        "Pasta seca cuita al punt.",
        "Сухая паста, приготовленная до нужной степени.",
        "Massa seca cozida no ponto."
      ), "15,50 €"),

      P("Gnocchi de patata ripieno", T(
        "Gnocchi de patata rellenos de quesos italianos.",
        "Gnocchi di patate ripieni di formaggi italiani.",
        "Potato gnocchi filled with Italian cheeses.",
        "Gnocchis de pomme de terre farcis aux fromages italiens.",
        "Kartoffelgnocchi mit italienischen Käsesorten gefüllt.",
        "Nyoquis de patata farcits de formatges italians.",
        "Картофельные ньокки с начинкой из итальянских сыров.",
        "Gnocchi de batata recheados com queijos italianos."
      ), "16,50 €")

    ]
  },

  // =====================================
  // 6. POSTRES
  // =====================================

  {
    id: "postres",
    imagen: "images/postres.jpeg",

    nombre: T(
      "Postres",
      "Dolci",
      "Desserts",
      "Desserts",
      "Desserts",
      "Postres",
      "Десерты",
      "Sobremesas"
    ),

    productos: [

      P("Focaccia Nonna Rosa", T(
        "Focaccia rellena de Nutella, pistacho y chocolate.",
        "Focaccia farcita con Nutella, pistacchio e cioccolato.",
        "Focaccia filled with Nutella, pistachios and chocolate.",
        "Focaccia garnie de Nutella, pistaches et chocolat.",
        "Focaccia gefüllt mit Nutella, Pistazien und Schokolade.",
        "Focaccia farcida de Nutella, festucs i xocolata.",
        "Фокачча с начинкой из Нутеллы, фисташек и шоколада.",
        "Focaccia recheada com Nutella, pistácio e chocolate."
      ), "8,00 €"),

      P("Il Cannolo di Lorenza", T(
        "Masa crujiente rellena de ricotta, azúcar glas y ralladura de limón.",
        "Cialda croccante ripiena di ricotta, zucchero a velo e scorza di limone.",
        "Crispy pastry shell filled with ricotta, icing sugar and lemon zest.",
        "Pâte croustillante garnie de ricotta, sucre glace et zeste de citron.",
        "Knusprige Teigrolle mit Ricotta, Puderzucker und Zitronenschale.",
        "Massa cruixent farcida de ricotta, sucre de llustre i ratlladura de llimona.",
        "Хрустящая трубочка с рикоттой, сахарной пудрой и лимонной цедрой.",
        "Massa crocante recheada com ricota, açúcar em pó e raspa de limão."
      ), "6,00 €"),

      P("Il Tiramisù de la Mamma", T(
        "Crema de queso dulce, café con amaretto y bizcocho italiano.",
        "Crema al mascarpone, caffè con amaretto e savoiardi.",
        "Sweet cheese cream, coffee with amaretto and Italian sponge biscuits.",
        "Crème de fromage sucrée, café à l'amaretto et biscuits italiens.",
        "Süße Käsecreme, Kaffee mit Amaretto und italienische Löffelbiskuits.",
        "Crema de formatge dolç, cafè amb amaretto i bescuits italians.",
        "Сладкий сырный крем, кофе с амаретто и итальянское печенье.",
        "Creme de queijo doce, café com amaretto e biscoitos italianos."
      ), "6,00 €"),

      P("La Pannacotta de Laura", T(
        "Nata cocida con salsa de chocolate y frutos rojos.",
        "Panna cotta con salsa al cioccolato e frutti di bosco.",
        "Cooked cream dessert with chocolate sauce and berries.",
        "Crème cuite avec sauce au chocolat et fruits rouges.",
        "Panna cotta mit Schokoladensauce und Beeren.",
        "Nata cuita amb salsa de xocolata i fruits vermells.",
        "Панна-котта с шоколадным соусом и ягодами.",
        "Natas cozidas com molho de chocolate e frutos vermelhos."
      ), "6,00 €"),

      P("Tarta de Queso, Zia Mónica", T(
        "Tarta de queso cremosa con frutos rojos o Nutella.",
        "Cheesecake cremoso con frutti di bosco o Nutella.",
        "Creamy cheesecake with berries or Nutella.",
        "Cheesecake crémeux aux fruits rouges ou au Nutella.",
        "Cremiger Käsekuchen mit Beeren oder Nutella.",
        "Pastís de formatge cremós amb fruits vermells o Nutella.",
        "Нежный чизкейк с ягодами или Нутеллой.",
        "Cheesecake cremoso com frutos vermelhos ou Nutella."
      ), "6,00 €")

    ]
  },

  // =====================================
  // 7. CAFÉS
  // =====================================

  {
    id: "cafes",

    nombre: T(
      "Cafés",
      "Caffè",
      "Coffee",
      "Cafés",
      "Kaffee",
      "Cafès",
      "Кофе",
      "Cafés"
    ),

    productos: [

      P("Café Corretto", T(
        "Espresso con licor.",
        "Espresso con liquore.",
        "Espresso with liqueur.",
        "Expresso avec liqueur.",
        "Espresso mit Likör.",
        "Espresso amb licor.",
        "Эспрессо с ликёром.",
        "Expresso com licor."
      ), "2,30 €"),

      P("Café Latte", T(
        "Café con leche.",
        "Caffè con latte.",
        "Coffee with milk.",
        "Café au lait.",
        "Kaffee mit Milch.",
        "Cafè amb llet.",
        "Кофе с молоком.",
        "Café com leite."
      ), "2,00 €"),

      P("Cappuccino", T(
        "Café, leche espumada y cacao.",
        "Caffè, latte montato e cacao.",
        "Coffee, foamed milk and cocoa.",
        "Café, lait mousseux et cacao.",
        "Kaffee, Milchschaum und Kakao.",
        "Cafè, llet escumada i cacau.",
        "Кофе, вспененное молоко и какао.",
        "Café, leite espumado e cacau."
      ), "2,50 €"),

      P("Espresso", T(
        "Café concentrado.",
        "Caffè espresso.",
        "Concentrated coffee.",
        "Café concentré.",
        "Konzentrierter Kaffee.",
        "Cafè concentrat.",
        "Крепкий кофе.",
        "Café concentrado."
      ), "1,80 €"),

      P("Latte Macchiato", T(
        "Leche caliente manchada con café.",
        "Latte caldo macchiato con caffè.",
        "Hot milk with a shot of coffee.",
        "Lait chaud avec une touche de café.",
        "Heiße Milch mit einem Schuss Kaffee.",
        "Llet calenta tacada amb cafè.",
        "Горячее молоко с добавлением кофе.",
        "Leite quente com um toque de café."
      ), "2,60 €"),

      P("Ristretto", T(
        "Café corto y concentrado.",
        "Caffè corto e concentrato.",
        "Short, concentrated espresso.",
        "Expresso court et concentré.",
        "Kurzer, konzentrierter Espresso.",
        "Cafè curt i concentrat.",
        "Короткий крепкий эспрессо.",
        "Expresso curto e concentrado."
      ), "1,80 €"),
            P(T(
        "Café doble",
        "Caffè doppio",
        "Double espresso",
        "Double expresso",
        "Doppelter Espresso",
        "Cafè doble",
        "Двойной эспрессо",
        "Café duplo"
      ), "", "2,20 €"),

      P(T(
        "Cortado",
        "Caffè macchiato",
        "Espresso with a dash of milk",
        "Café noisette",
        "Espresso mit einem Schuss Milch",
        "Tallat",
        "Эспрессо с небольшим количеством молока",
        "Café com um pouco de leite"
      ), "", "2,00 €"),

      P(T(
        "Espresso con hielo",
        "Espresso con ghiaccio",
        "Espresso with ice",
        "Expresso avec glaçons",
        "Espresso mit Eiswürfeln",
        "Espresso amb gel",
        "Эспрессо со льдом",
        "Expresso com gelo"
      ), "", "2,00 €"),

      P(T(
        "Carajillo con Baileys",
        "Caffè corretto al Baileys",
        "Coffee with Baileys",
        "Café au Baileys",
        "Kaffee mit Baileys",
        "Cigaló amb Baileys",
        "Кофе с Baileys",
        "Café com Baileys"
      ), "", "2,70 €"),

      P(T(
        "Carajillo con hielo",
        "Caffè corretto con ghiaccio",
        "Coffee with liqueur and ice",
        "Café avec liqueur et glaçons",
        "Kaffee mit Likör und Eiswürfeln",
        "Cigaló amb gel",
        "Кофе с ликёром и льдом",
        "Café com licor e gelo"
      ), "", "2,60 €"),

      P(T(
        "Café con leche y hielo",
        "Caffè con latte e ghiaccio",
        "Coffee with milk and ice",
        "Café au lait avec glaçons",
        "Milchkaffee mit Eiswürfeln",
        "Cafè amb llet i gel",
        "Кофе с молоком и льдом",
        "Café com leite e gelo"
      ), "", "2,30 €"),

      P(T(
        "Cortado con hielo",
        "Caffè macchiato con ghiaccio",
        "Espresso with a dash of milk and ice",
        "Café noisette avec glaçons",
        "Espresso mit etwas Milch und Eiswürfeln",
        "Tallat amb gel",
        "Эспрессо с небольшим количеством молока и льдом",
        "Café com um pouco de leite e gelo"
      ), "", "2,10 €"),

      P(T(
        "Infusión",
        "Infuso",
        "Herbal tea",
        "Infusion",
        "Kräutertee",
        "Infusió",
        "Травяной чай",
        "Infusão"
      ), "", "2,00 €")

    ]
  },


  // =====================================
  // 8. REFRESCOS
  // =====================================

  {
    id: "refrescos",

    nombre: T(
      "Refrescos", "Bibite", "Soft drinks",
      "Boissons sans alcool",
      "Alkoholfreie Getränke", "Refrescos",
      "Безалкогольные напитки", "Refrigerantes"
    ),

    productos: [

      P(T(
        "Agua 0,50 L", "Acqua 0,50 L",
        "Water 0.50 L", "Eau 0,50 L",
        "Wasser 0,50 L", "Aigua 0,50 L",
        "Вода 0,5 л", "Água 0,50 L"
      ), "", "1,90 €"),

      P("Coca-Cola 0,33 L", "", "2,80 €"),

      P("Coca-Cola Zero 0,33 L", "", "2,80 €"),

      P(T(
        "Fanta naranja / limón",
        "Fanta arancia / limone",
        "Fanta orange / lemon",
        "Fanta orange / citron",
        "Fanta Orange / Zitrone",
        "Fanta taronja / llimona",
        "Фанта апельсин / лимон",
        "Fanta laranja / limão"
      ), "", "2,80 €"),

      P("Schweppes Tonic 0,33 L", "", "2,80 €"),

      P(T(
        "Zumos 0,30 L",
        "Succhi 0,30 L",
        "Juices 0.30 L",
        "Jus 0,30 L",
        "Säfte 0,30 L",
        "Sucs 0,30 L",
        "Соки 0,3 л",
        "Sumos 0,30 L"
      ), "", "2,60 €")

    ]
  },

  // =====================================
  // 9. CERVEZAS
  // =====================================

  {
        id: "cervezas",
    imagen: "images/cervezas.jpeg",

    nombre: T(
      "Cervezas", "Birre", "Beers", "Bières",
      "Biere", "Cerveses", "Пиво", "Cervejas"
    ),

    productos: [

      P("Baladin 0,75 L", "", "13,90 €"),

      P("Menabrea 0,33 L", "", "3,20 €"),

      P("Moretti 0,33 L", "", "2,90 €"),

      P("Peroni 0,33 L", "", "2,90 €"),

      P(T(
        "Caña 0,33 L",
        "Birra alla spina 0,33 L",
        "Draft beer 0.33 L",
        "Bière pression 0,33 L",
        "Fassbier 0,33 L",
        "Canya 0,33 L",
        "Разливное пиво 0,33 л",
        "Cerveja de pressão 0,33 L"
      ), "", "2,70 €"),

      P("Damm Lemon 0,33 L", "", "2,70 €"),

       P("Free Damm 0,0 0,33 L", "", "2,80 €"),


      P(T(
        "Cerveza sin gluten 0,33 L",
        "Birra senza glutine 0,33 L",
        "Gluten-free beer 0.33 L",
        "Bière sans gluten 0,33 L",
        "Glutenfreies Bier 0,33 L",
        "Cervesa sense gluten 0,33 L",
        "Безглютеновое пиво 0,33 л",
        "Cerveja sem glúten 0,33 L"
      ), "", "3,50 €")
      
      


    ]
  },

  // =====================================
  // 10. VINOS
  // =====================================

  {
        id: "vinos",
    imagen: "images/vinos.jpeg",
    nombre: T(
      "Vinos", "Vini", "Wines", "Vins",
      "Weine", "Vins", "Вина", "Vinhos"
    ),

    productos: [

      P("Montecillo Verdejo", T(
        "Blanco · D.O. Rueda",
        "Bianco · D.O. Rueda",
        "White · Rueda",
        "Blanc · Rueda",
        "Weißwein · Rueda",
        "Blanc · Rueda",
        "Белое · Руэда",
        "Branco · Rueda"
      ), "18,00 €", { copa: "3,40 €" }),

      P("Mas Donis Blanco", T(
        "Blanco · Montsant",
        "Bianco · Montsant",
        "White · Montsant",
        "Blanc · Montsant",
        "Weißwein · Montsant",
        "Blanc · Montsant",
        "Белое · Монсант",
        "Branco · Montsant"
      ), "17,00 €", { copa: "3,20 €" }),

      P("Pinot Grigio", T(
        "Blanco · Italia",
        "Bianco · Italia",
        "White · Italy",
        "Blanc · Italie",
        "Weißwein · Italien",
        "Blanc · Itàlia",
        "Белое · Италия",
        "Branco · Itália"
      ), "19,00 €", { copa: "3,50 €" }),

      P("Mas Donis Tinto", T(
        "Tinto · Montsant",
        "Rosso · Montsant",
        "Red · Montsant",
        "Rouge · Montsant",
        "Rotwein · Montsant",
        "Negre · Montsant",
        "Красное · Монсант",
        "Tinto · Montsant"
      ), "17,00 €", { copa: "3,20 €" }),

      P("Montecillo Crianza", T(
        "Tinto · Rioja",
        "Rosso · Rioja",
        "Red · Rioja",
        "Rouge · Rioja",
        "Rotwein · Rioja",
        "Negre · Rioja",
        "Красное · Риоха",
        "Tinto · Rioja"
      ), "18,00 €", { copa: "3,40 €" }),

      P("Primitivo", T(
        "Tinto · Salento, Italia",
        "Rosso · Salento, Italia",
        "Red · Salento, Italy",
        "Rouge · Salento, Italie",
        "Rotwein · Salento, Italien",
        "Negre · Salento, Itàlia",
        "Красное · Саленто, Италия",
        "Tinto · Salento, Itália"
      ), "19,00 €", { copa: "3,50 €" }),

      P("Prosecco Millesimato", T(
        "Espumoso · Italia",
        "Spumante · Italia",
        "Sparkling · Italy",
        "Pétillant · Italie",
        "Schaumwein · Italien",
        "Escumós · Itàlia",
        "Игристое · Италия",
        "Espumante · Itália"
      ), "19,00 €"),

        P("Lambrusco", T(
        "Espumoso · Italia",
        "Spumante · Italia",
        "Sparkling · Italy",
        "Pétillant · Italie",
        "Schaumwein · Italien",
        "Escumós · Itàlia",
        "Игристое · Италия",
        "Espumante · Itália"
      ), "19,00 €")

    ]
  },

  // =====================================
  // 11. CÓCTELES
  // =====================================

  {
    id: "cocteles",

    nombre: T(
      "Cócteles",
      "Cocktail e aperitivi",
      "Cocktails",
      "Cocktails",
      "Cocktails",
      "Còctels",
      "Коктейли",
      "Cocktails"
    ),

      imagen: "images/cocteles.jpeg",
    productos: [

      P("Aperol Spritz", T(
        "Aperol, prosecco, soda, naranja y hielo.",
        "Aperol, prosecco, soda, arancia e ghiaccio.",
        "Aperol, prosecco, soda, orange and ice.",
        "Aperol, prosecco, eau gazeuse, orange et glaçons.",
        "Aperol, Prosecco, Soda, Orange und Eis.",
        "Aperol, prosecco, soda, taronja i gel.",
        "Апероль, просекко, содовая, апельсин и лёд.",
        "Aperol, prosecco, soda, laranja e gelo."
      ), "7,00 €"),

      P("Bellini", T(
        "Prosecco y zumo de melocotón.",
        "Prosecco e succo di pesca.",
        "Prosecco and peach juice.",
        "Prosecco et jus de pêche.",
        "Prosecco und Pfirsichsaft.",
        "Prosecco i suc de préssec.",
        "Просекко и персиковый сок.",
        "Prosecco e sumo de pêssego."
      ), "7,00 €"),

      P("Gin Tonic", T(
        "Ginebra Seagram's, tónica y hielo.",
        "Gin Seagram's, acqua tonica e ghiaccio.",
        "Seagram's gin, tonic water and ice.",
        "Gin Seagram's, tonic et glaçons.",
        "Seagram's Gin, Tonic Water und Eis.",
        "Ginebra Seagram's, tònica i gel.",
        "Джин Seagram's, тоник и лёд.",
        "Gin Seagram's, água tónica e gelo."
      ), "7,50 €"),

      P("Il Garibaldi", T(
        "Campari, zumo de naranja y hielo.",
        "Campari, succo d'arancia e ghiaccio.",
        "Campari, orange juice and ice.",
        "Campari, jus d'orange et glaçons.",
        "Campari, Orangensaft und Eis.",
        "Campari, suc de taronja i gel.",
        "Кампари, апельсиновый сок и лёд.",
        "Campari, sumo de laranja e gelo."
      ), "7,00 €"),

      P("Limoncello", T(
        "Licor de limón, 29 % de alcohol.",
        "Liquore al limone, 29% vol.",
        "Lemon liqueur, 29% ABV.",
        "Liqueur de citron, 29 % vol.",
        "Zitronenlikör, 29 % vol.",
        "Licor de llimona, 29 % vol.",
        "Лимонный ликёр, крепость 29 %.",
        "Licor de limão, 29% vol."
      ), "5,00 €"),

      P("Negroni", T(
        "Campari, ginebra Seagram's, vermut rojo y hielo.",
        "Campari, gin Seagram's, vermouth rosso e ghiaccio.",
        "Campari, Seagram's gin, red vermouth and ice.",
        "Campari, gin Seagram's, vermouth rouge et glaçons.",
        "Campari, Seagram's Gin, roter Wermut und Eis.",
        "Campari, ginebra Seagram's, vermut vermell i gel.",
        "Кампари, джин Seagram's, красный вермут и лёд.",
        "Campari, gin Seagram's, vermute tinto e gelo."
      ), "7,00 €"),

      
      P("Tinto de verano", T(
        "Vino tinto con Fanta Limón y un toque fresco de naranja.",
        "Vino rosso con Fanta al limone e un fresco tocco d’arancia.",
        "Red wine with Fanta Lemon and a refreshing touch of orange.",
        "Vin rouge au Fanta citron, avec une touche fraîche d’orange.",
        "Rotwein mit Fanta Zitrone und einer frischen Orangennote.",
        "Vi negre amb Fanta de llimona i un toc fresc de taronja.",
        "Красное вино с лимонной Фантой и освежающей ноткой апельсина.",
        "Vinho tinto com Fanta Limão e um toque refrescante de laranja."
      ), "4,80 €"),
    ]
  }

];

// =====================================
// FIN DE LOS PRODUCTOS DE LA CARTA
// =====================================

/* =========================================
   DODITALY — BLOQUE 6
   FUNCIONAMIENTO DEL MENÚ
========================================= */

// =========================================
// ORDEN DE LAS CATEGORÍAS
// =========================================

const ordenCategorias = [
  "antipasti",
  "tablas",
  "focaccias",
  "pinsas",
  "pastas",
  "postres",
  "cafes",
  "refrescos",
  "cervezas",
  "vinos",
  "cocteles"
];

carta.sort((a, b) => {
  const posicionA = ordenCategorias.indexOf(a.id);
  const posicionB = ordenCategorias.indexOf(b.id);

  return posicionA - posicionB;
});

// =========================================
// COPIAR INGREDIENTES A LAS PINSAS
// =========================================

const categoriaFocaccias = carta.find(
  categoria => categoria.id === "focaccias"
);

const categoriaPinsas = carta.find(
  categoria => categoria.id === "pinsas"
);

if (categoriaFocaccias && categoriaPinsas) {

  categoriaPinsas.productos.forEach(pinsa => {

    const focacciaEquivalente =
      categoriaFocaccias.productos.find(
        focaccia =>
          traducir(focaccia.nombre).toLowerCase() ===
          traducir(pinsa.nombre).toLowerCase()
      );

    if (focacciaEquivalente && !pinsa.descripcion) {
      pinsa.descripcion = focacciaEquivalente.descripcion;
    }
  });

}

// =========================================
// INICIALIZACIÓN
// =========================================

// =====================================
// APARTADO SIN GLUTEN
// Mismos precios que la carta general.
// Pegar después de copiar las descripciones
// de focaccias a pinsas y antes del arranque.
// =====================================

// Sustituye el aviso anterior que indicaba suplemento.
textos.gluten = T(
  "Las focaccias y pinsas sin gluten llevan un suplemento de 1,80 €, ya incluido en los precios de este apartado, tanto en mesa como para llevar. Los demás productos mantienen el precio de la carta general. No garantizamos la ausencia de trazas por contaminación cruzada en cocina. Consulta al personal antes de pedir.",
  "Le focacce e pinse senza glutine prevedono un supplemento di 1,80 €, già incluso nei prezzi di questa sezione, sia al tavolo sia da asporto. Gli altri prodotti mantengono i prezzi del menu generale. Non garantiamo l’assenza di tracce dovute a contaminazione crociata in cucina. Consulta il personale prima di ordinare.",
  "Gluten-free focaccias and pinsas have a €1.80 surcharge, already included in this section’s prices for both dine-in and takeaway. Other products retain the main menu prices. We cannot guarantee the absence of traces from cross-contamination in the kitchen. Ask staff before ordering.",
  "Les focaccias et pinsas sans gluten ont un supplément de 1,80 €, déjà inclus dans les prix de cette rubrique, sur place comme à emporter. Les autres produits conservent les prix de la carte générale. L’absence de traces dues à la contamination croisée en cuisine n’est pas garantie. Consultez le personnel avant de commander.",
  "Für glutenfreie Focaccia und Pinsa gilt ein Aufpreis von 1,80 €, der in den Preisen dieses Abschnitts bereits enthalten ist, sowohl vor Ort als auch zum Mitnehmen. Für die anderen Produkte gelten die Preise der Hauptkarte. Die Abwesenheit von Spuren durch Kreuzkontamination in der Küche ist nicht garantiert. Bitte vor der Bestellung das Personal fragen.",
  "Les focaccies i pinses sense gluten porten un suplement d’1,80 €, ja inclòs en els preus d’aquest apartat, tant a taula com per emportar. Els altres productes mantenen el preu de la carta general. No garantim l’absència de traces per contaminació encreuada a la cuina. Consulta el personal abans de demanar.",
  "За безглютеновые фокаччи и пинсы предусмотрена доплата 1,80 €, уже включённая в цены этого раздела как для обслуживания за столом, так и навынос. Остальные блюда сохраняют цены основного меню. Отсутствие следов из-за перекрёстного загрязнения на кухне не гарантируется. Уточняйте у персонала до заказа.",
  "As focaccias e pinsas sem glúten têm um suplemento de 1,80 €, já incluído nos preços desta secção, tanto para consumo no local como para levar. Os restantes produtos mantêm os preços da carta geral. Não garantimos a ausência de vestígios por contaminação cruzada na cozinha. Consulte a equipa antes de pedir."
);
// Obtiene una traducción sin depender del idioma activo.
function textoSinGluten(valor, indice) {
  if (Array.isArray(valor)) {
    return valor[indice] || valor[0] || "";
  }

  return typeof valor === "string" ? valor : "";
}

// Normaliza los nombres para seleccionar los productos.
function nombreSinGluten(producto) {
  return textoSinGluten(producto.nombre, 0)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

const productosSinGluten = [];

const seleccionSinGluten = [
  {
    categoria: "focaccias",
    incluir: () => true
  },
  {
    categoria: "pinsas",
    incluir: () => true
  },
  {
    categoria: "antipasti",
    incluir: producto => {
      const nombre = nombreSinGluten(producto);

      return !nombre.includes("vitello")
        && !nombre.includes("cesar")
        && !nombre.includes("caesar");
    }
  },
  {
    categoria: "pastas",
    incluir: producto => {
      const nombre = nombreSinGluten(producto);

      return nombre.includes("fusilli")
        || nombre.includes("gnocchi")
        || nombre.includes("noquis");
    }
  },
  {
    categoria: "postres",
    incluir: producto => {
      const nombre = nombreSinGluten(producto);

      return nombre.includes("pannacotta")
        || nombre.includes("panna cotta")
        || nombre.includes("tarta de queso")
        || nombre.includes("cheesecake");
    }
  }
];

// Copia los productos seleccionados.
// Conserva precio, precio para llevar y traducciones.
// Los originales de la carta general no se modifican.
seleccionSinGluten.forEach(seleccion => {
  const categoria = carta.find(
    elemento => elemento.id === seleccion.categoria
  );

  if (!categoria) return;

  categoria.productos
    .filter(seleccion.incluir)
    .forEach(producto => {
      const copia = {
        ...producto,

        // Ejemplo: "Focaccias · Pietro".
        nombre: idiomas.map((_, indice) => {
          const grupo = textoSinGluten(
            categoria.nombre,
            indice
          );

          const nombre = textoSinGluten(
            producto.nombre,
            indice
          );

          return `${grupo} · ${nombre}`;
        }),

        descripcion: idiomas.map((_, indice) => {
          const descripcion = textoSinGluten(
            producto.descripcion,
            indice
          );

          // Fusilli y ñoquis muestran todas las salsas
          // que figuran en la categoría de pastas.
          if (
            seleccion.categoria === "pastas"
            && categoria.nota
          ) {
            const salsas = textoSinGluten(
              categoria.nota,
              indice
            );

            return [descripcion, salsas]
              .filter(Boolean)
              .join("\n");
          }

          return descripcion;
        })
      };

            // Suplemento exclusivo de focaccias y pinsas sin gluten.
      if (
        seleccion.categoria === "focaccias" ||
        seleccion.categoria === "pinsas"
      ) {
        const sumarSuplemento = precio => {
          if (typeof precio !== "string") return precio;

          const coincidencia = precio.trim().match(
            /^(\d+(?:[.,]\d{1,2})?)\s*€$/
          );

          // Conserva textos como "Consultar precio".
          if (!coincidencia) return precio;

          const centimos = Math.round(
            Number(coincidencia[1].replace(",", ".")) * 100
          );

          return ((centimos + 180) / 100)
            .toFixed(2)
            .replace(".", ",") + " €";
        };

        copia.precio = sumarSuplemento(copia.precio);
        copia.llevar = sumarSuplemento(copia.llevar);
      }

    
      productosSinGluten.push(copia);
    });
});



// Aparece como primera categoría del menú.
// La navegación y el buscador existentes la incorporan.
// =====================================
// UBICACIÓN DEL APARTADO SIN GLUTEN
// Después de Postres y antes de Cafés.
// =====================================

// Evita duplicar la categoría si ya existía.
const posicionSinGluten = carta.findIndex(
  categoria => categoria.id === "sin-gluten"
);

if (posicionSinGluten !== -1) {
  carta.splice(posicionSinGluten, 1);
}

// Crear la categoría con los productos y precios
// preparados en el bloque anterior.
const categoriaSinGluten = {
  id: "sin-gluten",

  nombre: T(
    "Sin gluten",
    "Senza glutine",
    "Gluten-free",
    "Sans gluten",
    "Glutenfrei",
    "Sense gluten",
    "Без глютена",
    "Sem glúten"
  ),

  nota: textos.gluten,

  productos: productosSinGluten
};

// Buscar dónde comienza la categoría Cafés.
const posicionCafes = carta.findIndex(
  categoria => categoria.id === "cafes"
);

// Insertar Sin gluten justo antes de Cafés.
if (posicionCafes !== -1) {
  carta.splice(posicionCafes, 0, categoriaSinGluten);
} else {
  carta.push(categoriaSinGluten);
}

document.addEventListener("DOMContentLoaded", () => {

  const menu = document.getElementById("menu");
  const categorias = document.getElementById("categorias");
  const buscar = document.getElementById("buscar");
  const sinResultados =
    document.getElementById("sin-resultados");
  const arriba = document.getElementById("arriba");

  // Recuperar idioma guardado.
  let idiomaGuardado;
  try { idiomaGuardado = localStorage.getItem("doditaly-idioma"); } catch {}

  if (idiomas.includes(idiomaGuardado)) {
    idioma = idiomaGuardado;
  }

  // =====================================
  // TRADUCIR ELEMENTOS GENERALES
  // =====================================

  function actualizarTextos() {

    const elementos = {
      "frase-portada": textos.portada,
      "titulo-idioma": textos.idioma,
      "titulo-busqueda": textos.buscar,
      "titulo-aviso": textos.aviso,
      "texto-aviso": textos.avisoTexto,
      "texto-gluten": textos.gluten
    };

    Object.entries(elementos).forEach(
      ([id, contenido]) => {

        const elemento =
          document.getElementById(id);

        if (elemento) {
          elemento.textContent =
            traducir(contenido);
        }

      }
    );

    if (buscar) {
      buscar.placeholder =
        traducir(textos.placeholder);
    }

    const reservasTextos = {
      ca: { titulo: "Reserves", llamar: "Truca per reservar", whatsapp: "Reserva per WhatsApp" },
      es: { titulo: "Reservas", llamar: "Llamar para reservar", whatsapp: "Reservar por WhatsApp" },
      it: { titulo: "Prenotazioni", llamar: "Chiama per prenotare", whatsapp: "Prenota su WhatsApp" },
      en: { titulo: "Reservations", llamar: "Call to book", whatsapp: "Book on WhatsApp" },
      fr: { titulo: "Réservations", llamar: "Appeler pour réserver", whatsapp: "Réserver sur WhatsApp" },
      de: { titulo: "Reservierungen", llamar: "Anrufen und reservieren", whatsapp: "Über WhatsApp reservieren" },
      ru: { titulo: "Бронирование", llamar: "Забронировать по телефону", whatsapp: "Забронировать в WhatsApp" },
      pt: { titulo: "Reservas", llamar: "Ligar para reservar", whatsapp: "Reservar pelo WhatsApp" }
    };
    document.querySelectorAll("[data-reserva]").forEach(elemento => {
      elemento.textContent = reservasTextos[idioma][elemento.dataset.reserva];
    });

    document.documentElement.lang = idioma;
        const gruposTextos = {
      ca: [
        "Celebra a la italiana!",
        "Per persona · IVA inclòs",
        "Menú per a grups amb entrants, pinses i focaccies, degustació de postres i una beguda a escollir. Panettone clàssic i copa de cava per brindar.",
        "Grups de 8 a 16 persones.",
        "10% de descompte en el menú, de diumenge a dijous.",
        "Senyal del 30% per reservar. Si no s'arriba al mínim, es cobra el menú per a 8 persones. Pagament conjunt, sense comptes separats. Es demana puntualitat. Per a factures, faciliteu les dades almenys dos dies abans.",
        "Reserva per WhatsApp"
      ],

      es: [
        "¡Celebra a la italiana!",
        "Por persona · IVA incluido",
        "Menú para grupos con entrantes, pinsas y focaccias, degustación de postres y una bebida a elección. Panettone clásico y copa de cava para brindar.",
        "Grupos de 8 a 16 personas.",
        "10% de descuento en el menú, de domingo a jueves.",
        "Señal del 30% para reservar. Si no se alcanza el mínimo, se cobra el menú para 8 personas. Pago conjunto, sin cuentas separadas. Se pide puntualidad. Para facturas, facilita los datos al menos dos días antes.",
        "Reservar por WhatsApp"
      ],

      it: [
        "Festeggia all'italiana!",
        "A persona · IVA inclusa",
        "Menu per gruppi con antipasti, pinse e focacce, degustazione di dolci e una bevanda a scelta. Panettone classico e un calice di cava per brindare.",
        "Gruppi da 8 a 16 persone.",
        "10% di sconto sul menu, dalla domenica al giovedì.",
        "Acconto del 30% per prenotare. Se non si raggiunge il minimo, viene addebitato il menu per 8 persone. Conto unico, senza pagamenti separati. Si richiede puntualità. Per la fattura, fornire i dati almeno due giorni prima.",
        "Prenota su WhatsApp"
      ],

      en: [
        "Celebrate the Italian way!",
        "Per person · VAT included",
        "Group menu with starters, pinsas and focaccias, a dessert tasting and one drink of your choice. Classic panettone and a glass of cava for a toast.",
        "Groups of 8 to 16 people.",
        "10% off the menu, Sunday to Thursday.",
        "A 30% deposit is required to book. If the minimum is not reached, the menu for 8 people will be charged. One bill, no separate payments. Please arrive on time. For an invoice, provide your details at least two days in advance.",
        "Book on WhatsApp"
      ],

      fr: [
        "Fêtez à l'italienne !",
        "Par personne · TVA comprise",
        "Menu de groupe avec entrées, pinsas et focaccias, dégustation de desserts et une boisson au choix. Panettone classique et une coupe de cava pour trinquer.",
        "Groupes de 8 à 16 personnes.",
        "10% de réduction sur le menu, du dimanche au jeudi.",
        "Acompte de 30% pour réserver. Si le minimum n'est pas atteint, le menu pour 8 personnes sera facturé. Addition unique, sans paiements séparés. Merci d'être ponctuels. Pour une facture, fournir les coordonnées au moins deux jours avant.",
        "Réserver sur WhatsApp"
      ],

      de: [
        "Feiern auf italienische Art!",
        "Pro Person · inklusive MwSt.",
        "Gruppenmenü mit Vorspeisen, Pinsa und Focaccia, Dessertauswahl und einem Getränk nach Wahl. Klassischer Panettone und ein Glas Cava zum Anstoßen.",
        "Gruppen von 8 bis 16 Personen.",
        "10% Rabatt auf das Menü, Sonntag bis Donnerstag.",
        "30% Anzahlung bei Reservierung. Wird die Mindestzahl nicht erreicht, wird das Menü für 8 Personen berechnet. Eine gemeinsame Rechnung, keine getrennten Zahlungen. Bitte pünktlich erscheinen. Rechnungsdaten mindestens zwei Tage vorher übermitteln.",
        "Über WhatsApp reservieren"
      ],

      ru: [
        "Празднуйте по-итальянски!",
        "За человека · НДС включён",
        "Меню для групп: закуски, пинсы и фокаччи, дегустация десертов и один напиток на выбор. Классический панеттоне и бокал кавы для тоста.",
        "Группы от 8 до 16 человек.",
        "Скидка 10% на меню с воскресенья по четверг.",
        "Для бронирования требуется предоплата 30%. Если гостей меньше минимального количества, оплачивается меню на 8 человек. Общий счёт, без раздельной оплаты. Просим приходить вовремя. Для выставления счёта передайте реквизиты минимум за два дня.",
        "Забронировать в WhatsApp"
      ],

      pt: [
        "Celebre à italiana!",
        "Por pessoa · IVA incluído",
        "Menu para grupos com entradas, pinsas e focaccias, degustação de sobremesas e uma bebida à escolha. Panettone clássico e uma taça de cava para brindar.",
        "Grupos de 8 a 16 pessoas.",
        "10% de desconto no menu, de domingo a quinta-feira.",
        "Sinal de 30% para reservar. Se não for atingido o mínimo, será cobrado o menu para 8 pessoas. Conta única, sem pagamentos separados. Pede-se pontualidade. Para fatura, forneça os dados pelo menos dois dias antes.",
        "Reservar pelo WhatsApp"
      ]
    };

    const gruposIds = [
      "grupos-titulo",
      "grupos-precio-nota",
      "grupos-descripcion",
      "grupos-personas",
      "grupos-descuento",
      "grupos-condiciones",
      "grupos-reservar"
    ];

    gruposIds.forEach((id, indice) => {
      const elemento = document.getElementById(id);

      if (elemento) {
        elemento.textContent = gruposTextos[idioma][indice];
      }
    });
    const ui = interfaz[idioma];
    document.getElementById("titulo-novedades").textContent = ui[0];
    document.getElementById("resena-google").textContent = ui[1];
    arriba.setAttribute("aria-label", ui[2]);
    const lista = document.getElementById("lista-novedades");
    lista.replaceChildren();
    novedades.forEach(noticia => {
      const articulo = document.createElement("article");
      const titulo = document.createElement("h3");
      const texto = document.createElement("p");
      titulo.textContent = noticia.titulo[idioma] || noticia.titulo.ca;
      texto.textContent = noticia.texto[idioma] || noticia.texto.ca;
      articulo.append(titulo, texto);
      lista.append(articulo);
    });
    if (!novedades.length) lista.textContent = ui[3];

    // Marcar idioma activo.
    document.querySelectorAll(
      "[data-lang]"
    ).forEach(boton => {

      const activo =
        boton.dataset.lang === idioma;

      boton.classList.toggle(
        "activo",
        activo
      );

      boton.classList.toggle(
        "active",
        activo
      );

      boton.setAttribute(
        "aria-pressed",
        String(activo)
      );

    });

  }

  // =====================================
  // FORMATO DE PRECIOS
  // =====================================

  function mostrarPrecio(producto) {

    let html = "";

    const precioPrincipal =
      (producto.precio === "Consultar precio" ? traducir(T("Consultar precio", "Chiedere il prezzo", "Ask for price", "Prix sur demande", "Preis auf Anfrage", "Consulteu el preu", "Уточните цену", "Consultar preço")) : producto.precio) || "";

    const precioExtra =
      producto.llevar;

    if (precioPrincipal) {
      html += `
        <span class="precio">
          ${escaparHTML(precioPrincipal)}
        </span>
      `;
    }

    // Precio para llevar.
    if (
      typeof precioExtra === "string" &&
      precioExtra.trim()
    ) {

      html += `
        <span class="precio-llevar">
          ${escaparHTML(traducir(textos.llevar))}:
          ${escaparHTML(precioExtra)}
        </span>
      `;

    }

    // Precio de copa en vinos.
    if (
      precioExtra &&
      typeof precioExtra === "object" &&
      !Array.isArray(precioExtra) &&
      precioExtra.copa
    ) {

      html += `
        <span class="precio-copa">
          ${escaparHTML(traducir(textos.copa))}:
          ${escaparHTML(precioExtra.copa)}
        </span>
      `;

    }

    return html;
  }

  // =====================================
  // PROTEGER TEXTO HTML
  // =====================================

  function escaparHTML(valor) {

    return String(valor ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  }

  // =====================================
  // CREAR NAVEGACIÓN
  // =====================================

  function crearNavegacion() {

    if (!categorias) return;

    categorias.innerHTML = "";

    const botonTodos =
      document.createElement("button");

    botonTodos.type = "button";
    botonTodos.className = "categoria-btn";
    botonTodos.dataset.categoria = "todos";
    botonTodos.textContent =
      traducir(textos.todos);

    categorias.appendChild(botonTodos);

    carta.forEach(categoria => {

      const boton =
        document.createElement("button");

      boton.type = "button";
      boton.className = "categoria-btn";
      boton.dataset.categoria = categoria.id;

      boton.textContent =
        traducir(categoria.nombre);

      categorias.appendChild(boton);

    });

    categorias.querySelectorAll(
      "[data-categoria]"
    ).forEach(boton => {

      boton.addEventListener(
        "click",
        () => {

          categoriaActual =
            boton.dataset.categoria;

          actualizarBotonesCategorias();
          filtrarMenu();

          if (menu) {
            menu.scrollIntoView({
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
              block: "start"
            });
          }

        }
      );

    });

    actualizarBotonesCategorias();
  }

  // =====================================
  // CATEGORÍA ACTIVA
  // =====================================

  function actualizarBotonesCategorias() {

    if (!categorias) return;

    categorias.querySelectorAll(
      "[data-categoria]"
    ).forEach(boton => {

      const activo =
        boton.dataset.categoria ===
        categoriaActual;

      boton.classList.toggle(
        "activo",
        activo
      );

      boton.classList.toggle(
        "active",
        activo
      );

      boton.setAttribute(
        "aria-pressed",
        String(activo)
      );

    });

  }

  // =====================================
  // CREAR TARJETA DE PRODUCTO
  // =====================================

  function crearProducto(producto) {

    const articulo =
      document.createElement("article");

    articulo.className = "producto";

    const nombre =
      traducir(producto.nombre);

    const descripcion =
      traducir(producto.descripcion);

    articulo.innerHTML = `
      <div class="producto-info">

        <h3 class="producto-nombre">
          ${escaparHTML(nombre)}
        </h3>

        ${
          descripcion
            ? `
              <p class="producto-descripcion">
                ${escaparHTML(descripcion)}
              </p>
            `
            : ""
        }

      </div>

      <div class="producto-precios">
        ${mostrarPrecio(producto)}
      </div>
    `;

    return articulo;
  }

  // =====================================
  // CREAR SECCIÓN DE CATEGORÍA
  // =====================================

  function crearSeccion(categoria) {

    const seccion =
      document.createElement("section");

    seccion.className = "seccion-menu";
    seccion.dataset.categoria = categoria.id;
    seccion.id = `seccion-${categoria.id}`;

    const titulo =
      document.createElement("h2");

    titulo.className = "titulo-categoria";
    titulo.textContent =
      traducir(categoria.nombre);

    seccion.appendChild(titulo);

    // Imagen de categoría.
    if (categoria.imagen) {

      const imagen =
        document.createElement("img");

      imagen.className = "imagen-categoria";
      imagen.src = categoria.imagen;
      imagen.alt =
        traducir(categoria.nombre);

      imagen.loading = "lazy";

      imagen.onerror = () => {
        imagen.remove();
      };

      seccion.appendChild(imagen);
    }

    // Nota de categoría.
    if (categoria.nota) {

      const nota =
        document.createElement("p");

      nota.className = "nota-categoria";
      nota.textContent =
        traducir(categoria.nota);

      seccion.appendChild(nota);
    }

    const contenedor =
      document.createElement("div");

    contenedor.className =
      "lista-productos";

    categoria.productos.forEach(
      producto => {

        contenedor.appendChild(
          crearProducto(producto)
        );

      }
    );

    seccion.appendChild(contenedor);

    return seccion;
  }

  // =====================================
  // RENDERIZAR MENÚ
  // =====================================

  function crearMenu() {

    if (!menu) {
      console.error(
        "DODITALY: No existe el elemento #menu en index.html"
      );
      return;
    }

    menu.innerHTML = "";

    carta.forEach(categoria => {

      menu.appendChild(
        crearSeccion(categoria)
      );

    });

    filtrarMenu();
  }

  // =====================================
  // BUSCADOR Y FILTROS
  // =====================================

  function normalizarTexto(valor) {

    return String(valor ?? "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();

  }

  function filtrarMenu() {

    if (!menu) return;

    const consulta = normalizarTexto(
      buscar ? buscar.value : ""
    );

    let totalVisibles = 0;

    menu.querySelectorAll(
      ".seccion-menu"
    ).forEach(seccion => {

      const idCategoria =
        seccion.dataset.categoria;

      const categoria =
        carta.find(
          item => item.id === idCategoria
        );

      if (!categoria) {
        seccion.hidden = true;
        return;
      }

      const categoriaPermitida =
        categoriaActual === "todos" ||
        categoriaActual === idCategoria;

      let visiblesEnCategoria = 0;

      const productosDOM =
        seccion.querySelectorAll(
          ".producto"
        );

      productosDOM.forEach(
        (articulo, indice) => {

          const producto =
            categoria.productos[indice];

          if (!producto) {
            articulo.hidden = true;
            return;
          }

          const contenido = normalizarTexto([
            traducir(producto.nombre),
            traducir(producto.descripcion),
            traducir(categoria.nombre)
          ].join(" "));

          const coincide =
            !consulta ||
            contenido.includes(consulta);

          const visible =
            categoriaPermitida &&
            coincide;

          articulo.hidden = !visible;

          if (visible) {
            visiblesEnCategoria++;
            totalVisibles++;
          }

        }
      );

      seccion.hidden =
        !categoriaPermitida ||
        visiblesEnCategoria === 0;

    });

    if (sinResultados) {

      sinResultados.hidden =
        totalVisibles > 0;

      sinResultados.textContent =
        traducir(textos.sinResultados);

    }
  }

  // =====================================
  // CAMBIAR IDIOMA
  // =====================================

  function cambiarIdioma(nuevoIdioma) {

    if (!idiomas.includes(nuevoIdioma)) {
      return;
    }

    idioma = nuevoIdioma;

    try { localStorage.setItem("doditaly-idioma", idioma); } catch {}

    actualizarTextos();
    crearNavegacion();
    crearMenu();

  }

  // =====================================
  // BOTONES DE IDIOMAS
  // =====================================

  document.querySelectorAll(
    "[data-lang]"
  ).forEach(boton => {

    boton.addEventListener(
      "click",
      () => {

        cambiarIdioma(
          boton.dataset.lang
        );

      }
    );

  });

  // =====================================
  // EVENTO DEL BUSCADOR
  // =====================================

  if (buscar) {

    buscar.addEventListener(
      "input",
      filtrarMenu
    );

  }

  // =====================================
  // VOLVER ARRIBA
  // =====================================

  if (arriba) {

    arriba.addEventListener(
      "click",
      () => {

        window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        });

      }
    );

  }

  // =====================================
  // ARRANQUE
  // =====================================

  const actualizarArriba = () => arriba.classList.toggle("visible", window.scrollY > 300);
  window.addEventListener("scroll", actualizarArriba, { passive: true });
  actualizarArriba();
  actualizarTextos();
  crearNavegacion();
  crearMenu();

  console.log(
    "DODITALY: menú inicializado correctamente."
  );

});

/* =========================================
   FIN DEL SCRIPT.JS
========================================= */

