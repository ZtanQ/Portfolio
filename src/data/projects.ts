import type { Lang } from "@/i18n/lang";
import { projectsEs, type ProjectText } from "./projects.es";

/**
 * Every project on the site, in gallery order.
 *
 * A figure only goes in here when it can be traced to the project's report,
 * notebook or repository. `myPart`, `team` and `course` stay empty when they
 * have not been confirmed, and the page leaves the row out.
 *
 * The Spanish text is in projects.es.ts.
 */

export type ProjectImage = {
  src: string;
  alt: string;
  /** Shown under the image in the project page viewer. */
  caption: string;
};

export type BarChart = {
  kind: "bars";
  title: string;
  note: string;
  /** Value that fills the whole track. */
  max: number;
  rows: readonly {
    label: string;
    value: number;
    display: string;
    highlight?: true;
  }[];
};

export type ColumnChart = {
  kind: "columns";
  title: string;
  note: string;
  rows: readonly { label: string; value: number; display: string }[];
};

export type Chart = BarChart | ColumnChart;

export type Project = {
  slug: string;
  title: string;
  year: number;
  category: string;
  /** One line for the gallery. */
  line: string;
  /** Question and answer that open the project page. */
  lede: string;
  /** Screen size in the gallery. Projects without one go to "Other work". */
  size?: "large" | "small";
  /** The first image is the screen in the gallery and in the page header. */
  images: readonly ProjectImage[];
  myPart?: string;
  team?: string;
  course?: string;
  repos: readonly { url: string }[];
  overview: string;
  problem: string;
  objective: string;
  data: {
    facts?: readonly { label: string; value: string }[];
    text: string;
  };
  methodology: { text: string; points: readonly string[]; note?: string };
  process: readonly { title: string; text: string }[];
  results: {
    charts?: readonly Chart[];
    points: readonly string[];
  };
  limitations: readonly string[];
  /** Names as written in `stack.ts` when the tool is listed there. */
  technologies: readonly string[];
};

