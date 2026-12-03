import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";

export const metadata: Metadata = {
  title: "Radar Solar | Energía solar en Colombia",
  icons: { icon: "/radar-solar-mark.svg" },
  description: "Diagnóstico económico del sector solar colombiano para el Hub de Negocios de la Universidad Icesi.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es-CO"><body>{children}</body></html>;
}
