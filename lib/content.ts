export type Lang = "uk" | "en";

export const contacts = {
  email: "pritula.vitaly94@gmail.com",
  telegram: "https://t.me/vitaliy_pritula",
  github: "https://github.com/VitaliyPritula",
  linkedin: "https://www.linkedin.com/in/vitaliiprytula",
} as const;

type Service = { title: string; price: string; forWhom: string; you: string[] };
type Project = {
  name: string;
  kind: string;
  problem: string;
  result: string;
  stack: string[];
  demo?: string;
  repo?: string;
  image?: string;
};
const projectAssets = {
  svarock: {
    image: "/projects/svarock.png",
    demo: "https://swarock-shop.vercel.app/",
  },
  vinDecoder: {
    image: "/projects/vin-decoder.png",
    demo: "https://vin-decoder-kappa.vercel.app",
  },
  everythingMoves: {
    image: "/projects/everything-moves.png",
    demo: "https://baza-everything-can-move.vercel.app/",
  },
  stockPlatform: {
    image: "/projects/stock-platform.png",
    demo: "https://stock-platform-kappa-nine.vercel.app/",
  },
} satisfies Record<string, Pick<Project, "image" | "demo">>;
type Step = { title: string; text: string };
type Faq = { q: string; a: string };
type Testimonial = { quote: string; author: string; role: string };

export type Copy = {
  nav: { services: string; work: string; process: string; faq: string; contact: string };
  cta: string;
  hero: {
    eyebrow: string;
    title: string;
    text: string;
    primary: string;
    secondary: string;
    facts: { value: string; label: string }[];
  };
  services: { title: string; lead: string; items: Service[]; youGet: string; forWhom: string };
  why: { title: string; items: Step[] };
  work: { title: string; lead: string; demo: string; code: string; outcome: string; items: Project[] };
  process: { title: string; items: Step[] };
  testimonials: { title: string; items: Testimonial[] };
  faq: { title: string; items: Faq[] };
  notFor: { title: string; items: string[] };
  contact: {
    title: string;
    text: string;
    email: string;
    telegram: string;
    note: string;
    privacy: string;
    stack: string[];
    start: { title: string; items: string[] };
    form: {
      title: string;
      name: string;
      type: string;
      details: string;
      deadline: string;
      budget: string;
      budgetOptions: string[];
      auditOption: string;
      placeholders: { name: string; details: string; deadline: string; contact: string };
      submit: string;
      hint: string;
      subject: string;
      bodyIntro: string;
      labels: { name: string; type: string; details: string; deadline: string; contact: string };
      copied: string;
      sent: string;
      error: string;
    };
  };
  footer: string;
};

