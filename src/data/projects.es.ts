/**
 * Spanish text for projects.ts, by slug. Only words go here: figures, images,
 * links and technologies come from there, so both languages share them. Lists
 * follow the same order, and a list of another length stops the build.
 */
export type ProjectText = {
  title?: string;
  category: string;
  line: string;
  lede: string;
  images: readonly { alt: string; caption: string }[];
  myPart?: string;
  team?: string;
  course?: string;
  overview: string;
  problem: string;
  objective: string;
  data: {
    /** `value` only when the value has words in it. */
    facts?: readonly { label: string; value?: string }[];
    text: string;
  };
  methodology: { text: string; points: readonly string[]; note?: string };
  process: readonly { title: string; text: string }[];
  results: {
    charts?: readonly {
      title: string;
      note: string;
      rows: readonly { label: string; display?: string }[];
    }[];
    points: readonly string[];
  };
  limitations: readonly string[];
};

export const projectsEs: Record<string, ProjectText> = {
  "smart-kitchen-intelligence": {
    category: "Análisis de datos, dashboard",
    line: "Encuentra dónde pierden comida y dinero diez hogares, a partir de 25,819 movimientos de inventario.",
    lede: "¿Dónde pierden comida y dinero diez hogares? Un solo lugar de la cocina concentra el 97% de la pérdida.",
    images: [
      {
        alt: "Refrigerador, despensa y estante con la parte de la comida que se bota en cada uno: 37.5%, 18.1% y 4.1%. Al refrigerador le corresponden S/ 37,568.",
        caption: "Comida que se bota en cada lugar de la cocina",
      },
      {
        alt: "Gráfico de barras del dinero perdido por semana. La semana del 9 de marzo es la más alta, con S/ 4,918.",
        caption: "Dinero perdido por semana",
      },
      {
        alt: "Frutas y verduras seleccionadas: son el 86% del dinero perdido, S/ 33,278, y se guardan en el refrigerador.",
        caption: "Las frutas y verduras son el 86% del dinero perdido",
      },
      {
        alt: "El dashboard de Tableau: costo del desperdicio por semana y barras apiladas por lugar, donde la columna del refrigerador es mucho más alta que las demás.",
        caption: "El dashboard de Tableau hecho para el curso",
      },
    ],
    myPart:
      "Limpieza de datos, pipeline de calidad, dashboard de Tableau y PCA en el análisis",
    team: "3 personas",
    course: "Data Visualization, UPC, 2026",
    overview:
      "Limpiamos tres meses de registros de inventario de cocina e hicimos un dashboard que muestra dónde se pierde la comida y cuánto cuesta. La respuesta señala por dónde empezar: el refrigerador.",
    problem:
      "Los hogares botan comida sin saber dónde se va la mayor parte del dinero. La ONU estima que se pierde cerca del 17% de lo que compra un hogar.",
    objective:
      "Encontrar dónde se concentra la pérdida económica y qué mueve de verdad la tasa de desperdicio.",
    data: {
      facts: [
        { label: "Movimientos de inventario" },
        { label: "Productos" },
        { label: "Hogares" },
        { label: "Días, feb a may 2026" },
      ],
      text: "Los movimientos son simulados y están calibrados con datos reales de Instacart y del USDA. La pérdida simulada es 17.5% de lo comprado, cerca de lo que estima la ONU.",
    },
    methodology: {
      text: "Seis reglas de calidad, cada una revisada por separado:",
      points: [
        "Valores atípicos",
        "Nombres de categoría repetidos",
        "Referencias entre tablas",
        "Nulos estructurales",
        "Duplicados",
        "Fechas en un orden posible",
      ],
      note: "Uno de los primeros modelos dio un F1 perfecto de 1.0. Eso fue una alerta: los datos estaban filtrando la respuesta. Encontramos el origen en el pipeline y dejamos ese resultado fuera del informe.",
    },
    process: [
      { title: "Perfilar", text: "Buscar errores en los registros originales." },
      { title: "Limpiar", text: "Aplicar las seis reglas en Polars." },
      { title: "Verificar", text: "Repetirlo en Pandas y comparar." },
      { title: "Explorar", text: "Sumar PCA al análisis." },
      { title: "Mostrar", text: "Armar el dashboard de Tableau." },
    ],
    results: {
      charts: [
        {
          title: "El refrigerador concentra el 97% del dinero perdido",
          note: "Dinero perdido por lugar, en soles. Total: S/ 38,830",
          rows: [
            { label: "Refrigerador" },
            { label: "Despensa" },
            { label: "Estante" },
          ],
        },
        {
          title: "La semana del 9 de marzo fue la más cara",
          note: "Dinero perdido por semana en los diez hogares, en soles",
          rows: [
            { label: "9 feb" },
            { label: "16 feb" },
            { label: "23 feb" },
            { label: "2 mar" },
            { label: "9 mar" },
            { label: "16 mar" },
            { label: "23 mar" },
            { label: "30 mar" },
            { label: "6 abr" },
            { label: "13 abr" },
            { label: "20 abr" },
            { label: "27 abr" },
          ],
        },
      ],
      points: [
        "En el refrigerador se bota el 37.5% de las unidades que entran, frente al 4.1% del estante: 9.2 veces más.",
        "El dashboard de Tableau tiene diez hojas, cuatro cifras clave y un filtro por hogar.",
      ],
    },
    limitations: [
      "Los datos son simulados. Los hallazgos muestran una dirección; no reemplazan registros de hogares reales.",
      "En la simulación cada tipo de comida se guarda siempre en el mismo lugar, así que el lugar y la categoría dicen en parte lo mismo.",
    ],
  },
  "aldimi-predict": {
    category: "Machine learning",
    line: "Avisa a un albergue oncológico infantil qué insumos se acabarán y a qué pacientes revisar primero.",
    lede: "¿Qué insumos se le acabarán al albergue y qué paciente necesita atención primero?",
    images: [
      {
        alt: "Una despensa dibujada donde cada producto se llena según los días de stock que le quedan.",
        caption: "Días de stock que le quedan a cada producto",
      },
      {
        alt: "Un caso inventado con enfermedad avanzada, desnutrición severa y una infección. El sistema responde: revisar primero, con 63% de probabilidad.",
        caption: "Un caso inventado y la prioridad que le da el modelo",
      },
      {
        alt: "La misma despensa después de reponer para 50 familias. Todos los productos están en verde y la compra cuesta S/ 3,544.",
        caption: "La despensa después de comprar lo que falta",
      },
      {
        alt: "El panel de Streamlit: productos agotados, productos en riesgo, presupuesto de la próxima semana y pacientes con prioridad alta.",
        caption: "El panel de Streamlit hecho para el curso",
      },
      {
        alt: "El formulario de ingreso de un paciente nuevo con resultado sin urgencia y una nota que dice que el equipo clínico confirma cada caso.",
        caption: "Formulario de ingreso en la app de Streamlit",
      },
    ],
    myPart:
      "Ordené los datos, preparé el modelo e hice la primera versión de la interfaz",
    team: "4 personas",
    course: "Machine Learning, UPC, 2026",
    overview:
      "Un sistema para un albergue que recibe a niños con cáncer y a sus familias. Estima qué insumos faltarán en 7 y 14 días y ordena a los pacientes por riesgo clínico, para que el personal sepa dónde mirar primero.",
    problem:
      "El albergue funciona con recursos limitados. Necesita saber a tiempo qué insumos están por acabarse y qué pacientes necesitan más atención.",
    objective:
      "Dar una alerta temprana de faltantes y un nivel de riesgo por paciente, con una razón que el personal pueda revisar.",
    data: {
      facts: [
        { label: "Registros semanales de stock" },
        { label: "Semanas" },
        { label: "Variables por paciente" },
      ],
      text: "Los pacientes son sintéticos, simulados a partir de formularios reales del albergue. Las variables cubren nutrición, situación familiar y qué tan bien se sigue el tratamiento.",
    },
    methodology: {
      text: "Las decisiones que definieron el modelo:",
      points: [
        "F1 macro en lugar de accuracy, porque los niveles de riesgo no están balanceados y pasar por alto un caso grave cuesta más que una falsa alarma.",
        "XGBoost y Random Forest comparados con validación cruzada estratificada de 5 partes y búsqueda aleatoria de parámetros.",
        "Valores SHAP en cada predicción, para que el personal vea qué hizo subir o bajar el resultado.",
      ],
    },
    process: [
      { title: "Ordenar", text: "Armar el diccionario de datos y las tablas." },
      { title: "Línea base", text: "Empezar con un solo árbol de decisión." },
      { title: "Mejorar", text: "Entrenar XGBoost y comparar." },
      { title: "Explicar", text: "Sumar SHAP a cada resultado." },
      { title: "Entregar", text: "Una app de Streamlit sobre SQLite, con manual." },
    ],
    results: {
      charts: [
        {
          title: "XGBoost mejora al árbol único",
          note: "F1 macro del clasificador de riesgo clínico, de 0 a 1",
          rows: [{ label: "Árbol de decisión" }, { label: "XGBoost" }],
        },
      ],
      points: ["El mismo modelo XGBoost llega a un AUC de 0.87."],
    },
    limitations: [
      "Los datos de pacientes son sintéticos. Hay que probar el modelo con casos reales antes de que alguien dependa de él.",
      "Supone que los pacientes nuevos se parecen a los que vio al aprender. Si cambia a quién recibe el albergue, eso deja de cumplirse.",
    ],
  },
  "lima-apartment-prices": {
    title: "Precios de departamentos en Lima",
    category: "Machine learning, datos reales",
    line: "Estima el precio de oferta de un departamento en Lima con anuncios del banco central.",
    lede: "¿A cuánto debería anunciarse un departamento en Lima? El modelo se acerca más que la regla que usa el mercado.",
    images: [
      {
        alt: "Precio estimado de un departamento de 90 metros cuadrados en Miraflores, con su rango.",
        caption: "Una estimación para Miraflores, con su rango",
      },
      {
        alt: "Error típico de 10.9% para el sistema y 15.3% para la regla simple del mercado.",
        caption: "El modelo frente a la regla del mercado",
      },
      {
        alt: "Dieciocho distritos dibujados como edificios y ordenados por precio por metro cuadrado, de Barranco a Los Olivos.",
        caption: "Precio mediano por metro cuadrado en cada distrito",
      },
    ],
    myPart:
      "Agrupación de departamentos similares con K-Means, comparación de herramientas y evaluación por submercado",
    team: "4 personas",
    course: "Data Mining Tools, UPC, 2026",
    overview:
      "Un modelo que estima el precio de oferta de un departamento según su distrito, tamaño y características. Se probó con anuncios posteriores a los que usó para aprender.",
    problem:
      "En Lima los departamentos se suelen valorizar con una regla simple: el precio típico por metro cuadrado del distrito por el área. Esa regla ignora casi todo lo demás.",
    objective:
      "Superar esa regla en anuncios posteriores que el modelo nunca vio.",
    data: {
      facts: [
        { label: "Anuncios para entrenar, 2022 a 2024" },
        { label: "Anuncios para probar, 2025 a T1 2026" },
      ],
      text: "Anuncios reales de departamentos publicados por el Banco Central de Reserva del Perú (BCRP), con precios en dólares.",
    },
    methodology: {
      text: "Las decisiones principales:",
      points: [
        "Los modelos estiman el precio por metro cuadrado y luego lo multiplican por el área.",
        "K-Means agrupa departamentos con características parecidas, sin mirar el precio.",
        "La prueba usa solo anuncios posteriores, así que el modelo nunca ve el futuro.",
        "Cinco modelos se combinan con pesos: XGBoost, CatBoost, LightGBM, Random Forest y Ridge.",
      ],
    },
    process: [
      { title: "Limpiar", text: "Quitar duplicados y valores extremos." },
      { title: "Separar", text: "Dividir los anuncios por fecha." },
      { title: "Agrupar", text: "Encontrar departamentos parecidos." },
      { title: "Combinar", text: "Ajustar y ponderar los cinco modelos." },
      { title: "Explicar", text: "Valores SHAP y una app de Streamlit." },
    ],
    results: {
      charts: [
        {
          title: "El error baja 4.4 puntos",
          note: "Error mediano en 12,119 anuncios posteriores. Menos es mejor",
          rows: [
            { label: "Regla del mercado" },
            { label: "Solo Ridge" },
            { label: "Cinco modelos" },
          ],
        },
      ],
      points: [
        "El 46.5% de las estimaciones queda a 10% o menos del precio anunciado. Con la regla del mercado es el 33.1%.",
      ],
    },
    limitations: [
      "Estima el precio del anuncio, no el precio final de la venta.",
      "No conoce la dirección exacta, el piso ni el estado del departamento.",
      "No recibe la fecha, así que sus precios reflejan los años 2022 a 2024.",
    ],
  },
  fruitguard: {
    category: "Visión por computadora",
    line: "Mira la foto de una fruta y dice cuál es y si está fresca o malograda.",
    lede: "¿Puede una foto decir qué fruta es y si todavía está fresca?",
    images: [
      {
        alt: "Un puesto de mercado con fotos de frutas junto a una naranja malograda que el sistema clasificó bien.",
        caption: "Dieciséis fotos y la respuesta para una de ellas",
      },
      {
        alt: "Una naranja junto al contorno que el sistema encontró en ella, con una redondez de 0.55.",
        caption: "El contorno que mide el sistema",
      },
      {
        alt: "Cien puntos, noventa de ellos llenos, junto a cuatro fotos en las que el sistema se equivocó.",
        caption: "Respuestas correctas de cada 100 y cuatro errores",
      },
      {
        alt: "La app de Gradio con su respuesta para la foto de una manzana: fresca.",
        caption: "La app de Gradio hecha para el curso",
      },
    ],
    myPart: "Modelado y evaluación",
    team: "3 personas",
    course: "Proyecto de visión por computadora, UPC, 2025",
    overview:
      "Un clasificador que mide el color, la textura y la forma de una foto y elige entre 18 opciones: nueve frutas y verduras, cada una fresca o malograda.",
    problem:
      "Revisar productos a mano es lento y depende de quién mira. Una primera revisión con foto dejaría solo los casos dudosos para una persona.",
    objective:
      "Reconocer el producto y su estado a partir de una foto, con medidas que se puedan explicar.",
    data: {
      facts: [
        { label: "Fotos en el dataset público" },
        { label: "Fotos distintas usadas" },
        { label: "Clases" },
      ],
      text: "Un dataset público de Kaggle con productos frescos y malogrados. Muchas fotos están repetidas, así que las copias se quitaron antes de medir.",
    },
    methodology: {
      text: "Qué mira el sistema y cómo se probó:",
      points: [
        "Color en tres espacios: RGB, HSV y LAB.",
        "Textura, con HOG y una matriz de coocurrencia, porque el deterioro aparece como manchas y arrugas.",
        "Forma, a partir del contorno más grande de la foto.",
        "Cinco rondas de validación cruzada, con todas las versiones de una misma foto en el mismo lado.",
      ],
      note: "La primera versión reportaba 97.4%. Al revisarla, 4,040 de sus 6,738 fotos de prueba eran copias exactas de fotos de entrenamiento. Quitamos las copias y medimos de nuevo: 89.7%.",
    },
    process: [
      { title: "Limpiar", text: "Quitar las fotos repetidas." },
      { title: "Reducir", text: "Llevar cada foto a 128 por 128 píxeles." },
      { title: "Medir", text: "Color, textura y forma." },
      { title: "Clasificar", text: "Vota un random forest de 200 árboles." },
      { title: "Probar", text: "Una app de Gradio para fotos nuevas." },
    ],
    results: {
      charts: [
        {
          title: "Le cuestan la okra y los pepinos",
          note: "Fotos bien clasificadas: el total y las cuatro clases más débiles",
          rows: [
            { label: "Todas las fotos" },
            { label: "Naranja malograda" },
            { label: "Pepino malogrado" },
            { label: "Pepino fresco" },
            { label: "Okra malograda" },
          ],
        },
      ],
      points: [
        "20,261 de 22,593 fotos bien clasificadas.",
        "94.2% cuando solo tiene que decir si está fresco o malogrado. Detecta 95 de cada 100 productos malogrados.",
      ],
    },
    limitations: [
      "Cada foto muestra un solo tipo de producto, casi siempre sobre un fondo liso. No se probó en un mercado real.",
      "Solo ve el exterior. No puede decidir si algo es seguro para comer.",
    ],
  },
  "ski-recommender": {
    title: "Recomendador antidesperdicio",
    category: "Machine learning",
    line: "Sugiere qué usar o comprar después y da más peso a la comida que está por vencer.",
    lede: "¿Qué debería usar primero este hogar para que no termine en la basura?",
    images: [
      {
        alt: "La comida de un hogar ordenada por fecha de vencimiento, junto a una lista de sugerencias.",
        caption: "La comida de un hogar y sus sugerencias",
      },
      {
        alt: "Dos listas lado a lado. Con 60% del peso en el vencimiento, las uvas que vencen hoy pasan al primer lugar.",
        caption: "Cómo cambia la lista cuando el vencimiento pesa más",
      },
      {
        alt: "Otro hogar, donde nada vence en los próximos dos días.",
        caption: "Un hogar sin nada urgente",
      },
      {
        alt: "Treemap de la despensa de un hogar en la app de Streamlit, con colores según los días que faltan para el vencimiento.",
        caption: "La despensa en la app de Streamlit",
      },
      {
        alt: "Las sugerencias del día para un hogar en la app de Streamlit, tres de ellas marcadas como urgentes.",
        caption: "Sugerencias en la app de Streamlit",
      },
    ],
    myPart: "Modelado y despliegue",
    team: "3 personas",
    course: "UPC, 2026",
    overview:
      "El paso que sigue a Smart Kitchen Intelligence. El análisis muestra dónde se pierde la comida; este sistema sugiere qué usar o comprar antes de que pase.",
    problem:
      "La comida que está por vencer termina en la basura cuando nadie la usa a tiempo.",
    objective:
      "Recomendar productos que encajen con el hogar y, entre ellos, empujar los que vencen pronto.",
    data: {
      facts: [{ label: "Hogares" }, { label: "Productos" }],
      text: "Compras y consumo simulados, calibrados con patrones de Instacart y un catálogo de OpenFoodFacts.",
    },
    methodology: {
      text: "Se suman tres señales:",
      points: [
        "Qué tan parecido es un producto a lo que el hogar ya usa (TF-IDF).",
        "Qué usan otros hogares (ALS implícito).",
        "Qué tan pronto vence el producto.",
      ],
      note: "También probamos una cuarta señal, PageRank sobre un grafo de productos. Su mejor peso fue cero, así que no cambia el resultado, y lo dejamos escrito.",
    },
    process: [
      { title: "Agrupar", text: "Encontrar patrones de consumo." },
      { title: "Puntuar", text: "Calcular las tres señales." },
      { title: "Combinar", text: "Buscar los mejores pesos." },
      { title: "Probar", text: "Ocultar productos de las canastas y predecirlos." },
      { title: "Usar", text: "Una app de Streamlit para cada hogar." },
    ],
    results: {
      charts: [
        {
          title: "Puede sugerir todos los productos, no solo los populares",
          note: "Parte de los 50 productos que cada método llega a recomendar",
          rows: [{ label: "Recomendador" }, { label: "Por popularidad" }],
        },
      ],
      points: [
        "La agrupación de patrones de consumo tiene un Silhouette de 0.65 con menos de 0.3% de ruido. Eso mide los grupos, no las recomendaciones.",
      ],
    },
    limitations: [
      "No se probó con usuarios reales.",
      "La parte que aprende de otros hogares necesita muchos para funcionar bien.",
    ],
  },
  "lendingclub-loans": {
    title: "Préstamos de LendingClub",
    category: "Análisis de datos",
    line: "Prepara y explora datos de préstamos para ver qué acompaña al impago.",
    lede: "¿Qué tienen en común los préstamos que nunca se pagaron? El grado dice mucho más que el ingreso.",
    images: [
      {
        alt: "Siete barras, del grado A al G. La parte impaga crece de 6% a 50%.",
        caption: "Préstamos impagos por grado",
      },
      {
        alt: "Cien monedas para el grado G: 50 pagadas y 50 impagas.",
        caption: "La mitad de los préstamos de grado G no se pagó",
      },
      {
        alt: "Ingreso mediano de USD 65,000 en los préstamos pagados y USD 60,000 en los impagos, junto a la parte impaga de los grados A y G.",
        caption: "El ingreso cambia poco entre los dos grupos",
      },
    ],
    course: "Gestión de Datos, UPC, 2026",
    overview:
      "Preparación y exploración de préstamos de LendingClub, una plataforma de Estados Unidos. El proyecto limpia y documenta los datos y mira qué separa a los préstamos pagados de los impagos.",
    problem:
      "Antes de estudiar el riesgo de un préstamo, los datos tienen que estar limpios, documentados y limitados a préstamos que de verdad terminaron.",
    objective:
      "Dejar un dataset listo para estudiar el riesgo de impago y describir qué lo acompaña.",
    data: {
      facts: [
        { label: "Préstamos con resultado final" },
        { label: "No se pagaron" },
        { label: "Años", value: "2007 a 2018" },
      ],
      text: "Datos reales, con montos en dólares. Otros 912,609 préstamos quedaron fuera porque seguían abiertos.",
    },
    methodology: {
      text: "Cómo se armó la comparación:",
      points: [
        "Solo préstamos que terminaron, pagados o castigados.",
        "Comparación por grado, la calificación que LendingClub da a cada préstamo.",
        "Comparación por ingreso anual y por deuda frente al ingreso.",
      ],
    },
    process: [
      { title: "Entender", text: "Definir la pregunta y las fuentes." },
      { title: "Filtrar", text: "Quedarse con los préstamos que terminaron." },
      { title: "Preparar", text: "Limpiar y documentar con Pandas." },
      { title: "Explorar", text: "Comparar los dos grupos." },
    ],
    results: {
      charts: [
        {
          title: "La parte impaga crece con cada grado",
          note: "Préstamos impagos en cada grado, de A (más seguro) a G (más riesgoso)",
          rows: [
            { label: "Grado A" },
            { label: "Grado B" },
            { label: "Grado C" },
            { label: "Grado D" },
            { label: "Grado E" },
            { label: "Grado F" },
            { label: "Grado G" },
          ],
        },
      ],
      points: [
        "El ingreso anual mediano es de USD 65,000 en los préstamos pagados y USD 60,000 en los impagos. Por sí solo no los separa bien.",
      ],
    },
    limitations: [
      "No hay un modelo predictivo. El proyecto prepara y explora; no dice si un préstamo nuevo se pagará.",
      "El grado va de la mano con el impago, pero eso no prueba que sea la causa.",
    ],
  },
  "kakuro-from-a-photo": {
    title: "Kakuro desde una foto",
    category: "Visión por computadora",
    line: "Lee la foto de un acertijo numérico y lo resuelve.",
    lede: "¿Puede una computadora resolver un acertijo numérico solo con una foto?",
    images: [
      {
        alt: "La foto de un tablero de Kakuro junto a su solución.",
        caption: "La foto y el tablero resuelto",
      },
      {
        alt: "Dos grupos de 58 puntos: 56 tableros con la cuadrícula bien leída y 54 bien resueltos.",
        caption: "Resultados en 58 imágenes",
      },
      {
        alt: "Un tablero de 7 por 7 con una fila completa: 3, 7 y 2 suman 12.",
        caption: "Cómo funciona una pista del tablero",
      },
    ],
    course: "Tópicos en Ciencias de la Computación, UPC, 2026",
    overview:
      "Un Kakuro es un crucigrama hecho de sumas. El sistema encuentra el tablero en una foto, lee las pistas, lo resuelve y dibuja la respuesta sobre la imagen.",
    problem:
      "Pasar un acertijo de papel a la computadora celda por celda es lento, y un solo número equivocado puede dejarlo sin solución.",
    objective:
      "Ir de la foto a la solución sin escribir nada, y avisar cuando una pista no se puede leer.",
    data: {
      facts: [
        { label: "Imágenes" },
        { label: "Digitales" },
        { label: "Fotos de papel" },
        { label: "Fotos de pantalla" },
      ],
      text: "Tableros de 3 por 3 a 7 por 7, cada uno con su respuesta correcta guardada. Algunas fotos están inclinadas, borrosas o con sombras a propósito.",
    },
    methodology: {
      text: "Dos partes que trabajan juntas:",
      points: [
        "Visión: OpenCV encuentra la cuadrícula y Tesseract lee las sumas.",
        "Reglas: OR-Tools busca números que cumplan todas las sumas sin repetir dígitos.",
        "Una pista que no encaja puede cambiarse por un dígito parecido, como 3 por 8, con un costo.",
        "Si una pista no se puede leer, el sistema no da respuesta en lugar de inventar una.",
      ],
    },
    process: [
      { title: "Encontrar", text: "Ubicar el tablero en la foto." },
      { title: "Enderezar", text: "Corregir la perspectiva." },
      { title: "Leer", text: "Separar las celdas y leer las pistas." },
      { title: "Resolver", text: "Aplicar las reglas del acertijo." },
      { title: "Dibujar", text: "Escribir la respuesta en la imagen." },
    ],
    results: {
      charts: [
        {
          title: "Las imágenes digitales salen siempre; las fotos cuestan más",
          note: "Tableros bien resueltos según el tipo de imagen",
          rows: [
            { label: "Digital", display: "31 de 31" },
            { label: "Papel", display: "16 de 19" },
            { label: "Pantalla", display: "7 de 8" },
            { label: "Total", display: "54 de 58" },
          ],
        },
      ],
      points: [
        "Las celdas por llenar se encontraron bien en 56 de 58 imágenes.",
        "487 de 503 pistas se leyeron bien a la primera.",
        "De los cuatro tableros que falló, en tres no dio respuesta. En uno mostró un tablero válido que no era el real.",
      ],
    },
    limitations: [
      "Las sombras fuertes, los ángulos extremos o la baja resolución pueden hacerlo fallar.",
    ],
  },
  "career-assessment-platform": {
    title: "Plataforma de orientación vocacional",
    category: "Plataforma web",
    line: "Plataforma de orientación vocacional con una API web y una base de datos relacional. Java, Spring Boot y PostgreSQL.",
    lede: "Una plataforma de orientación vocacional con una API web y una base de datos relacional.",
    images: [],
    course: "Proyecto de curso, 2024",
    overview:
      "Una herramienta de autoevaluación que guarda un perfil por usuario y devuelve recomendaciones.",
    problem:
      "Una autoevaluación sirve más cuando el perfil y los resultados se pueden volver a consultar.",
    objective:
      "Construir una evaluación estructurada con perfiles y recomendaciones que se puedan consultar.",
    data: {
      text: "No hay dataset. La base de datos tiene filas de ejemplo, y la plataforma nunca guardó evaluaciones de usuarios reales.",
    },
    methodology: {
      text: "Dos decisiones de diseño:",
      points: [
        "Tablas separadas para usuarios, evaluaciones y resultados, para evitar consultas pesadas al armar las recomendaciones.",
        "Perfiles y puntajes detrás de una API REST en Spring Boot.",
      ],
    },
    process: [
      { title: "Modelar", text: "Diseñar la base de datos." },
      { title: "Construir", text: "Escribir la API en Spring Boot." },
      { title: "Conectar", text: "Unirla con el frontend web." },
    ],
    results: {
      points: [
        "Una plataforma que funciona, con su propia base de datos y endpoints documentados.",
      ],
    },
    limitations: ["Nunca llegó a producción."],
  },
};
