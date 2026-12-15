import type { Metadata } from "next";
import { AboutSection } from "@/components/layout/about-section";
import { ContactSection } from "@/components/layout/contact-section";
import { ExperienceSection } from "@/components/layout/experience-section";
import { PersonJsonLd } from "@/components/layout/person-json-ld";
import { StackSection } from "@/components/layout/stack-section";
import { ProjectsSection } from "@/components/project/projects-section";
import { ToolFilterProvider } from "@/components/project/tool-filter";
import { pages } from "@/data/experience";
import { getOtherWork, getScreens } from "@/data/projects";
import { getStack } from "@/data/stack";
import { alternates } from "@/i18n/lang";
import { getLang } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  return { alternates: alternates(await getLang(), "/") };
}

/**
 * Five sections, each with its own device: the portrait, the wall of screens,
 * the phone, the tablet and the message window (instrucciones.md §5).
 */
export default async function HomePage() {
  const lang = await getLang();
  const stack = getStack(lang);

  return (
    <>
      <PersonJsonLd lang={lang} />
      <AboutSection lang={lang} />
      <ToolFilterProvider>
        <ProjectsSection
          lang={lang}
          screens={getScreens(lang)}
          groups={stack}
          otherWork={getOtherWork(lang).map(({ slug, title, line }) => ({
            slug,
            title,
            line,
          }))}
        />
        <StackSection lang={lang} groups={stack} />
      </ToolFilterProvider>
      <ExperienceSection lang={lang} pages={pages[lang]} />
      <ContactSection lang={lang} />
    </>
  );
}
