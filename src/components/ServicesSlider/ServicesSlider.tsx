"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import styles from "./ServicesSlider.module.scss";
import { useTranslations } from "next-intl";

export const ServicesSlider = () => {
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
          {SERVICES_DATA.map((service, index) => (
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

                <button className={styles.card__btn}>{service.btnText}</button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};
