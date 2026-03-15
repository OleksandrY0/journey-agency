"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import styles from "./ServicesSlider.module.scss";

const services = [
  {
    title: "Візовий супровід",
    description:
      "Професійна допомога в оформленні віз з чітким розумінням вимог та процедур.",
    features: [
      "перевірка та підготовка документів",
      "консультація щодо вимог країни",
      "супровід подачі заявки",
      "зниження ризиків відмови",
    ],
  },
  {
    title: "Візовий супровід",
    description:
      "Професійна допомога в оформленні віз з чітким розумінням вимог та процедур.",
    features: [
      "перевірка та підготовка документів",
      "консультація щодо вимог країни",
      "супровід подачі заявки",
      "зниження ризиків відмови",
    ],
  },
  {
    title: "Візовий супровід",
    description:
      "Професійна допомога в оформленні віз з чітким розумінням вимог та процедур.",
    features: [
      "перевірка та підготовка документів",
      "консультація щодо вимог країни",
      "супровід подачі заявки",
      "зниження ризиків відмови",
    ],
  },
  {
    title: "Візовий супровід",
    description:
      "Професійна допомога в оформленні віз з чітким розумінням вимог та процедур.",
    features: [
      "перевірка та підготовка документів",
      "консультація щодо вимог країни",
      "супровід подачі заявки",
      "зниження ризиків відмови",
    ],
  },
  {
    title: "Візовий супровід",
    description:
      "Професійна допомога в оформленні віз з чітким розумінням вимог та процедур.",
    features: [
      "перевірка та підготовка документів",
      "консультація щодо вимог країни",
      "супровід подачі заявки",
      "зниження ризиків відмови",
    ],
  },
];

export const ServicesSlider = () => {
  return (
    <section className={styles.services}>
      <div className={styles.services__container}>
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={20}
          slidesPerView={1.2}
          centeredSlides={true}
          loop={true}
          navigation={true}
          pagination={{ clickable: true }}
          breakpoints={{
            768: {
              slidesPerView: 2,
              spaceBetween: 24,
              centeredSlides: false,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 32,
              centeredSlides: true,
            },
          }}
          className={styles.mySwiper}
        >
          {services.map((service, index) => (
            <SwiperSlide key={index} className={styles.slide}>
              <div className={styles.card}>
                <div className={styles.card__border}></div>
                <div className={styles.card__top}>
                  <h3 className={styles.card__title}>{service.title}</h3>
                  <p className={styles.card__description}>
                    {service.description}
                  </p>
                </div>

                <div className={styles.card__bottom}>
                  <div className={styles.card__list_title}>Що входить:</div>
                  <ul className={styles.card__list}>
                    {service.features.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>

                <button className={styles.card__btn}>Дізнатися деталі</button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};
