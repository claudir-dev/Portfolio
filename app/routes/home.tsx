import type { Route } from "./+types/home";
import DashboardPage  from "../pages/destaques";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Destaques" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <>
      <DashboardPage />
    </>
  );
}
