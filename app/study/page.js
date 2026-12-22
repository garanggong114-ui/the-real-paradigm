import { PageHero } from "@/components/SiteChrome";
import StudyApp from "@/components/StudyApp";
import { Suspense } from "react";

export const metadata = {
  title: "Offline Self Learning — The Real Paradigm",
  description:
    "Deliberate offline self-learning: five structured paths from Computer Basics to Cybertechnology, Machine Learning and All Technology, with practice, check-yourself questions, flashcards, progress and streak — all saved on your device, no internet needed.",
};

export default function StudyPage() {
  return (
    <>
      <PageHero
        eyebrow="Offline Self Learning"
        title="Learn anywhere, even without internet"
        text="Sixty-eight structured lessons in six paths — including GitHub & Web Deployment — objective, simple explanation, example, practice on your own device, and check-yourself questions. Progress, streak and flashcards live on this device. Prepare once while online, then learn offline forever."
      />
      <Suspense fallback={null}><StudyApp /></Suspense>
    </>
  );
}
