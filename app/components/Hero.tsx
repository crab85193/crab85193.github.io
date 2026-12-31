import { Newspaper } from "lucide-react";
import Portrait from "./Portrait";
import { pixels, PixelText } from "../illustrations/Pixels";
import { Sprite } from "../illustrations/Sprites";
const socialIcons: Record<string, string> = {
  X: "/icons/x.svg",
  Misskey: "/icons/misskey.svg",
  GitHub: "/icons/skills/github.svg",
};

import data from "../profile.json";
const { hero } = data;
export default function Hero() {
  return (
    <header>
      <div className="sky">
        <div lang="en" className="hello">
          <p>
            <PixelText text={hero.intro} />
          </p>
          <h1>
            <PixelText text={hero.title} />
          </h1>
          <p>
            <PixelText text={hero.content} />
          </p>
        </div>
        <section className="window" id="about" tabIndex={-1}>
          <h2>{pixels.crab} About Me</h2>
          <div className="intro">
            <div
              className="portrait"
              role="img"
              aria-label="Crab Andersonのカニのアイコン"
            >
              <Portrait />
            </div>
            <div>
              {hero.about.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>
          <div className="social" role="group" aria-label="外部リンク">
            {Object.entries(hero.links).map(([name, url]) => (
              <a key={name} href={url} aria-label={name} title={name}>
                {socialIcons[name] ? (
                  <img src={socialIcons[name]} alt="" width="17" height="17" />
                ) : (
                  <Newspaper size={17} aria-hidden="true" />
                )}
              </a>
            ))}
          </div>
        </section>
        <nav aria-label="ページ内の目次">
          <a href="#experience">{pixels.folder}Experience</a>
          <a href="#projects">{pixels.screen}Projects</a>
          <a href="#skills">{pixels.disk}Skills</a>
          <a href="#achievements" aria-label="Achievements 資格・活動実績">
            <Sprite name="trophy" />
            Achievements
          </a>
          <a href="#contact">{pixels.letter}Contact</a>
        </nav>
      </div>
    </header>
  );
}
