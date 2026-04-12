"use client";

import Link from "next/link";
import styles from "./Header.module.scss";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { locales } from "@/proxy";

import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";

export const Header = () => {
  const [isOpenServices, setIsOpenServices] = useState(false);
  const [isOpenLanguages, setIsOpenLanguages] = useState(false);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileLangOpen, setMobileLangOpen] = useState(false);

  const t = useTranslations("Header");
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const closeMenu = () => {
    setIsMenuOpen(false);
    setMobileServicesOpen(false);
    setMobileLangOpen(false);
  };

  const changeLanguage = (newLocale: string) => {
    if (!pathname) return;
    const segments = pathname.split("/");
    segments[1] = newLocale;
    router.push(segments.join("/"));

    closeMenu();
    setIsOpenLanguages(false);
  };

  const SERVICES_LINKS = [
    { label: t("servicesList.concierge"), href: "#" },
    { label: t("servicesList.visa"), href: "#" },
    { label: t("servicesList.consulting"), href: "#" },
    { label: t("servicesList.b2b"), href: "#" },
    { label: t("servicesList.guides"), href: "#" },
  ];

  const currentLang = pathname?.split("/")[1]?.toUpperCase() || "UA";

  return (
    <header className={styles.header}>
      <div className={styles.header__logo}>
        <Link href="/" onClick={closeMenu}>
          <span className={styles.header__logo__text}>
            JOURNEY <br /> AGENCY
          </span>
        </Link>
      </div>

      <nav className={styles.header__nav} aria-label="Головне навігаційне меню">
        <ul className={styles.header__nav__list}>
          <li className={styles.header__nav__list__item}>
            <Link href="#about">
              <span className={styles.header__nav__list__item__link}>
                {t("about")}
              </span>
            </Link>
          </li>

          <li
            className={styles.header__nav__list__item}
            onMouseEnter={() => setIsOpenServices(true)}
            onMouseLeave={() => setIsOpenServices(false)}
          >
            <span className={styles.header__nav__list__item__link}>
              {t("services")}
            </span>
            <ChevronDown
              size={16}
              className={`${styles.header__dropdown} ${isOpenServices ? styles.active : ""}`}
            />

            {isOpenServices && (
              <ul className={styles.dropdown_menu}>
                {SERVICES_LINKS.map((service) => (
                  <li key={service.label}>
                    <Link href={service.href}>{service.label}</Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        </ul>

        <div className={styles.header__nav__right}>
          <Link
            href="#contacts"
            className={styles.header__nav__right__contacts}
          >
            {t("contacts")}
          </Link>

          <div
            className={styles.header__nav__right__language}
            onMouseEnter={() => setIsOpenLanguages(true)}
            onMouseLeave={() => setIsOpenLanguages(false)}
          >
            <div className="header__nav__right__language__wrapper">
              <button className={styles.header__nav__right__language__btn}>
                {currentLang}
              </button>
              <ChevronDown
                size={12}
                className={`${styles.header__dropdown} ${isOpenLanguages ? styles.active : ""}`}
              />
            </div>
            {isOpenLanguages && (
              <ul className={styles.dropdown_languages}>
                {locales.map((locale) => (
                  <li key={locale}>
                    <button onClick={() => changeLanguage(locale)}>
                      {locale.toUpperCase()}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </nav>

      <button
        className={styles.header__burger}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label={isMenuOpen ? "Закрити меню" : "Відкрити меню"}
        aria-expanded={isMenuOpen}
      >
        {isMenuOpen ? (
          <X size={24} color="#ffffff" className={styles.header__burger__img} />
        ) : (
          <Menu
            size={24}
            color="#ffffff"
            className={styles.header__burger__img}
          />
        )}
      </button>

      <div
        className={`${styles.mobileMenu} ${isMenuOpen ? styles.mobileMenu__active : ""}`}
      >
        <nav
          aria-label="Мобільна навігація"
          style={{ flex: 1, display: "flex", flexDirection: "column" }}
        >
          <ul className={styles.mobileMenu__list}>
            <li className={styles.mobileMenu__list__item_wrapper}>
              <button
                className={styles.mobileMenu__list__item}
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                aria-expanded={mobileServicesOpen}
              >
                <p>{t("services")}</p>
                <ChevronRight
                  size={18}
                  className={`${styles.mobileMenu__dropdown} ${mobileServicesOpen ? styles.mobileMenu__dropdown__active : ""}`}
                />
              </button>

              <ul
                className={`${styles.mobileSubMenu} ${mobileServicesOpen ? styles.mobileSubMenu__active : ""}`}
              >
                {SERVICES_LINKS.map((service, index) => (
                  <li key={index}>
                    <Link href={service.href} onClick={closeMenu}>
                      {service.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>

            <li className={styles.mobileMenu__list__item}>
              <Link href="#about" onClick={closeMenu}>
                <p>{t("about")}</p>
              </Link>
            </li>

            <li className={styles.mobileMenu__list__item}>
              <Link href="#contacts" onClick={closeMenu}>
                <p>{t("contacts")}</p>
              </Link>
            </li>

            <li className={styles.mobileMenu__list__item_wrapper}>
              <button
                className={styles.mobileMenu__list__item}
                onClick={() => setMobileLangOpen(!mobileLangOpen)}
                aria-expanded={mobileLangOpen}
              >
                <p>{t("language")}</p>
                <ChevronRight
                  size={18}
                  className={`${styles.mobileMenu__dropdown} ${mobileLangOpen ? styles.mobileMenu__dropdown__active : ""}`}
                />
              </button>

              <ul
                className={`${styles.mobileSubMenu} ${mobileLangOpen ? styles.mobileSubMenu__active : ""}`}
              >
                {locales.map((locale) => (
                  <li key={locale}>
                    <button onClick={() => changeLanguage(locale)}>
                      {locale.toUpperCase()}
                    </button>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </nav>

        <button className={styles.mobileMenu__btn}>{t("consultation")}</button>
      </div>
    </header>
  );
};
