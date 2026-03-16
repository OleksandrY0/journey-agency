"use client";

import { useState } from "react";
import styles from "./Form.module.scss";

const FORM_INPUTS = [
  { id: "name", label: "Ім'я", type: "text", placeholder: "Ваші дані" },
  {
    id: "email",
    label: "Електронна пошта",
    type: "email",
    placeholder: "Ваша пошта",
  },
  {
    id: "message",
    label: "Повідомлення",
    type: "text",
    placeholder: "Введіть текст",
  },
] as const;

const EMAIL_PATTERN = /^[\w.+-]+@([\w-]+\.){1,3}[\w-]{2,}$/;

export const Form = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({ name: "", email: "", message: "" });

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = { name: "", email: "", message: "" };
    let isErr = false;

    if (formData.name.trim().length === 0) {
      newErrors.name = "Будь ласка, введіть імʼя";
      isErr = true;
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Ваше ім'я занадто коротке";
      isErr = true;
    }

    if (!EMAIL_PATTERN.test(formData.email)) {
      newErrors.email = "Введіть коректний email";
      isErr = true;
    }

    if (formData.message.trim().length < 6) {
      newErrors.message = "Опишіть проблему (Мінімум 6 символів)";
      isErr = true;
    }

    setErrors(newErrors);

    if (isErr) {
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormData({ name: "", email: "", message: "" });
        alert("Заявка прийнята");
      } else {
        alert("Помилка при відправці сервером");
      }
    } catch (error) {
      console.error("Помилка мережі:", error);
    }
  };

  return (
    <section className={styles.form__section}>
      <form className={styles.form} onSubmit={handleFormSubmit} noValidate>
        <h3 className={styles.form__title}>Подати заявку</h3>
        <p className={styles.form__p}>
          Будь-ласка, заповніть форму нижче для консультації
        </p>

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

        <button className={styles.form__btn} type="submit">
          Дізнатися деталі
        </button>
      </form>
    </section>
  );
};
