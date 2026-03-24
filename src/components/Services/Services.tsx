import { useTranslations } from "next-intl";
import styles from "./Services.module.scss";

export const Services = () => {
  const t = useTranslations("Services");

  const SERVICES_DATA = [
    {
      id: "concierge",
      title: t("items.concierge.title"),
      description: t("items.concierge.description"),
      features: t.raw("items.concierge.features"),
      btnText: t("items.concierge.button"),
      isLarge: true,
    },
    {
      id: "visa-support",
      title: t("items.visaSupport.title"),
      description: t("items.visaSupport.description"),
      features: t.raw("items.visaSupport.features"),
      btnText: t("items.visaSupport.button"),
      isLarge: false,
    },
    {
      id: "consultation",
      title: t("items.consultation.title"),
      description: t("items.consultation.description"),
      features: t.raw("items.consultation.features"),
      btnText: t("items.consultation.button"),
      isLarge: false,
    },
    {
      id: "b2b",
      title: t("items.b2b.title"),
      description: t("items.b2b.description"),
      features: t.raw("items.b2b.features"),
      btnText: t("items.b2b.button"),
      isLarge: false,
    },
    {
      id: "guides",
      title: t("items.guides.title"),
      description: t("items.guides.description"),
      features: t.raw("items.guides.features"),
      btnText: t("items.guides.button"),
      isLarge: false,
    },
  ];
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
              <h4 className={styles.services__card__l}>{t("includes")}</h4>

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