const projectsEn: readonly Project[] = [
  {
    slug: "smart-kitchen-intelligence",
    title: "Smart Kitchen Intelligence",
    year: 2026,
    category: "Data analytics, dashboard",
    line: "Finds where ten households lose food and money, from 25,819 stock movements.",
    lede: "Where do ten households lose food and money? One place in the kitchen holds 97% of the loss.",
    size: "large",
    images: [
      {
        src: "/projects/smart-kitchen-dashboard.webp",
        alt: "Refrigerator, pantry and shelf with the share of food each one wastes: 37.5%, 18.1% and 4.1%. The refrigerator accounts for S/ 37,568.",
        caption: "Food wasted in each place of the kitchen",
      },
      {
        src: "/projects/smart-kitchen-semanas.webp",
        alt: "Bar chart of money lost per week. The week of March 9 is the highest, with S/ 4,918.",
        caption: "Money lost per week",
      },
      {
        src: "/projects/smart-kitchen-tipo.webp",
        alt: "Fruit and vegetables selected: they make up 86% of the money lost, S/ 33,278, and they are kept in the refrigerator.",
        caption: "Fruit and vegetables make up 86% of the money lost",
      },
      {
        src: "/projects/smart-kitchen-tableau.webp",
        alt: "The Tableau dashboard: cost of waste over the weeks and stacked bars by storage location, where the refrigerator column is far taller than the others.",
        caption: "The Tableau dashboard made for the course",
      },
    ],
    myPart:
      "Data cleaning, quality pipeline, Tableau dashboard, PCA in the analysis",
    team: "3 people",
    course: "Data Visualization, UPC, 2026",
    repos: [{ url: "https://github.com/ZtanQ/Smart_Kitchen" }],
    overview:
      "We cleaned three months of kitchen stock records and built a dashboard that shows where food is lost and how much it costs. The answer points to one place to act on first: the refrigerator.",
    problem:
      "Households throw food away without knowing where most of the money goes. The UN estimates the loss at about 17% of what a household buys.",
    objective:
      "Find where the economic loss concentrates and what actually moves the waste rate.",
    data: {
      facts: [
        { label: "Stock movements", value: "25,819" },
        { label: "Products", value: "50" },
        { label: "Households", value: "10" },
        { label: "Days, Feb to May 2026", value: "90" },
      ],
      text: "The movements are simulated and calibrated with real data from Instacart and the USDA. The simulated loss is 17.5% of purchases, close to the UN estimate.",
    },
    methodology: {
      text: "Six quality rules, each one checked on its own:",
      points: [
        "Outliers",
        "Category names that mean the same",
        "References between tables",
        "Structural nulls",
        "Duplicates",
        "Dates in a possible order",
      ],
      note: "An early model scored a perfect F1 of 1.0. That was a warning: the data was leaking the answer. We traced it to the pipeline and kept the result out of the report.",
    },
    process: [
      { title: "Profile", text: "Look for errors in the raw records." },
      { title: "Clean", text: "Apply the six rules in Polars." },
      { title: "Check", text: "Repeat it in Pandas and compare." },
      { title: "Explore", text: "Add PCA to the analysis." },
      { title: "Show", text: "Build the Tableau dashboard." },
    ],
    results: {
      charts: [
        {
          kind: "bars",
          title: "The refrigerator accounts for 97% of the money lost",
          note: "Money lost by location, in soles. Total: S/ 38,830",
          max: 37568,
          rows: [
            {
              label: "Refrigerator",
              value: 37568,
              display: "S/ 37,568",
              highlight: true,
            },
            { label: "Pantry", value: 993, display: "S/ 993" },
            { label: "Shelf", value: 270, display: "S/ 270" },
          ],
        },
        {
          kind: "columns",
          title: "The week of March 9 was the most expensive",
          note: "Money lost per week in the ten households, in soles",
          rows: [
            { label: "9 Feb", value: 562.5, display: "S/ 563" },
            { label: "16 Feb", value: 2124, display: "S/ 2,124" },
            { label: "23 Feb", value: 3279.5, display: "S/ 3,280" },
            { label: "2 Mar", value: 3806.5, display: "S/ 3,807" },
            { label: "9 Mar", value: 4918, display: "S/ 4,918" },
            { label: "16 Mar", value: 4372.5, display: "S/ 4,373" },
            { label: "23 Mar", value: 4011.5, display: "S/ 4,012" },
            { label: "30 Mar", value: 3250.5, display: "S/ 3,251" },
            { label: "6 Apr", value: 3386, display: "S/ 3,386" },
            { label: "13 Apr", value: 3130, display: "S/ 3,130" },
            { label: "20 Apr", value: 3407.5, display: "S/ 3,408" },
            { label: "27 Apr", value: 2582, display: "S/ 2,582" },
          ],
        },
      ],
      points: [
        "The refrigerator wastes 37.5% of the units that go in, against 4.1% on the shelf: 9.2 times more.",
        "The Tableau dashboard has ten sheets, four key figures and a filter by household.",
      ],
    },
    limitations: [
      "The data is simulated. The findings show a direction; they do not replace records from real homes.",
      "In the simulation each type of food is always kept in the same place, so location and category partly say the same thing.",
    ],
    technologies: ["Python", "Polars", "Pandas", "scikit-learn", "Tableau"],
  },
  {
    slug: "aldimi-predict",
    title: "ALDIMI Predict",
    year: 2026,
    category: "Machine learning",
    line: "Warns a children’s oncology shelter which supplies will run out and which patients to check first.",
    lede: "Which supplies will the shelter run out of, and which patient needs attention first?",
    size: "small",
    images: [
      {
        src: "/projects/aldimi-app.webp",
        alt: "A drawn pantry where each product is filled according to how many days of stock are left.",
        caption: "Days of stock left for each product",
      },
      {
        src: "/projects/aldimi-prioridad.webp",
        alt: "A made-up case with advanced disease, severe malnutrition and an infection. The system answers: check first, with 63% probability.",
        caption: "A made-up case and the priority the model gives it",
      },
      {
        src: "/projects/aldimi-repuesta.webp",
        alt: "The same pantry after restocking for 50 families. Every product is green and the purchase costs S/ 3,544.",
        caption: "The pantry after buying what is missing",
      },
      {
        src: "/projects/aldimi-dashboard.webp",
        alt: "The Streamlit panel: products out of stock, products at risk, next week's budget and patients flagged high priority.",
        caption: "The Streamlit panel made for the course",
      },
      {
        src: "/projects/aldimi-risk.webp",
        alt: "The intake form for a new patient returning a verdict of no urgency, with a note that the clinical team confirms every case.",
        caption: "Intake form in the Streamlit app",
      },
    ],
    myPart:
      "Organized the data, prepared the model and built the first version of the interface",
    team: "4 people",
    course: "Machine Learning, UPC, 2026",
    repos: [{ url: "https://github.com/itosh10110/ALDIMI" }],
    overview:
      "A system for a shelter that houses children with cancer and their families. It estimates which supplies will run short in 7 and 14 days and sorts patients by clinical risk, so the staff know where to look first.",
    problem:
      "The shelter runs on limited resources. It needs to know in time which supplies are about to run out and which patients need more attention.",
    objective:
      "Give an early warning of shortages and a risk level for each patient, with a reason the staff can check.",
    data: {
      facts: [
        { label: "Weekly stock records", value: "5,460" },
        { label: "Weeks", value: "52" },
        { label: "Variables per patient", value: "34" },
      ],
      text: "The patients are synthetic, simulated from the shelter’s real forms. The variables cover nutrition, family situation and how well the treatment is being followed.",
    },
    methodology: {
      text: "The choices that shaped the model:",
      points: [
        "Macro F1 instead of accuracy, because the risk levels are not balanced and missing a serious case costs more than a false alarm.",
        "XGBoost and Random Forest compared with 5-fold stratified cross-validation and a random search of parameters.",
        "SHAP values for every prediction, so the staff can see what pushed the result up or down.",
      ],
    },
    process: [
      { title: "Organize", text: "Build the data dictionary and the tables." },
      { title: "Baseline", text: "Start with a single decision tree." },
      { title: "Improve", text: "Train XGBoost and compare." },
      { title: "Explain", text: "Add SHAP to each result." },
      { title: "Deliver", text: "A Streamlit app over SQLite, with a manual." },
    ],
    results: {
      charts: [
        {
          kind: "bars",
          title: "XGBoost improves on the single tree",
          note: "Macro F1 of the clinical risk classifier, from 0 to 1",
          max: 1,
          rows: [
            { label: "Decision tree", value: 0.61, display: "0.61" },
            { label: "XGBoost", value: 0.75, display: "0.75", highlight: true },
          ],
        },
      ],
      points: ["The same XGBoost model reaches an AUC of 0.87."],
    },
    limitations: [
      "The patient data is synthetic. The model has to be tested with real cases before anyone relies on it.",
      "It assumes new patients look like the ones it learned from. A change in who the shelter admits would break that.",
    ],
    technologies: [
      "Python",
      "XGBoost",
      "scikit-learn",
      "SHAP",
      "SQLite",
      "Streamlit",
    ],
  },
  {
    slug: "lima-apartment-prices",
    title: "Lima apartment prices",
    year: 2026,
    category: "Machine learning, real data",
    line: "Estimates the asking price of an apartment in Lima from central bank listings.",
    lede: "How much should an apartment in Lima be listed for? The model gets closer than the rule the market uses.",
    size: "small",
    images: [
      {
        src: "/projects/precios-lima.webp",
        alt: "A price estimate for a 90 square meter apartment in Miraflores, with its range.",
        caption: "An estimate for Miraflores, with its range",
      },
      {
        src: "/projects/precios-acierto.webp",
        alt: "Typical error of 10.9% for the system and 15.3% for the simple market rule.",
        caption: "The model against the market rule",
      },
      {
        src: "/projects/precios-distritos.webp",
        alt: "Eighteen districts drawn as buildings and sorted by price per square meter, from Barranco to Los Olivos.",
        caption: "Median price per square meter by district",
      },
    ],
    myPart:
      "Grouping of similar apartments with K-Means, tool comparison and evaluation by submarket",
    team: "4 people",
    course: "Data Mining Tools, UPC, 2026",
    repos: [{ url: "https://github.com/ZtanQ/precios-departamentos-lima" }],
    overview:
      "A model that estimates the listing price of an apartment from its district, size and features. It was tested on listings that came after the ones it learned from.",
    problem:
      "Apartments in Lima are usually priced with a simple rule: the typical price per square meter of the district times the area. It ignores almost everything else about the apartment.",
    objective: "Beat that rule on later listings the model has never seen.",
    data: {
      facts: [
        { label: "Listings to train, 2022 to 2024", value: "28,117" },
        { label: "Listings to test, 2025 to Q1 2026", value: "12,119" },
      ],
      text: "Real apartment listings published by the Central Reserve Bank of Peru (BCRP), with prices in US dollars.",
    },
    methodology: {
      text: "The main choices:",
      points: [
        "The models estimate the price per square meter and then multiply by the area.",
        "K-Means groups apartments with similar features, without looking at the price.",
        "The test uses only later listings, so the model never sees the future.",
        "Five models are combined with weights: XGBoost, CatBoost, LightGBM, Random Forest and Ridge.",
      ],
    },
    process: [
      { title: "Clean", text: "Remove duplicates and extreme values." },
      { title: "Split", text: "Separate the listings by date." },
      { title: "Group", text: "Find similar apartments." },
      { title: "Combine", text: "Tune and weigh the five models." },
      { title: "Explain", text: "SHAP values and a Streamlit app." },
    ],
    results: {
      charts: [
        {
          kind: "bars",
          title: "The error goes down by 4.4 points",
          note: "Median error on 12,119 later listings. Lower is better",
          max: 15.32,
          rows: [
            { label: "Market rule", value: 15.32, display: "15.3%" },
            { label: "Ridge alone", value: 12.25, display: "12.3%" },
            {
              label: "Five models",
              value: 10.89,
              display: "10.9%",
              highlight: true,
            },
          ],
        },
      ],
      points: [
        "46.5% of the estimates land within 10% of the listed price. With the market rule it is 33.1%.",
      ],
    },
    limitations: [
      "It estimates the price in the listing, not the final price of the sale.",
      "It does not know the exact address, the floor or the condition of the apartment.",
      "It does not receive the date, so its prices reflect 2022 to 2024.",
    ],
    technologies: [
      "Python",
      "Pandas",
      "scikit-learn",
      "XGBoost",
      "SHAP",
      "Streamlit",
      "CatBoost",
      "LightGBM",
      "Optuna",
    ],
  },
  {
    slug: "fruitguard",
    title: "FruitGuard",
    year: 2025,
    category: "Computer vision",
    line: "Looks at a photo of a fruit and says what it is and whether it is fresh or rotten.",
    lede: "Can a photo tell which fruit this is, and whether it is still fresh?",
    size: "small",
    images: [
      {
        src: "/projects/fruitguard-demo.webp",
        alt: "A market stall of fruit photos next to a rotten orange that the system classified correctly.",
        caption: "Sixteen photos and the answer for one of them",
      },
      {
        src: "/projects/fruitguard-vista.webp",
        alt: "An orange next to the outline the system found in it, with a roundness of 0.55.",
        caption: "The outline the system measures",
      },
      {
        src: "/projects/fruitguard-resultado.webp",
        alt: "One hundred dots, ninety of them filled, next to four photos the system got wrong.",
        caption: "Correct answers out of 100, and four mistakes",
      },
      {
        src: "/projects/fruitguard-gradio.webp",
        alt: "The Gradio app returning its answer for a photo of an apple: fresh.",
        caption: "The Gradio app made for the course",
      },
    ],
    myPart: "Modeling and evaluation",
    team: "3 people",
    course: "Computer vision project, UPC, 2025",
    repos: [{ url: "https://github.com/Dreelliot/FruitGuard" }],
    overview:
      "A classifier that measures the color, texture and shape of a photo and decides between 18 options: nine fruits and vegetables, each one fresh or rotten.",
    problem:
      "Checking produce by hand is slow and depends on who is looking. A first check with a photo would leave only the doubtful cases for a person.",
    objective:
      "Recognize the produce and its state from a photo, using measurements that can be explained.",
    data: {
      facts: [
        { label: "Photos in the public dataset", value: "30,357" },
        { label: "Distinct photos used", value: "22,593" },
        { label: "Classes", value: "18" },
      ],
      text: "A public Kaggle dataset of fresh and rotten produce. Many of its photos are repeated, so the copies were removed before measuring.",
    },
    methodology: {
      text: "What the system looks at, and how it was tested:",
      points: [
        "Color in three color spaces: RGB, HSV and LAB.",
        "Texture, with HOG and a co-occurrence matrix, because decay shows up as spots and wrinkles.",
        "Shape, from the largest outline in the photo.",
        "Five rounds of cross-validation, with every version of the same photo kept on the same side.",
      ],
      note: "The first version reported 97.4%. When we reviewed it, 4,040 of its 6,738 test photos were exact copies of training photos. We removed the copies and measured again: 89.7%.",
    },
    process: [
      { title: "Clean", text: "Remove the repeated photos." },
      { title: "Reduce", text: "Bring each photo to 128 by 128 pixels." },
      { title: "Measure", text: "Color, texture and shape." },
      { title: "Classify", text: "A random forest of 200 trees votes." },
      { title: "Try", text: "A Gradio app for new photos." },
    ],
    results: {
      charts: [
        {
          kind: "bars",
          title: "It struggles with okra and cucumbers",
          note: "Photos classified correctly: all of them, and the four weakest classes",
          max: 100,
          rows: [
            {
              label: "All photos",
              value: 89.7,
              display: "89.7%",
              highlight: true,
            },
            { label: "Rotten orange", value: 69, display: "69.0%" },
            { label: "Rotten cucumber", value: 63.4, display: "63.4%" },
            { label: "Fresh cucumber", value: 47.7, display: "47.7%" },
            { label: "Rotten okra", value: 6.2, display: "6.2%" },
          ],
        },
      ],
      points: [
        "20,261 of 22,593 photos classified correctly.",
        "94.2% when it only has to say fresh or rotten. It detects 95 of every 100 rotten items.",
      ],
    },
    limitations: [
      "Each photo shows one kind of produce, almost always on a plain background. It was not tested in a real market.",
      "It only sees the outside. It cannot decide whether something is safe to eat.",
    ],
    technologies: ["Python", "OpenCV", "scikit-learn", "Gradio", "scikit-image"],
  },
  {
    slug: "ski-recommender",
    title: "Anti-waste recommender",
    year: 2026,
    category: "Machine learning",
    line: "Suggests what to use or buy next, giving more weight to food about to expire.",
    lede: "What should this household use first, so it does not end up in the trash?",
    size: "small",
    images: [
      {
        src: "/projects/antiwaste-app.webp",
        alt: "One household’s food sorted by expiry date, next to a list of suggestions.",
        caption: "One household’s food and the suggestions for it",
      },
      {
        src: "/projects/antiwaste-peso.webp",
        alt: "Two lists side by side. With 60% of the weight on expiry, grapes that expire today move to the top.",
        caption: "How the list changes when expiry weighs more",
      },
      {
        src: "/projects/antiwaste-hogar.webp",
        alt: "Another household, where nothing expires in the next two days.",
        caption: "A household with nothing urgent",
      },
      {
        src: "/projects/ski-treemap.webp",
        alt: "Treemap of one household's pantry in the Streamlit app, colored by days to expiry.",
        caption: "The pantry in the Streamlit app",
      },
      {
        src: "/projects/ski-suggestions.webp",
        alt: "The day's suggestions for one household in the Streamlit app, three of them marked urgent.",
        caption: "Suggestions in the Streamlit app",
      },
    ],
    myPart: "Modeling and deployment",
    team: "3 people",
    course: "UPC, 2026",
    repos: [{ url: "https://github.com/jose-melgar/Smart-Kitchen-Intelligence" }],
    overview:
      "The next step after Smart Kitchen Intelligence. The analysis shows where food is lost; this system suggests what to use or buy before that happens.",
    problem:
      "Food that is about to expire ends up in the trash when nobody uses it in time.",
    objective:
      "Recommend products that fit the household and, among them, push the ones that expire soon.",
    data: {
      facts: [
        { label: "Households", value: "10" },
        { label: "Products", value: "50" },
      ],
      text: "Simulated purchases and consumption, calibrated with Instacart patterns and an OpenFoodFacts catalog.",
    },
    methodology: {
      text: "Three signals are added together:",
      points: [
        "How similar a product is to what the household already uses (TF-IDF).",
        "What other households use (implicit ALS).",
        "How soon the product expires.",
      ],
      note: "We also tried a fourth signal, PageRank over a graph of products. The best weight for it was zero, so it does not change the result, and we wrote that down.",
    },
    process: [
      { title: "Group", text: "Find consumption patterns." },
      { title: "Score", text: "Calculate the three signals." },
      { title: "Combine", text: "Look for the best weights." },
      { title: "Test", text: "Hide items from baskets and predict them." },
      { title: "Use", text: "A Streamlit app for each household." },
    ],
    results: {
      charts: [
        {
          kind: "bars",
          title: "It can suggest every product, not only the popular ones",
          note: "Share of the 50 products that each method gets to recommend",
          max: 100,
          rows: [
            {
              label: "Recommender",
              value: 100,
              display: "100%",
              highlight: true,
            },
            { label: "By popularity", value: 22, display: "22%" },
          ],
        },
      ],
      points: [
        "The grouping of consumption patterns has a Silhouette of 0.65 with less than 0.3% noise. That measures the groups, not the recommendations.",
      ],
    },
    limitations: [
      "It was not tested with real users.",
      "The part that learns from other households needs many of them to work well.",
    ],
    technologies: [
      "Python",
      "scikit-learn",
      "Streamlit",
      "implicit (ALS)",
      "NetworkX",
    ],
  },
  {
    slug: "lendingclub-loans",
    title: "LendingClub loans",
    year: 2026,
    category: "Data analytics",
    line: "Prepares and explores loan data to see what goes with not paying back.",
    lede: "What do loans that were never paid back have in common? The grade says much more than the income.",
    size: "small",
    images: [
      {
        src: "/projects/lendingclub-grados.webp",
        alt: "Seven bars, from grade A to G. The unpaid share grows from 6% to 50%.",
        caption: "Unpaid loans by grade",
      },
      {
        src: "/projects/lendingclub-eda.webp",
        alt: "One hundred coins for grade G: 50 paid and 50 not paid.",
        caption: "Half of the grade G loans were not paid back",
      },
      {
        src: "/projects/lendingclub-ingreso.webp",
        alt: "Median income of USD 65,000 for paid loans and USD 60,000 for unpaid ones, next to the unpaid share in grades A and G.",
        caption: "Income changes little between both groups",
      },
    ],
    course: "Data Management, UPC, 2026",
    repos: [{ url: "https://github.com/ZtanQ/TB1_LendingClub" }],
    overview:
      "Preparation and exploration of loans from LendingClub, a lending platform in the United States. The project cleans and documents the data and looks at what separates paid loans from unpaid ones.",
    problem:
      "Before studying the risk of a loan, the data has to be clean, documented and limited to loans that have really ended.",
    objective:
      "Leave a dataset ready to study default risk and describe what goes with it.",
    data: {
      facts: [
        { label: "Loans with a final result", value: "1,348,059" },
        { label: "Not paid back", value: "19.98%" },
        { label: "Years", value: "2007 to 2018" },
      ],
      text: "Real data, with amounts in US dollars. Another 912,609 loans were left out because they were still open.",
    },
    methodology: {
      text: "How the comparison was set up:",
      points: [
        "Only loans that ended, either paid or charged off.",
        "Comparison by grade, the rating LendingClub gives to each loan.",
        "Comparison by yearly income and by debt compared with income.",
      ],
    },
    process: [
      { title: "Understand", text: "Define the question and the sources." },
      { title: "Filter", text: "Keep the loans that ended." },
      { title: "Prepare", text: "Clean and document with Pandas." },
      { title: "Explore", text: "Compare both groups." },
    ],
    results: {
      charts: [
        {
          kind: "bars",
          title: "The unpaid share grows with every grade",
          note: "Loans not paid back in each grade, from A (safest) to G (riskiest)",
          max: 49.67,
          rows: [
            { label: "Grade A", value: 6.04, display: "6.04%" },
            { label: "Grade B", value: 13.39, display: "13.39%" },
            { label: "Grade C", value: 22.44, display: "22.44%" },
            { label: "Grade D", value: 30.38, display: "30.38%" },
            { label: "Grade E", value: 38.43, display: "38.43%" },
            { label: "Grade F", value: 45.14, display: "45.14%" },
            {
              label: "Grade G",
              value: 49.67,
              display: "49.67%",
              highlight: true,
            },
          ],
        },
      ],
      points: [
        "Median yearly income is USD 65,000 for paid loans and USD 60,000 for unpaid ones. On its own, it does not separate them well.",
      ],
    },
    limitations: [
      "There is no predictive model. The project prepares and explores; it does not say whether a new loan will be paid.",
      "The grade goes together with not paying, but that does not prove it is the cause.",
    ],
    technologies: ["Python", "Pandas"],
  },
  {
    slug: "kakuro-from-a-photo",
    title: "Kakuro from a photo",
    year: 2026,
    category: "Computer vision",
    line: "Reads a photo of a number puzzle and solves it.",
    lede: "Can a computer solve a number puzzle from just a photo of it?",
    size: "small",
    images: [
      {
        src: "/projects/kakuro-solucion.webp",
        alt: "A photo of a Kakuro board next to its solution.",
        caption: "The photo and the solved board",
      },
      {
        src: "/projects/kakuro-medida.webp",
        alt: "Two groups of 58 dots: 56 boards with the grid read correctly and 54 solved correctly.",
        caption: "Results on 58 images",
      },
      {
        src: "/projects/kakuro-grupo.webp",
        alt: "A 7 by 7 board with one row filled in: 3, 7 and 2 add up to 12.",
        caption: "How one clue of the board works",
      },
    ],
    course: "Topics in Computer Science, UPC, 2026",
    repos: [{ url: "https://github.com/ZtanQ/cc58-tp1-kakuro-grupo3" }],
    overview:
      "A Kakuro is a crossword made of sums. The system finds the board in a photo, reads the clues and solves it, then draws the answer on the image.",
    problem:
      "Typing a paper puzzle into a computer cell by cell is slow, and one wrong number can leave it without a solution.",
    objective:
      "Go from a photo to the solution without typing anything, and say so when a clue cannot be read.",
    data: {
      facts: [
        { label: "Images", value: "58" },
        { label: "Digital", value: "31" },
        { label: "Photos of paper", value: "19" },
        { label: "Photos of a screen", value: "8" },
      ],
      text: "Boards from 3 by 3 to 7 by 7, each one with its correct answer on file. Some photos are tilted, blurry or have shadows on purpose.",
    },
    methodology: {
      text: "Two parts that work together:",
      points: [
        "Vision: OpenCV finds the grid and Tesseract reads the sums.",
        "Rules: OR-Tools looks for numbers that satisfy every sum without repeating digits.",
        "A clue that does not fit can be changed to a similar digit, such as 3 to 8, at a cost.",
        "If a clue cannot be read, the system gives no answer instead of making one up.",
      ],
    },
    process: [
      { title: "Find", text: "Locate the board in the photo." },
      { title: "Straighten", text: "Correct the perspective." },
      { title: "Read", text: "Separate the cells and read the clues." },
      { title: "Solve", text: "Apply the rules of the puzzle." },
      { title: "Draw", text: "Write the answer on the image." },
    ],
    results: {
      charts: [
        {
          kind: "bars",
          title: "Digital images are solved every time; photos are harder",
          note: "Boards solved correctly by type of image",
          max: 100,
          rows: [
            { label: "Digital", value: 100, display: "31 of 31" },
            { label: "Paper", value: 84.2, display: "16 of 19" },
            { label: "Screen", value: 87.5, display: "7 of 8" },
            {
              label: "Total",
              value: 93.1,
              display: "54 of 58",
              highlight: true,
            },
          ],
        },
      ],
      points: [
        "The cells to fill were found correctly in 56 of 58 images.",
        "487 of 503 clues were read right on the first try.",
        "Of the four boards it missed, it gave no answer in three. In one it showed a valid board that was not the real one.",
      ],
    },
    limitations: [
      "Strong shadows, extreme angles or low resolution can make it fail.",
    ],
    technologies: ["Python", "OpenCV", "OR-Tools", "Tesseract"],
  },
  {
    slug: "career-assessment-platform",
    title: "Career Assessment Platform",
    year: 2024,
    category: "Web platform",
    line: "Career guidance platform with a web API and a relational database. Java, Spring Boot and PostgreSQL.",
    lede: "A career guidance platform with a web API and a relational database.",
    images: [],
    course: "Course project, 2024",
    // DecideClaro/Vocatio-backend and DecideClaro/frontend-Vocation answer 404
    // to visitors since December 2026. Link them again if they become public.
    repos: [],
    overview:
      "A self-assessment tool that keeps a profile for each user and returns recommendations.",
    problem:
      "A self-assessment is more useful when the profile and the results can be looked up again later.",
    objective:
      "Build a structured assessment with profiles and recommendations that can be queried.",
    data: {
      text: "There is no dataset. The database has sample rows, and the platform never held assessments from real users.",
    },
    methodology: {
      text: "Two design decisions:",
      points: [
        "Separate tables for users, assessments and results, to avoid heavy queries when building recommendations.",
        "Profiles and scoring behind a Spring Boot REST API.",
      ],
    },
    process: [
      { title: "Model", text: "Design the database." },
      { title: "Build", text: "Write the API in Spring Boot." },
      { title: "Connect", text: "Link it with the web frontend." },
    ],
    results: {
      points: [
        "A working platform with its own database and documented endpoints.",
      ],
    },
    limitations: ["It never reached production."],
    technologies: ["Java", "Spring Boot", "PostgreSQL", "SQL"],
  },
];

