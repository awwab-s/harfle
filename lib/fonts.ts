import {
  Cairo,
  Noto_Naskh_Arabic,
  Noto_Nastaliq_Urdu,
  Rubik,
} from "next/font/google";

export const urduFont = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: "400",
  display: "swap",
});

export const arabicFont = Cairo({
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
});

export const farsiFont = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
});

export const englishFont = Rubik({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});
