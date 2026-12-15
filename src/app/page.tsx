import { AboutSection } from "@/components/layout/about-section";
import { ContactSection } from "@/components/layout/contact-section";
import { ExperienceSection } from "@/components/layout/experience-section";
import { PersonJsonLd } from "@/components/layout/person-json-ld";
import { StackSection } from "@/components/layout/stack-section";
import { ProjectsSection } from "@/components/project/projects-section";
import { ToolFilterProvider } from "@/components/project/tool-filter";
import { getOtherWork, getScreens } from "@/data/projects";
import { stack } from "@/data/stack";

/**
 * Five sections, each with its own device: the portrait, the wall of screens,
 * the phone, the tablet and the message window (instrucciones.md §5).
 */
export default function HomePage() {
  return (
    <>
      <PersonJsonLd />
      <AboutSection />
      <ToolFilterProvider>
        <ProjectsSection
          screens={getScreens()}
          groups={stack}
          otherWork={getOtherWork().map(({ slug, title, line }) => ({
            slug,
            title,
            line,
          }))}
        />
        <StackSection groups={stack} />
      </ToolFilterProvider>
      <ExperienceSection />
      <ContactSection />
    </>
  );
}
