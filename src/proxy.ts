import createMiddleware from "next-intl/middleware";

export const locales = ["ua", "en", "ru"] as const;

export default createMiddleware({
  locales,
  defaultLocale: "ua",
});

export const config = {
  matcher: ["/", "/(ua|en|ru)/:path*"],
};
