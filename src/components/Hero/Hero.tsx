import Image from "next/image";
import styles from "./Hero.module.scss";

export const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.hero__wrapper}>
        <div className={styles.hero__content}>
          <h1 className={styles.hero__content_title}>
            Плануйте впевнено. <br />
            Подорожуйте без кордонів
          </h1>

          <div className={styles.hero__content__box}>
            {" "}
            <p className={styles.hero__content__p}>
              Ми допомагаємо клієнтам відкривати візи та виходити на нові
              можливості за кордоном. Чітка стратегія, професійний супровід i
              підтримка на кожному етапі процесу.
            </p>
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

          <button className={styles.hero__content__btn}>
            Отримати консультацію
          </button>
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