/** Joins the two versions of a list, which must have the same length. */
function pair<A, B, C>(
  slug: string,
  base: readonly A[],
  text: readonly B[],
  join: (base: A, text: B) => C,
): readonly C[] {
  if (base.length !== text.length) {
    throw new Error(
      `projects.es.ts: "${slug}" has a list of ${text.length} where projects.ts has ${base.length}`,
    );
  }
  return base.map((item, i) => join(item, text[i]));
}

function translate(project: Project): Project {
  const { slug } = project;
  const text: ProjectText | undefined = projectsEs[slug];
  if (!text) throw new Error(`projects.es.ts: missing "${slug}"`);
  const same = <T>(base: readonly T[], es: readonly T[]) =>
    pair(slug, base, es, (_, item) => item);

  return {
    ...project,
    ...text,
    title: text.title ?? project.title,
    images: pair(slug, project.images, text.images, (a, b) => ({ ...a, ...b })),
    data: {
      text: text.data.text,
      facts: pair(
        slug,
        project.data.facts ?? [],
        text.data.facts ?? [],
        (a, b) => ({ label: b.label, value: b.value ?? a.value }),
      ),
    },
    methodology: {
      ...text.methodology,
      points: same(project.methodology.points, text.methodology.points),
    },
    process: same(project.process, text.process),
    results: {
      points: same(project.results.points, text.results.points),
      charts: pair(
        slug,
        project.results.charts ?? [],
        text.results.charts ?? [],
        (chart, { title, note, rows }) =>
          ({
            ...chart,
            title,
            note,
            rows: pair<Chart["rows"][number], (typeof rows)[number], unknown>(
              slug,
              chart.rows,
              rows,
              (a, b) => ({ ...a, ...b }),
            ),
          }) as Chart,
      ),
    },
    limitations: same(project.limitations, text.limitations),
  };
}

const projects: Record<Lang, readonly Project[]> = {
  en: projectsEn,
  es: projectsEn.map(translate),
};

export function getProjects(lang: Lang): readonly Project[] {
  return projects[lang];
}

export function getProject(lang: Lang, slug: string): Project | undefined {
  return projects[lang].find((p) => p.slug === slug);
}

/** The slim version that travels to the browser for the gallery and the phone. */
export type Screen = {
  slug: string;
  title: string;
  category: string;
  line: string;
  size: NonNullable<Project["size"]>;
  src: string;
  alt: string;
};

export function getScreens(lang: Lang): readonly Screen[] {
  return projects[lang].flatMap((p) =>
    p.size && p.images[0]
      ? [
          {
            slug: p.slug,
            title: p.title,
            category: p.category,
            line: p.line,
            size: p.size,
            src: p.images[0].src,
            alt: p.images[0].alt,
          },
        ]
      : [],
  );
}

/** Work shown as a list, without a screen of its own. */
export function getOtherWork(lang: Lang): readonly Project[] {
  return projects[lang].filter((p) => !p.size);
}
