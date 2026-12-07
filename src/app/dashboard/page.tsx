import type { Metadata } from "next";
import { scenarios } from "@/content";
import { quizzes } from "@/content/learn-registry";
import { Dashboard } from "@/components/Dashboard";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return <Dashboard scenarios={scenarios.map(({ id, title, track }) => ({ id, title, track }))} quizTitles={Object.fromEntries(quizzes.map((q) => [q.id, q.title]))} />;
}
