import { useTranslations } from "next-intl";
import styles from "./Services.module.scss";
import { useServicesData } from "@/hooks/useServicesData";

export const Services = () => {
  const t = useTranslations("Services");
  const SERVICES_DATA = useServicesData();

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
                {service.features.map((feature) => (
                  <li
                    className={styles.services__card__list__item}
                    key={feature}
                  >
                    {feature}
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
