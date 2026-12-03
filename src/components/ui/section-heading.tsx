import type { ReactNode } from "react";
import { navigation } from "@/data/radar.data";

export function SectionHeading({ chapterId, label, title, children }: {
  chapterId: (typeof navigation)[number]["id"];
  label: string;
  title: string;
  children: ReactNode;
}) {
  const chapterNumber = String(navigation.findIndex(({ id }) => id === chapterId) + 1).padStart(2, "0");

  return (
    <header className="section-heading">
      <p className="section-label"><span aria-hidden="true">{chapterNumber}</span>{label}</p>
      <div>
        <h2>{title}</h2>
        <p>{children}</p>
      </div>
    </header>
  );
}