export const copy: Record<Lang, Copy> = {
  uk: {
    nav: {
      services: "Послуги",
      work: "Роботи",
      process: "Процес",
      faq: "Питання",
      contact: "Контакти",
    },
    cta: "Обговорити проєкт",
    hero: {
      eyebrow: "Віталій Притула · фронтенд-розробник",
      title: "Сайти, магазини й вебзастосунки для конкретних задач бізнесу",
      text: "Створюю лендінги, інтернет-магазини й вебзастосунки на React та Next.js: зрозумілою структурою, швидкою адаптацією та зручним шляхом до дії. Спочатку визначаємо мету й цільову аудиторію, потім фіксуємо обсяг і запускаємо готовий проєкт.",
      primary: "Отримати оцінку проєкту",
      secondary: "Подивитись роботи",
      facts: [
        { value: "з 2022", label: "працюю з клієнтами" },
        { value: "Next.js · TypeScript", label: "основний стек" },
        { value: "UA / EN", label: "спілкуюсь українською та англійською" },
      ],
    },
    services: {
      title: "Чим можу бути корисним",
      lead: "Починаємо з мети та поточного стану проєкту, а потім підбираємо формат і обсяг. Нижче — орієнтовні пакети та ціни «від».",
      youGet: "Ви отримуєте",
      forWhom: "Для кого",
      items: [
        {
          title: "Лендінг або сайт-візитка",
          price: "від 8 000 грн",
          forWhom: "Для послуг, подій, малого бізнесу й запуску нового продукту.",
          you: [
            "Чітка структура: що ви пропонуєте і що робити клієнту далі",
            "Швидке завантаження та адаптація під телефон",
            "Форма заявки, яка приходить вам у Telegram або на пошту",
          ],
        },
        {
          title: "Інтернет-магазин",
          price: "від 35 000 грн",
          forWhom: "Для тих, кому тісно в конструкторі або потрібна своя логіка.",
          you: [
            "Каталог, пошук, кошик, особистий кабінет",
            "Підключення бази (Supabase), інтеграції з API",
            "Дві мови інтерфейсу, якщо продаєте не лише в Україні",
          ],
        },
        {
          title: "Вебзастосунок або дашборд",
          price: "від 40 000 грн",
          forWhom: "Для внутрішніх інструментів, CRM, панелей з даними, MVP.",
          you: [
            "Інтерфейс, у якому зручно працювати щодня",
            "Типобезпечний код, який легко розвивати далі",
            "Робочий MVP, який можна показати користувачам",
          ],
        },
        {
          title: "Оновлення або міграція сайту",
          price: "від 600 грн/год або від 15 000 грн за пакет",
          forWhom: "Для сайтів, що повільні, плутані або зібрані «на швидку руку».",
          you: [
            "Аудит коду й список того, що варто змінити",
            "Перенесення на Next.js без втрати контенту",
            "Чистіша структура, щоб далі правки були дешевші",
          ],
        },
      ],
    },
    why: {
      title: "Чому зі мною зручно",
      items: [
        {
          title: "Результат, а не набір технологій",
          text: "Спочатку з'ясовуємо, що має змінитися для вашого бізнесу після запуску, і вже під це обираємо рішення.",
        },
        {
          title: "Усе письмово",
          text: "Задачі, терміни й правки фіксуємо в тексті. Ви завжди бачите, що зроблено, що в роботі й що далі.",
        },
        {
          title: "Досвід команди й ревʼю",
          text: "Вів фронтенд у волонтерській організації: проводив код-рев'ю, наставляв молодших розробників. Пишу код, який зрозуміє наступна людина.",
        },
      ],
    },
    work: {
      title: "Роботи",
      lead: "Проєкти, де я відповідав за зрозумілий інтерфейс, реальні дані та готовність до подальшого розвитку.",
      demo: "Демо",
      code: "Код",
      outcome: "Результат",
      items: [
        {
          name: "SVAROCK",
          kind: "Інтернет-магазин рок-мерчу",
          problem:
            "Магазин був зібраний в конструкторі та мав обмеження в навігації й підтримці двох мов.",
          result:
            "Магазин отримав зрозумілу навігацію, двомовний каталог і пошук замість обмежень конструкторів.",
          stack: ["Next.js", "TypeScript", "Tailwind", "next-intl", "Supabase"],
          ...projectAssets.svarock,
        },
        {
          name: "VIN Decoder",
          kind: "Вебзастосунок",
          problem:
            "Потрібно швидко перевіряти VIN-код автомобіля й бачити зрозумілу розшифровку.",
          result:
            "Користувач за кілька кроків перевіряє VIN, отримує читабельну розшифровку й бачить зрозумілу помилку замість технічної відповіді API.",
          stack: ["React", "TypeScript", "NHTSA API"],
          ...projectAssets.vinDecoder,
        },
        {
          name: "Все що рухається",
          kind: "Сайт з анімціями",
          problem:
            "Для сайту з акцентом на рух та візуальний ефект недостатньо звичайної статичної верстки.",
          result:
            "Пояснення і контент залишились зрозумілими на телефоні та комп’ютері, а анімації підкреслюють сюжет без звичного статичного шаблону.",
          stack: ["Next.js", "TypeScript", "animation", "Vercel"],
          ...projectAssets.everythingMoves,
        },
        {
          name: "Платформа стоків",
          kind: "MVP для клієнта",
          problem:
            "Потрібен каталог дизайн-матеріалів із навчальним треком і елементами гейміфікації.",
          result:
            "Клієнт отримав перевірений каркас продукту: каталог, сторінку матеріалу та основу для навчального треку.",
          stack: ["Next.js", "TypeScript", "Supabase", "Tailwind v4"],
          ...projectAssets.stockPlatform,
        },
      ],
    },
    process: {
      title: "Як ми працюємо",
      items: [
        {
          title: "1. Бриф і оцінка",
          text: "Ви описуєте задачу, я ставлю уточнювальні питання й повертаюсь з планом, термінами та вартістю.",
        },
        {
          title: "2. Дизайн і розробка",
          text: "Роблю по етапах і показую проміжний результат, щоб правки були на ранньому етапі, а не в кінці.",
        },
        {
          title: "3. Запуск і підтримка",
          text: "Розгортаю на хостингу, перевіряю на різних пристроях, передаю доступи й залишаюсь на звʼязку.",
        },
      ],
    },
    testimonials: {
      title: "Люди, з якими я працював",
      items: [
        {
          quote:
            "Віталій долучився до розробки соціальних проєктів як волонтер-фронтенд розробник і поступово підвищував рівень складності проєктів. Брав участь у розробці лендінгу військового збору, складного сайту з реєстрацією користувача і проєкту з CRM системою. Наполегливо і правильно опановує інформацію, буде впевненим фахівцем в будь-якій компанії. Відповідальний, команду не підводив. Знає процес розробки, вивчає нові бібліотеки. Рекомендовано для роботи, з задоволенням буду слідкувати за його кар`єрою.",
          author: "Olha Ivanova",
          role: "Founder, Baza Educat · Baza Skill · волонтерський проєкт",
        },
        {
          quote:
            "Я мала нагоду працювати з Віталієм на волонтерських проєктах, де він виконував роль тім ліда та фронтенд розробника. Віталій зарекомендував себе як відповідальний і професійний спеціаліст, який доводить всі процеси до кінця. Крім того, він завжди відкритий до нових ідей і готовий допомогти у вирішенні проблем в команді. Співпраця з Віталієм комфортна і чітка, і я впевнена, що він стане цінним активом для будь-якого проєкту чи організації.",
          author: "Natalia Mahera",
          role: "Frontend developer · волонтерський проєкт",
        },
      ],
    },
    notFor: {
      title: "Для кого я не працюю",
      items: [
        "Проєкти, де ще не визначено, що має змінитися для бізнесу після запуску",
        "Задачі «зробити за день» без обговорення обсягу і термінів",
        "Копіювання чужого дизайну без права на його використання",
      ],
    },
    faq: {
      title: "Часті питання",
      items: [
        {
          q: "Скільки це коштує?",
          a: "Залежить від обсягу. Після короткого опису задачі я називаю ціну й терміни до початку роботи, без прихованих доплат.",
        },
        {
          q: "Як відбувається спілкування?",
          a: "Переважно письмово: Telegram або пошта. Так нічого не губиться, і в обох сторін є запис домовленостей. Якщо потрібна розмова, можна й голосом.",
        },
        {
          q: "Чи можна змінити задачу під час роботи?",
          a: "Так. Якщо зміни виходять за домовлений обсяг, я окремо пишу, як це вплине на терміни й вартість, і ми вирішуємо разом.",
        },
        {
          q: "Що буде після запуску?",
          a: "Ви отримуєте код, доступи й короткі інструкції. За потреби допомагаю з правками та розвитком проєкту.",
        },
        {
          q: "Працюєте з готовими сайтами?",
          a: "Так. Можу оновити дизайн, пришвидшити сайт або перенести його на Next.js.",
        },
        {
          q: "Чи можна дешевше?",
          a: "Так, найпростіше зменшити обсяг. Наприклад, почати з лендінгу, а магазин додати пізніше. Скажіть свій бюджет, і я підкажу, що реально зробити за нього.",
        },
        {
          q: "Чи входить SEO у розробку?",
          a: "Базове технічне SEO входить: мета-теги, адаптивність, швидке завантаження, карта сайту. Тексти, ключові слова і просування обговорюємо окремо.",
        },
        {
          q: "Чи можливо спочатку поспілкуватись без глибокої технічної заявки?",
          a: "Так. Опишіть бізнес-завдання, поточну ситуацію та очікуваний термін. Я відповім з уточненнями й запропоную наступний безпечний крок.",
        },
        {
          q: "Що буде після моєї заявки?",
          a: "Я відповім протягом доби з уточненнями або оцінкою. Після погодження надішлю письмово план сторінок, обсяг і терміни.",
        },
      ],
    },
    contact: {
      title: "Обговоримо ваш проєкт?",
      text: "Напишіть кілька речень про задачу: що за бізнес, що зараз не працює і який результат очікуєте. Я визначу правильний формат роботи та повернуся з уточненнями або оцінкою.",
      email: "Написати на пошту",
      telegram: "Написати в Telegram",
      note: "Зазвичай відповідаю протягом доби.",
      privacy: "Політика конфіденційності",
      stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
      start: {
        title: "Що ви отримуєте на старті",
        items: [
          "План сторінок і структуру до початку роботи",
          "Узгоджений обсяг робіт письмово",
          "Орієнтовні терміни",
          "Базове технічне SEO у розробці",
        ],
      },
      form: {
        title: "Або коротка заявка",
        name: "Ваше імʼя",
        type: "Що потрібно",
        details: "Опишіть задачу",
        deadline: "Бажаний термін",
        budget: "Бюджет",
        auditOption: "Консультація щодо задачі",
        budgetOptions: [
          "Поки не знаю",
          "8 000–25 000 грн: лендінг або сайт-візитка",
          "35 000–90 000 грн: інтернет-магазин",
          "40 000–120 000 грн: вебзастосунок або дашборд",
        ],
        placeholders: {
          name: "Як до вас звертатись",
          details: "Що за бізнес, що хочете отримати, що вже є",
          deadline: "Наприклад: до кінця місяця",
          contact: "Email або Telegram-нік, щоб я міг відповісти",
        },
        submit: "Надіслати заявку",
        hint: "Заявка буде надіслана на пошту pritula.vitaly94@gmail.com.",
        copied: "Текст скопійовано.",
        sent: "Заявку успішно надіслано на пошту.",
        error: "Не вдалося надіслати заявку. Спробуйте ще раз або напишіть на пошту.",
        subject: "Заявка з сайту",
        bodyIntro: "Вітаю! Хочу обговорити проєкт.",
        labels: {
          name: "Імʼя",
          type: "Тип задачі",
          details: "Опис",
          deadline: "Термін",
          contact: "Email або Telegram",
        },
      },
    },
    footer: "Віталій Притула · фронтенд-розробник",
  },
  en: {
    nav: {
      services: "Services",
      work: "Work",
      process: "Process",
      faq: "FAQ",
      contact: "Contact",
    },
    cta: "Discuss a project",
    hero: {
      eyebrow: "Vitalii Prytula · frontend developer",
      title: "Websites, stores and web apps for specific business tasks",
      text: "I build landing pages, online stores and web apps with React and Next.js using clear structure, responsive layouts and a smooth path to action. We define the goal and target audience first, then agree on scope and launch the finished project.",
      primary: "Get a project estimate",
      secondary: "See my work",
      facts: [
        { value: "since 2022", label: "working with clients" },
        { value: "Next.js · TypeScript", label: "main stack" },
        { value: "UA / EN", label: "Ukrainian and English" },
      ],
    },
    services: {
      title: "How I can help",
      lead: "We start with the goal and current state of the project, then choose the right format and scope. Below are the packages and starting prices I offer most often.",
      youGet: "You get",
      forWhom: "Who it's for",
      items: [
        {
          title: "Landing page or business-card site",
          price: "from 8,000 UAH",
          forWhom: "For services, events, small businesses and new product launches.",
          you: [
            "A clear structure: what you offer and what the visitor should do next",
            "Fast loading and a mobile-first layout",
            "A request form that lands in your Telegram or inbox",
          ],
        },
        {
          title: "Online store on Next.js",
          price: "from 35,000 UAH",
          forWhom: "For those who outgrew a site builder or need custom logic.",
          you: [
            "Catalog, search, cart, user account",
            "Database (Supabase) and API integrations",
            "Two interface languages if you sell beyond Ukraine",
          ],
        },
        {
          title: "Web app or dashboard",
          price: "from 40,000 UAH",
          forWhom: "For internal tools, CRMs, data panels and MVPs.",
          you: [
            "An interface that is comfortable to use every day",
            "Type-safe code that is easy to extend",
            "A working MVP you can put in front of users",
          ],
        },
        {
          title: "Site refresh or migration",
          price: "from 600 UAH/hour or from 15,000 UAH per package",
          forWhom: "For sites that are slow, confusing or built in a hurry.",
          you: [
            "A code audit and a list of what is worth changing",
            "Migration to Next.js without losing content",
            "A cleaner structure so future changes cost less",
          ],
        },
      ],
    },
    why: {
      title: "Why it's easy to work with me",
      items: [
        {
          title: "Outcome over tech list",
          text: "First we define what should change for your business after launch, then we pick the solution.",
        },
        {
          title: "Everything in writing",
          text: "Tasks, deadlines and changes are written down. You always see what is done, what is in progress and what is next.",
        },
        {
          title: "Team and review experience",
          text: "I led frontend at a volunteer organization: ran code reviews and mentored junior developers. I write code the next person can read.",
        },
      ],
    },
    work: {
      title: "Work",
      lead: "Projects where I was responsible for a clear interface, real data and readiness for future development.",
      demo: "Demo",
      code: "Code",
      outcome: "Result",
      items: [
        {
          name: "SVAROCK",
          kind: "Rock merch online store",
          problem:
            "The store was built in a site builder and was limited in navigation and two-language support.",
          result:
            "The store gained clear navigation, a bilingual category catalog and search instead of site-builder limitations.",
          stack: ["Next.js", "TypeScript", "Tailwind", "next-intl", "Supabase"],
          ...projectAssets.svarock,
        },
        {
          name: "VIN Decoder",
          kind: "Web app",
          problem: "Users need to check a vehicle VIN quickly and get a readable breakdown.",
          result:
            "Users can check a VIN in a few steps, receive a readable breakdown and see a clear error instead of a technical API response.",
          stack: ["React", "TypeScript", "NHTSA API"],
          ...projectAssets.vinDecoder,
        },
        {
          name: "Everything That Moves",
          kind: "Animated website",
          problem:
            "A website centered on motion and visual effects needs more than a conventional static layout.",
          result:
            "The content stays clear on mobile and desktop, while animation adds to the story instead of creating a conventional static template.",
          stack: ["Next.js", "TypeScript", "Animation", "Vercel"],
          ...projectAssets.everythingMoves,
        },
        {
          name: "Stock content platform",
          kind: "Client MVP",
          problem:
            "A catalog of design assets with a learning track and gamification features was needed.",
          result:
            "The client received a validated product foundation: an asset catalog, detail page and structure for the learning track.",
          stack: ["Next.js", "TypeScript", "Supabase", "Tailwind v4"],
          ...projectAssets.stockPlatform,
        },
      ],
    },
    process: {
      title: "How we work",
      items: [
        {
          title: "1. Brief and estimate",
          text: "You describe the task, I ask clarifying questions and come back with a plan, timeline and price.",
        },
        {
          title: "2. Design and development",
          text: "I work in stages and show interim results so changes happen early, not at the end.",
        },
        {
          title: "3. Launch and support",
          text: "I deploy, test on different devices, hand over access and stay in touch.",
        },
      ],
    },
    testimonials: {
      title: "People I have worked with",
      items: [
        {
          quote:
            "Vitalii joined the development of social projects as a volunteer frontend developer and gradually took on more complex work. He contributed to a military fundraiser landing page, a site with user registration and a CRM project. He learns carefully and consistently, takes responsibility and does not let the team down. I confidently recommend him for future work.",
          author: "Olha Ivanova",
          role: "Founder, Baza Educat · Baza Skill · volunteer project",
        },
        {
          quote:
            "I had the opportunity to work with Vitalii on volunteer projects as a team lead and frontend developer. He proved to be responsible and professional, and saw processes through to completion. He is open to new ideas and ready to help solve team challenges. Working with him is comfortable and clear, and I am confident he will be a valuable asset to future projects.",
          author: "Natalia Mahera",
          role: "Frontend developer · volunteer project",
        },
      ],
    },
    notFor: {
      title: "Who I don't work with",
      items: [
        "Projects where the business goal after launch is still undefined",
        "\"Build it in a day\" requests without agreeing on scope and timeline",
        "Copying someone else's design without the rights to use it",
      ],
    },
    faq: {
      title: "FAQ",
      items: [
        {
          q: "How much does it cost?",
          a: "It depends on scope. After a short description of the task I give you a price and timeline before work starts, with no hidden extras.",
        },
        {
          q: "How do we communicate?",
          a: "Mostly in writing: Telegram or email. Nothing gets lost and both sides have a record of what was agreed. A call is possible when needed.",
        },
        {
          q: "Can the scope change mid-project?",
          a: "Yes. If a change goes beyond what we agreed, I write down how it affects timeline and cost and we decide together.",
        },
        {
          q: "What happens after launch?",
          a: "You receive the code, access and short instructions. I can help with changes and further development if needed.",
        },
        {
          q: "Do you work with existing sites?",
          a: "Yes. I can refresh the design, speed the site up or migrate it to Next.js.",
        },
        {
          q: "Can I get a cheaper option?",
          a: "Yes, the simplest lever is scope. For example, start with a landing page and add the store later. Tell me your budget and I'll say what is realistic for it.",
        },
        {
          q: "Is SEO included in development?",
          a: "Basic technical SEO is included: meta tags, responsive layout, fast loading, sitemap. Copywriting, keywords and promotion are discussed separately.",
        },
        {
          q: "Can we talk before a detailed technical brief exists?",
          a: "Yes. Describe the business task, the current situation and the target deadline. I'll ask follow-up questions and suggest the next practical step.",
        },
        {
          q: "What happens after my request?",
          a: "I reply within a day with questions or an estimate. Once we agree, I send a written page plan, scope and timeline.",
        },
      ],
    },
    contact: {
      title: "Let's discuss your project",
      text: "Send a few sentences about the task: what the business is, what is not working and what result you expect. I'll choose the right format and reply with questions or an estimate.",
      email: "Write by email",
      telegram: "Write on Telegram",
      note: "I usually reply within a day.",
      privacy: "Privacy policy",
      stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
      start: {
        title: "What you get at the start",
        items: [
          "A page plan and structure before work begins",
          "Agreed scope in writing",
          "An approximate timeline",
          "Basic technical SEO built in",
        ],
      },
      form: {
        title: "Or send a short brief",
        name: "Your name",
        type: "What you need",
        details: "Describe the task",
        deadline: "Preferred deadline",
        budget: "Budget",
        auditOption: "Project consultation",
        budgetOptions: [
          "Not sure yet",
          "8,000–25,000 UAH: landing page or business-card site",
          "35,000–90,000 UAH: online store",
          "40,000–120,000 UAH: web app or dashboard",
        ],
        placeholders: {
          name: "How should I address you",
          details: "What the business is, what you want to get, what already exists",
          deadline: "For example: by the end of the month",
          contact: "Email or Telegram handle so I can reply",
        },
        submit: "Send brief",
        hint: "The brief will be sent to pritula.vitaly94@gmail.com.",
        copied: "Brief copied.",
        sent: "The brief was sent successfully.",
        error: "Couldn't send the brief. Please try again or write by email.",
        subject: "Project request from the website",
        bodyIntro: "Hi! I'd like to discuss a project.",
        labels: {
          name: "Name",
          type: "Task type",
          details: "Description",
          deadline: "Deadline",
          contact: "Email or Telegram",
        },
      },
    },
    footer: "Vitalii Prytula · frontend developer",
  },
};
