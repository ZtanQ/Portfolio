/** Spanish text for stack.ts. Names and related projects come from there. */
export const groupsEs: Record<string, string> = {
  "Programming Languages": "Lenguajes de programación",
  "Data Analysis & Processing": "Análisis y procesamiento de datos",
  "Data Visualization": "Visualización de datos",
  Databases: "Bases de datos",
  "Machine Learning": "Machine learning",
  "Tools & Platforms": "Herramientas y plataformas",
  "Web Development": "Desarrollo web",
};

export const toolsEs: Record<
  string,
  { what: string; how: string; elsewhere?: string }
> = {
  Python: {
    what: "Un lenguaje de uso general y el más común para trabajar con datos.",
    how: "En todos los proyectos de datos de esta página, desde limpiar tablas hasta entrenar modelos.",
  },
  SQL: {
    what: "El lenguaje para hacerle preguntas a una base de datos.",
    how: "Para modelar usuarios, evaluaciones y resultados en la plataforma de orientación vocacional.",
  },
  Java: {
    what: "Un lenguaje muy usado en aplicaciones grandes de servidor.",
    how: "En el servidor de la plataforma de orientación vocacional.",
  },
  Polars: {
    what: "Una librería de Python para trabajar rápido con tablas grandes.",
    how: "En la limpieza de Smart Kitchen: 25,819 movimientos de inventario y seis reglas de calidad.",
  },
  Pandas: {
    what: "Una librería de Python para trabajar con tablas.",
    how: "Para preparar los préstamos de LendingClub y para repetir la limpieza de Smart Kitchen y confirmar que las dos versiones coinciden.",
  },
  Tableau: {
    what: "Una herramienta para crear dashboards interactivos.",
    how: "En el dashboard de Smart Kitchen: diez hojas, cuatro cifras clave y un filtro por hogar.",
  },
  "Power BI": {
    what: "La herramienta de Microsoft para reportes y dashboards.",
    how: "Para presentar resultados durante mis prácticas en Cirion Technologies.",
    elsewhere: "Practicante de Data Analytics, Cirion",
  },
  Streamlit: {
    what: "Una forma de convertir código de Python en una app web.",
    how: "En las apps de ALDIMI, el recomendador y los precios de Lima, para usar los modelos sin escribir código.",
  },
  Gradio: {
    what: "Una forma rápida de darle a un modelo una pantalla para probarlo.",
    how: "Para que cualquiera suba una foto a FruitGuard y reciba una respuesta.",
  },
  SQLite: {
    what: "Una base de datos pequeña que vive en un solo archivo.",
    how: "Para guardar juntos el inventario y las fichas de pacientes detrás del panel de ALDIMI.",
  },
  PostgreSQL: {
    what: "Una base de datos para aplicaciones con muchas tablas relacionadas.",
    how: "Para guardar usuarios, evaluaciones y resultados en la plataforma de orientación vocacional.",
  },
  "scikit-learn": {
    what: "Una librería de Python con los métodos más conocidos de machine learning.",
    how: "Para agrupar patrones de consumo en el recomendador y entrenar modelos en el proyecto de precios de Lima.",
  },
  XGBoost: {
    what: "Un modelo que combina muchos árboles de decisión pequeños.",
    how: "Para clasificar el riesgo clínico en ALDIMI. El F1 macro pasó de 0.61 con un solo árbol a 0.75.",
  },
  SHAP: {
    what: "Un método que muestra qué hizo subir o bajar una predicción.",
    how: "Para explicar cada resultado de riesgo en ALDIMI, porque el personal necesita revisarlo.",
  },
  OpenCV: {
    what: "Una librería para trabajar con imágenes.",
    how: "Para medir color, textura y forma en FruitGuard, y para encontrar la cuadrícula en la foto de un Kakuro.",
  },
  "OR-Tools": {
    what: "La librería de Google para problemas hechos de reglas.",
    how: "Para resolver el tablero de Kakuro una vez leídos sus números. 54 de 58 salieron bien.",
  },
  Git: {
    what: "Guarda el historial del código de un proyecto.",
    how: "En todos los proyectos. Las páginas de proyecto enlazan a los repositorios públicos.",
  },
  "Spring Boot": {
    what: "Un framework de Java para crear servicios web.",
    how: "En la API de la plataforma de orientación vocacional.",
  },
};
