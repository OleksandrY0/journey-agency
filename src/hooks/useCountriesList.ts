import { useTranslations } from "next-intl";

export const countryIds = [
  "PL",
  "AU",
  "DE",
  "KR",
  "AE",
  "GB",
  "US",
  "JP",
  "CA",
];

export const useCountriesList = () => {
  const t = useTranslations("Countries");

  return countryIds.map((id) => ({
    id,
    countryName: t(`list.${id}.countryName`),
    target: t("target"),
    price: t(`list.${id}.price`),
    p: t("p"),
    btnText: t("btnText"),
  }));
};
