import { GeistMono } from "geist/font/mono";
import {
  // IBM_Plex_Mono as FontMono,
  Caveat as FontHandwritten,
  IBM_Plex_Sans as FontSans,
} from "next/font/google";

export const fontSans = FontSans({
  weight: ["400", "500", "600"],
  display: "swap",
  subsets: ["latin"],
  variable: "--font-sans",
});

export const fontHandwritten = FontHandwritten({
  weight: ["400", "500"],
  display: "swap",
  subsets: ["latin"],
  variable: "--font-handwritten",
});

// export const fontMono = FontMono({
//   weight: ["400", "500", "600"],
//   display: "swap",
//   subsets: ["latin"],
//   variable: "--font-mono",
// });
export const fontMono = GeistMono;
