import type { Metadata } from "next";
import Agenda from "./agenda";

export const metadata: Metadata = {
  title: "Demonstração: agenda online",
  robots: { index: false },
};

export default function Page() {
  return <Agenda />;
}
