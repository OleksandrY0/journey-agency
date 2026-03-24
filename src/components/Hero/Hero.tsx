import Image from "next/image";
import styles from "./Hero.module.scss";
import { useTranslations } from "next-intl";

export const Hero = () => {
  const t = useTranslations("Hero");

  return (
    <section className={styles.hero}>
      <div className={styles.hero__wrapper}>
        <div className={styles.hero__content}>
          <h1 className={styles.hero__content_title}>
            {t("title1")} <br />
            {t("title2")}
          </h1>

          <div className={styles.hero__content__box}>
            {" "}
            <p className={styles.hero__content__p}>{t("description")}</p>
            <div className={styles.hero__img__wrapper_phone}>
              <Image
                src="/women.svg"
                alt="Professional consultant"
                className={styles.hero__image}
                priority
                width={600}
                height={650}
              />
            </div>
          </div>

          <button className={styles.hero__content__btn}>{t("button")}</button>
        </div>
        <div className={styles.hero__img__wrapper}>
          <Image
            src="/women.svg"
            alt="Professional consultant"
            className={styles.hero__image}
            priority
            width={600}
            height={650}
          />
        </div>
      </div>
    </section>
  );
};
