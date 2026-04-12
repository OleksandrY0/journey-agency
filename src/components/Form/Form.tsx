"use client";

import { useState } from "react";
import styles from "./Form.module.scss";
import { useTranslations } from "next-intl";
import { sendContactForm } from "@/services/contact";
import { Loader } from "lucide-react";

const EMAIL_PATTERN = /^[\w.+-]+@([\w-]+\.){1,3}[\w-]{2,}$/;

export const Form = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const t = useTranslations("Form");

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = { name: "", email: "", message: "" };
    let isErr = false;

    if (formData.name.trim().length === 0) {
      newErrors.name = t("errors.nameEmpty");
      isErr = true;
    } else if (formData.name.trim().length < 2) {
      newErrors.name = t("errors.nameShort");
      isErr = true;
    }

    if (!EMAIL_PATTERN.test(formData.email)) {
      newErrors.email = t("errors.emailInvalid");
      isErr = true;
    }

    if (formData.message.trim().length < 6) {
      newErrors.message = t("errors.messageShort");
      isErr = true;
    }

    setErrors(newErrors);

    if (isErr) {
      return;
    }

    setLoading(true);

    try {
      await sendContactForm(formData);

      setFormData({ name: "", email: "", message: "" });
      alert(t("alerts.success"));
    } catch (error) {
      console.error("Помилка мережі:", error);
      alert(t("alerts.error"));
    } finally {
      setLoading(false);
    }
  };

  const FORM_INPUTS = [
    {
      id: "name",
      label: t("labels.name"),
      type: "text",
      placeholder: t("placeholders.name"),
    },
    {
      id: "email",
      label: t("labels.email"),
      type: "email",
      placeholder: t("placeholders.email"),
    },
    {
      id: "message",
      label: t("labels.message"),
      type: "text",
      placeholder: t("placeholders.message"),
    },
  ] as const;

  return (
    <section className={styles.form__section}>
      <form className={styles.form} onSubmit={handleFormSubmit} noValidate>
        <h3 className={styles.form__title}>{t("title")}</h3>
        <p className={styles.form__p}>{t("subtitle")}</p>

        {FORM_INPUTS.map((el) => {
          const fieldId = el.id as keyof typeof formData;
          const hasError = !!errors[fieldId];

          return (
            <div className={styles.form__box} key={el.id}>
              <label htmlFor={el.id} className={styles.form__label}>
                {el.label}
              </label>
              <input
                type={el.type}
                placeholder={el.placeholder}
                id={el.id}
                className={`${styles.form__input} ${hasError ? styles.form__input__err : ""}`}
                value={formData[fieldId]}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, [el.id]: e.target.value }))
                }
              />
              {hasError && (
                <p className={styles.form__input__err__msg}>
                  {errors[fieldId]}
                </p>
              )}
            </div>
          );
        })}

        <button className={styles.form__btn} type="submit" disabled={loading}>
          {loading ? <Loader className={styles.loader} /> : t("button")}
        </button>
      </form>
    </section>
  );
};
