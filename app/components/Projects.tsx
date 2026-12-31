import Driver from "../illustrations/Driver";
import TechBadge from "./TechBadge";
import { pixels } from "../illustrations/Pixels";
import data from "../profile.json";
const { projects } = data;
export default function Projects() {
  return (
    <section id="projects">
      <h2>{pixels.screen}Projects</h2>
      {projects.map((e) => (
        <article key={e.title}>
          <div className={"art art-" + e.art} aria-hidden="true">
            {e.art === "driver" ? (
              <Driver />
            ) : e.art === "bank" ? (
              <code>
                ├ deposit
                <br />├ withdraw
                <br />└ getBalance
              </code>
            ) : null}
          </div>
          <div className="work-copy">
            <time dateTime={e.started}>
              制作開始 {e.started.replace("-", ".")}
            </time>
            <h3>{e.title}</h3>
            <p>{e.content}</p>
            <p className="stack">
              {e.badges.map((b) => (
                <TechBadge key={b.name} item={b} />
              ))}
            </p>
            {e.links.length > 0 && (
              <div className="sources">
                {e.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    title={e.title + " " + link.name}
                    aria-label={e.title + " " + link.name}
                  >
                    <img
                      src={`/icons/${link.icon}`}
                      alt=""
                      width="24"
                      height="24"
                    />
                  </a>
                ))}
              </div>
            )}
          </div>
        </article>
      ))}
    </section>
  );
}
