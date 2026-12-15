import Image from "next/image";
import { site } from "@/data/site";

export function AboutSection() {
  return (
    <section id="about" aria-label="About me" className="wrap about">
      <div className="about-text">
        <h1>{site.name}</h1>
        <p className="about-role">{site.headline}</p>
        <p className="lead">{site.intro}</p>
        <div className="actions">
          <a href="#projects" className="button button-solid">
            See the projects
          </a>
          {site.cvAvailable && (
            <a href={site.cvPath} className="button">
              Download CV
            </a>
          )}
        </div>
      </div>

      <Image
        src="/img/gabriel-reyna-lentes.webp"
        alt="Gabriel Reyna in glasses, a white shirt and a dark coat, hands in the pockets, with a garden behind."
        width={1200}
        height={1500}
        sizes="(min-width: 720px) 36vw, 90vw"
        className="about-photo"
        preload
      />
    </section>
  );
}
