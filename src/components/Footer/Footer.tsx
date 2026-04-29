import Link from "next/link";
import styles from "./Footer.module.scss";
import { useTranslations } from "next-intl";

export const Footer = () => {
  const t = useTranslations("Footer");

  return (
    <footer className={styles.footer}>
      <div className={styles.footer__top}>
        <div className={styles.footer__top__text}>
          <p className={styles.footer__p}>{t("subtitle")}</p>
          <h2 className={styles.footer__title}>{t("title")}</h2>
        </div>
        <div className={styles.footer__top__info}>
          <div className={styles.footer__logo}>
            JOURNEY <br /> AGENCY
          </div>
          <ul className={styles.footer__list}>
            <li className={styles.footer__list__item}>
              <a
                href="https://instagram.com/uniteforukrainelviv"
                target="_blank"
                rel="noreferrer"
              >
                @uniteforukrainelviv
              </a>
            </li>
            <li className={styles.footer__list__item}>
              <a href="mailto:journeyagency@gmail.com">
                journeyagency@gmail.com
              </a>
            </li>
            <li className={styles.footer__list__item}>
              <a href="tel:+380685754425">+380 68 575 44 25</a>
            </li>
            <li className={styles.footer__list__item}>
              <a href="#" target="_blank">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.footer__bottom}>
        <Link href="/" className={styles.footer__logo_small}>
          JOURNEY <br /> AGENCY
        </Link>

        <nav className={styles.footer__nav}>
          <ul className={styles.footer__nav__list}>
            <li>
              <Link href="#about">{t("about")}</Link>
            </li>
            <li>
              <Link href="#services">{t("services")}</Link>
            </li>
            <li>
              <Link href="#contacts">{t("contacts")}</Link>
            </li>
          </ul>
        </nav>

        <div className={styles.footer__date}>
          © {new Date().getFullYear()} {t("copyright")}
        </div>
      </div>
    </footer>
  );
};
