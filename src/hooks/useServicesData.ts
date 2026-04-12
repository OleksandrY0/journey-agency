import { useTranslations } from "next-intl";

export const useServicesData = () => {
  const t = useTranslations("Services");

  return [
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
};
