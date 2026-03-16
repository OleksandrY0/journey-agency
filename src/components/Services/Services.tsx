import styles from "./Services.module.scss";

export const SERVICES_DATA = [
  {
    id: "concierge",
    title: "Консьєрж сервіс",
    description:
      "Персональний супровід для клієнтів, яким важлива максимальна підтримка та мінімум залучення у процес.",
    features: [
      "аналіз вашої ситуації",
      "підбір оптимального типу візи",
      "повний супровід документів",
      "комунікація на всіх етапах",
    ],
    btnText: "Отримати консультацію",
    isLarge: true,
  },
  {
    id: "visa-support",
    title: "Візовий супровід",
    description:
      "Професійна допомога в оформленні віз з чітким розумінням вимог та процедур.",
    features: [
      "перевірка та підготовка документів",
      "консультація щодо вимог країни",
      "супровід подачі заявки",
      "зниження ризиків відмови",
    ],
    btnText: "Дізнатися деталі",
    isLarge: false,
  },
  {
    id: "consultation",
    title: "Професійні консультації / навчання",
    description:
      "Практичні матеріали для самостійної підготовки до візового процесу.",
    features: [
      "розбір конкретного кейсу",
      "відповіді на питання",
      "рекомендації щодо подачі",
      "навчальні матеріали",
    ],
    btnText: "Записатись на консультацію",
    isLarge: false,
  },
  {
    id: "b2b",
    title: "B2B",
    description:
      "Візові рішення для компаній, команд і корпоративних клієнтів.",
    features: [
      "супровід співробітників",
      "робота з бізнес-візами",
      "індивідуальні умови співпраці",
      "довгострокові рішення",
    ],
    btnText: "Зв'язатися з нами",
    isLarge: false,
  },
  {
    id: "guides",
    title: "Гайди",
    description:
      "Практичні матеріали для самостійної підготовки до візового процесу.",
    features: [
      "покрокові інструкції",
      "актуальні вимоги",
      "корисні чеклісти",
      "типові помилки",
    ],
    btnText: "Переглянути гайди",
    isLarge: false,
  },
];

export const Services = () => {
  return (
    <section className={styles.services}>
      <div className={styles.services__grid}>
        {SERVICES_DATA.map((service) => (
          <article
            className={`${styles.services__card} ${service.isLarge && styles.services__card__large}`}
            key={service.id}
          >
            <div className={styles.services__card__top}>
              <h3 className={styles.services__card__title}>{service.title}</h3>

              <p className={styles.services__card__p}>{service.description}</p>
            </div>

            <div className={styles.services__card__bottom}>
              <h4 className={styles.services__card__l}>Що входить:</h4>

              <ul className={styles.services__card__list}>
                {service.features.map((f) => (
                  <li className={styles.services__card__list__item} key={f}>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <button className={styles.services__card__btn}>
              {service.btnText}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
};
