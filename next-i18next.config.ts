import path from "path";

const nextI18NextConfig = {
  i18n: {
    defaultLocale: "en",
    locales: ["en", "fa"],
  },
  localePath: path.resolve("./public/locales"),
};

export default nextI18NextConfig;
