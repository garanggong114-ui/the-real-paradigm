import { PageHero } from "@/components/SiteChrome";
import AiApp from "@/components/AiApp";

export const metadata = {
  title: "Cyber AI App — The Real Paradigm",
  description:
    "Use the Paradigm cyber AI app: ask about cybersecurity and digital safety, build strong prompts, explore cybertechnology topics, and take the quiz.",
};

export default function AssistantPage() {
  return (
    <>
      <PageHero
        eyebrow="Cyber AI App"
        title="Use the Paradigm Cyber AI"
        text="This is a working practice AI app, mostly about cybertechnology. Ask the assistant about cybersecurity, networks and digital safety, build strong prompts, explore topics, and test yourself with the quiz — everything runs inside the app, no API key needed."
      />
      <AiApp />
    </>
  );
}
