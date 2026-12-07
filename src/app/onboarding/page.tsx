import type { Metadata } from "next";
import { Container } from "@/components/ui";
import { PageHero } from "@/components/PageHero";
import { RoleCards } from "@/components/RoleCards";

export const metadata: Metadata = { title: "Choose how you'll use the lab" };

export default function OnboardingPage() {
  return (
    <>
      <PageHero eyebrow="welcome" title="How will you use AI Reality Lab?" lede="Your choice tailors the dashboard. You can change it any time, and nothing leaves this device unless you sign in." />
      <Container wide className="py-14"><RoleCards /></Container>
    </>
  );
}
