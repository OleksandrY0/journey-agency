"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import styles from "./ServicesSlider.module.scss";
import { useCountriesList } from "@/hooks/useCountriesList";
import ReactCountryFlag from "react-country-flag";

export const ServicesSlider = () => {
  const COUNTRIES_LIST = useCountriesList();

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
          {COUNTRIES_LIST.map((service) => (
            <SwiperSlide key={service.id} className={styles.slide}>
              <div className={styles.card}>
                {/* <div className={styles.card__border}></div> */}
                <div className={styles.card__top}>
                  <div className={styles.card__top__line}>
                    <h3 className={styles.card__title}>
                      {service.countryName}
                    </h3>
                    <ReactCountryFlag
                      countryCode={service.id}
                      svg
                      className={styles.card__country}
                      aria-label={service.countryName}
                      style={{
                        width: "24px",
                        height: "24px",
                        borderRadius: "50%",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                  <span>{service.target}</span>
                </div>

                <div className={styles.card__bottom}>
                  <h3 className={styles.card__price}>{service.price}</h3>
                  <span className={styles.card__description}>{service.p}</span>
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
