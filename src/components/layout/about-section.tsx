import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

/**
 * The collage hangs over the edge of the section on purpose: the small screen
 * lands on the dark wall of projects and leads the eye there.
 */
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

      <div className="collage">
        <Image
          src="/img/gabriel-reyna.webp"
          alt="Gabriel Reyna on a garden staircase, in a white shirt and tie, with a jacket over the shoulder."
          width={538}
          height={717}
          sizes="(min-width: 720px) 36vw, 90vw"
          className="collage-photo"
          preload
        />
        <Link
          href="/projects/smart-kitchen-intelligence"
          aria-label="Open Smart Kitchen Intelligence"
          className="collage-screen"
        >
          <span className="bezel">
            <Image
              src="/projects/smart-kitchen-semanas.webp"
              alt="Bar chart of money lost per week. The week of March 9 is the highest."
              width={1600}
              height={1000}
              sizes="(min-width: 720px) 24vw, 60vw"
            />
          </span>
        </Link>
      </div>
    </section>
  );
}
