import type { TeamInfo } from "./types";

export const TEAM_INFO: Record<string, TeamInfo> = {
  mercedes: {
    founded: 1954,
    firstEntry: 1954,
    driverTitles: 9,
    constructorTitles: 8,
    powerUnit: "Mercedes",
    history: {
      uk: "Заводська команда Mercedes виграла перші перегони ще в 1954-му з Хуаном Мануелем Фанхіо, потім пішла з Формули 1 на пів століття й повернулася у 2010-му, викупивши чемпіонський Brawn. Далі була найдовша серія домінування в історії: вісім Кубків конструкторів поспіль із 2014 по 2021 рік.",
      en: "The Mercedes works team won on its debut back in 1954 with Juan Manuel Fangio, left Formula 1 for half a century and returned in 2010 by buying the title-winning Brawn outfit. What followed was the longest run of dominance in the sport: eight straight Constructors' Championships from 2014 to 2021.",
    },
    facts: [
      {
        uk: "База в Бреклі — та сама фабрика, що колись була Tyrrell, потім BAR, Honda і Brawn.",
        en: "The Brackley factory has been Tyrrell, then BAR, Honda and Brawn before Mercedes.",
      },
      {
        uk: "Тото Вольфф керує командою з 2013 року і водночас є її співвласником.",
        en: "Toto Wolff has run the team since 2013 and is a part-owner at the same time.",
      },
      {
        uk: "Сріблястий колір команди — спадок «срібних стріл» 1930-х, коли з боліда здирали фарбу заради ваги.",
        en: "The silver livery nods to the 1930s Silver Arrows, whose paint was stripped off to save weight.",
      },
    ],
  },
  ferrari: {
    founded: 1929,
    firstEntry: 1950,
    driverTitles: 15,
    constructorTitles: 16,
    powerUnit: "Ferrari",
    history: {
      uk: "Scuderia Ferrari — єдина команда, яка виступає у Формулі 1 без перерв від першого сезону 1950 року. У неї найбільше перемог, найбільше Кубків конструкторів і найвідданіша армія вболівальників, яку в Італії називають tifosi.",
      en: "Scuderia Ferrari is the only team that has raced in Formula 1 without a break since the very first season in 1950. It holds the most wins, the most Constructors' Championships and the most devoted fan base in the sport — the tifosi.",
    },
    facts: [
      {
        uk: "Ентцо Феррарі заснував Scuderia у 1929-му як гоночну команду для клієнтів Alfa Romeo.",
        en: "Enzo Ferrari founded the Scuderia in 1929 as a racing outfit for Alfa Romeo customers.",
      },
      {
        uk: "Гран-прі Італії в Монці — домашня гонка команди, куди tifosi приїздять десятками тисяч.",
        en: "The Italian Grand Prix at Monza is the home race, where the tifosi turn up in their tens of thousands.",
      },
      {
        uk: "Червоний колір — не бренд, а історична гоночна барва Італії (rosso corsa).",
        en: "The red is not branding but Italy's historic national racing colour, rosso corsa.",
      },
    ],
  },
  mclaren: {
    founded: 1963,
    firstEntry: 1966,
    driverTitles: 12,
    constructorTitles: 9,
    powerUnit: "Mercedes",
    history: {
      uk: "Команду заснував новозеландський гонщик Брюс Макларен, який загинув на тестах у 1970-му — але його ім'я лишилось на болідах. Пік слави припав на 1980-90-ті з Простом і Сенною; після довгої посухи McLaren повернувся на вершину в середині 2020-х.",
      en: "The team was founded by New Zealand racer Bruce McLaren, who died testing in 1970 — but his name stayed on the cars. Its peak came in the 1980s and 90s with Prost and Senna; after a long drought McLaren climbed back to the top in the mid-2020s.",
    },
    facts: [
      {
        uk: "У 1988 році McLaren виграв 15 гонок із 16 — рекорд, який тримався десятиліттями.",
        en: "In 1988 McLaren won 15 of the 16 races — a record that stood for decades.",
      },
      {
        uk: "Фірмовий «папайєвий» помаранчевий — колір, у який Брюс Макларен фарбував свої перші машини.",
        en: "The papaya orange is the colour Bruce McLaren painted his first cars.",
      },
      {
        uk: "База у Вокінгу — скляний McLaren Technology Centre зі штучним озером, що охолоджує аеродинамічну трубу.",
        en: "The Woking base is the glass McLaren Technology Centre, whose artificial lake cools the wind tunnel.",
      },
    ],
  },
  redbull: {
    founded: 2005,
    firstEntry: 2005,
    driverTitles: 8,
    constructorTitles: 6,
    powerUnit: "Red Bull Ford",
    history: {
      uk: "Виробник напоїв купив команду Jaguar за один долар із зобов'язанням вкласти в неї сто мільйонів — і за п'ять років зробив із неї чемпіона. Два періоди домінування: 2010-2013 із Феттелем і 2021-2024 із Ферстаппеном.",
      en: "The drinks company bought the Jaguar team for a single dollar with a promise to invest a hundred million — and turned it into a champion within five years. Two dominant eras followed: 2010-2013 with Vettel and 2021-2024 with Verstappen.",
    },
    facts: [
      {
        uk: "У 2026-му команда вперше їде на власному двигуні — проєкт Red Bull Powertrains разом із Ford.",
        en: "2026 is the first year the team runs its own engine — the Red Bull Powertrains project with Ford.",
      },
      {
        uk: "Racing Bulls — молодша команда тієї ж структури, куди спершу потрапляють вихованці академії.",
        en: "Racing Bulls is the junior team of the same group, where academy graduates land first.",
      },
      {
        uk: "Ред Булл Ринг в Австрії належить компанії, тож етап в Шпільбергу — домашній у прямому сенсі.",
        en: "The company owns the Red Bull Ring, so the Spielberg round is a home race in the literal sense.",
      },
    ],
  },
  racingbulls: {
    founded: 1985,
    firstEntry: 1985,
    driverTitles: 0,
    constructorTitles: 0,
    powerUnit: "Red Bull Ford",
    history: {
      uk: "Команда з Фаенци пережила найбільше перейменувань у сучасній Формулі 1: Minardi, Toro Rosso, AlphaTauri, тепер Racing Bulls. Її роль — обкатувати молодих пілотів Red Bull, але одну гонку вона таки виграла: Монца-2008 із Себастьяном Феттелем під дощем.",
      en: "The Faenza team has been renamed more often than any other in modern Formula 1: Minardi, Toro Rosso, AlphaTauri and now Racing Bulls. Its job is to season Red Bull's young drivers — though it did win a race: Monza 2008 in the rain with Sebastian Vettel.",
    },
    facts: [
      {
        uk: "Перемога в Монці-2008 досі найнесподіваніша в новітній історії: Феттелю було 21, і він стартував з поула.",
        en: "The 2008 Monza win remains the biggest shock of the modern era: Vettel was 21 and started from pole.",
      },
      {
        uk: "Через цю команду в чемпіонат зайшли Феттель, Ріккардо, Ферстаппен, Сайнс, Гаслі й Цунода.",
        en: "Vettel, Ricciardo, Verstappen, Sainz, Gasly and Tsunoda all entered the championship through this team.",
      },
      {
        uk: "База лишилась у Фаенці — маленькому містечку в Емілії-Романьї, за годину від Монци.",
        en: "The base is still in Faenza, a small town in Emilia-Romagna about an hour from Monza.",
      },
    ],
  },
  alpine: {
    founded: 1977,
    firstEntry: 1977,
    driverTitles: 2,
    constructorTitles: 2,
    powerUnit: "Mercedes",
    history: {
      uk: "Фабрика в Енстоуні змінювала вивіски — Toleman, Benetton, Renault, Lotus, знову Renault, тепер Alpine — але саме тут зробили боліди, на яких титули брали Шумахер і Алонсо. Renault також першою привезла у Формулу 1 турбодвигун.",
      en: "The Enstone factory has changed signs — Toleman, Benetton, Renault, Lotus, Renault again and now Alpine — yet this is where the cars that took Schumacher and Alonso to titles were built. Renault also brought the turbo engine to Formula 1.",
    },
    facts: [
      {
        uk: "Перший турбодвигун у чемпіонаті Renault привезла у 1977-му, і суперники прозвали болід «жовтим чайником».",
        en: "Renault brought the first turbo engine in 1977, and rivals nicknamed the car the yellow teapot.",
      },
      {
        uk: "Синьо-рожева ліврея — колір Alpine плюс кольори титульного спонсора BWT.",
        en: "The blue-and-pink livery is Alpine's blue plus the colours of title sponsor BWT.",
      },
      {
        uk: "З 2026 року команда їде на клієнтських двигунах Mercedes, згорнувши власну моторну програму.",
        en: "From 2026 the team runs customer Mercedes engines, having wound down its own engine programme.",
      },
    ],
  },
  williams: {
    founded: 1977,
    firstEntry: 1977,
    driverTitles: 7,
    constructorTitles: 9,
    powerUnit: "Mercedes",
    history: {
      uk: "Команда Френка Вільямса — одна з найтитулованіших в історії: дев'ять Кубків конструкторів у 1980-90-х. Після двох десятиліть у хвості пелотона Williams перейшла до американських власників і поступово повертається у боротьбу.",
      en: "Frank Williams's team is one of the most decorated in history: nine Constructors' Championships across the 1980s and 90s. After two decades at the back, Williams passed to American owners and has been climbing back into the fight.",
    },
    facts: [
      {
        uk: "За Williams титули брали Джонс, Розберг-старший, Піке, Менселл, Прост, Гілл і Вільнев.",
        en: "Jones, Rosberg Sr, Piquet, Mansell, Prost, Hill and Villeneuve all took titles with Williams.",
      },
      {
        uk: "Френк Вільямс керував командою з інвалідного візка понад тридцять років після аварії 1986-го.",
        en: "Frank Williams ran the team from a wheelchair for over thirty years after a 1986 road accident.",
      },
      {
        uk: "Це остання з великих незалежних команд, що не належала автовиробнику.",
        en: "It is the last of the great independents never owned by a car manufacturer.",
      },
    ],
  },
  astonmartin: {
    founded: 1991,
    firstEntry: 1991,
    driverTitles: 0,
    constructorTitles: 0,
    powerUnit: "Honda",
    history: {
      uk: "Ще одна команда з довгим ланцюжком імен: Jordan, Midland, Spyker, Force India, Racing Point і нарешті Aston Martin. У Сільверстоуні для неї збудували з нуля нову фабрику й аеродинамічну трубу — найсучаснішу в чемпіонаті.",
      en: "Another team with a long chain of names: Jordan, Midland, Spyker, Force India, Racing Point and finally Aston Martin. A brand-new factory and wind tunnel were built for it at Silverstone — the most modern in the championship.",
    },
    facts: [
      {
        uk: "З 2026-го команда стала заводською для Honda, яка повернулась із власним силовим агрегатом.",
        en: "From 2026 it is the works team for Honda, back with its own power unit.",
      },
      {
        uk: "Едріан Ньюї, найтитулованіший конструктор в історії Формули 1, перейшов сюди у 2025-му.",
        en: "Adrian Newey, the most successful designer in Formula 1 history, joined in 2025.",
      },
      {
        uk: "Британський гоночний зелений — той самий колір, з яким Aston Martin вигравав Ле-Ман 1959 року.",
        en: "British racing green is the same colour Aston Martin used to win Le Mans in 1959.",
      },
    ],
  },
  haas: {
    founded: 2016,
    firstEntry: 2016,
    driverTitles: 0,
    constructorTitles: 0,
    powerUnit: "Ferrari",
    history: {
      uk: "Перша американська команда за тридцять років і найменша на решітці. Модель роботи інша, ніж у решти: Haas купує у Ferrari все, що дозволяє регламент, а шасі будує разом з італійською Dallara — тому й штат удвічі менший за сусідів.",
      en: "The first American team in thirty years and the smallest on the grid. Its model differs from everyone else's: Haas buys from Ferrari everything the rules allow and builds the chassis with Italy's Dallara — which is why its staff is half the size of its neighbours'.",
    },
    facts: [
      {
        uk: "У дебютній гонці 2016 року Ромен Грожан привіз шосте місце — небачений результат для новачка.",
        en: "On its 2016 debut Romain Grosjean finished sixth — unheard of for a new team.",
      },
      {
        uk: "Три бази одразу: Каннаполіс у США, Банбері у Британії і Парма в Італії.",
        en: "Three bases at once: Kannapolis in the USA, Banbury in Britain and Parma in Italy.",
      },
      {
        uk: "Джин Хаас заробив статок на верстатах з ЧПК — його логотип і став назвою команди.",
        en: "Gene Haas made his fortune in CNC machine tools — his logo became the team's name.",
      },
    ],
  },
  audi: {
    founded: 1993,
    firstEntry: 1993,
    driverTitles: 0,
    constructorTitles: 0,
    powerUnit: "Audi",
    history: {
      uk: "Фабрика в Гінвілі — колишній Sauber, який тридцять років був швейцарською командою-середняком і встиг побути BMW Sauber та Alfa Romeo. З 2026-го це повністю заводська команда Audi: власне шасі й власний двигун, зроблений у Нойбурзі.",
      en: "The Hinwil factory is the former Sauber, a Swiss midfield team for thirty years that also raced as BMW Sauber and Alfa Romeo. From 2026 it is a full Audi works team: its own chassis and its own engine, built in Neuburg.",
    },
    facts: [
      {
        uk: "Саме в Sauber дебютували Кімі Райкконен, Феліпе Масса й Себастьян Феттель.",
        en: "Kimi Raikkonen, Felipe Massa and Sebastian Vettel all made their debuts at Sauber.",
      },
      {
        uk: "Audi прийшла в чемпіонат саме через регламент 2026 року з рівним поділом потужності між ДВЗ та електрикою.",
        en: "Audi entered because of the 2026 rules, which split power roughly evenly between engine and electric.",
      },
      {
        uk: "Аеродинамічна труба в Гінвілі вважається однією з найкращих у чемпіонаті — її орендували навіть конкуренти.",
        en: "The Hinwil wind tunnel is rated among the best in the championship — rivals used to rent it.",
      },
    ],
  },
  cadillac: {
    founded: 2026,
    firstEntry: 2026,
    driverTitles: 0,
    constructorTitles: 0,
    powerUnit: "Ferrari",
    history: {
      uk: "Одинадцята команда решітки й перший новачок Формули 1 за десять років. Проєкт американської General Motors: перші сезони — на клієнтських двигунах Ferrari, власний силовий агрегат GM готують до кінця десятиліття. Склад свідомо досвідчений — Боттас і Перес разом мають понад двадцять років у чемпіонаті.",
      en: "The eleventh team on the grid and Formula 1's first new entry in a decade. A General Motors project: customer Ferrari engines for the first seasons, with GM's own power unit due by the end of the decade. The line-up is deliberately experienced — Bottas and Perez have over twenty years in the championship between them.",
    },
    facts: [
      {
        uk: "Дві бази: Фішерс у штаті Індіана і Сільверстоун у Британії, звідки простіше возити людей на європейські етапи.",
        en: "Two bases: Fishers, Indiana and Silverstone in Britain, which is closer to the European rounds.",
      },
      {
        uk: "Команду будували на основі проєкту Andretti, який FIA спершу схвалила, а Формула 1 відхилила.",
        en: "The team grew out of the Andretti bid, which the FIA first approved and Formula 1 then rejected.",
      },
      {
        uk: "Керівник Грем Лоудон уже виводив на решітку команду-новачка — Marussia на початку 2010-х.",
        en: "Team principal Graeme Lowdon has taken a new team to the grid before — Marussia in the early 2010s.",
      },
    ],
  },
};

export function teamInfo(id: string): TeamInfo | undefined {
  return TEAM_INFO[id];
}
