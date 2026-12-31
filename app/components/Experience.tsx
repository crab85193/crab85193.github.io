import HeadingText from "./HeadingText";
import { Sprite } from "../illustrations/Sprites";
import { pixels } from "../illustrations/Pixels";
import data from "../profile.json";
const { experience, organizations } = data;
export default function Experience() {
  return (
    <section id="experience">
      <h2 id="story">{pixels.folder}Experience</h2>
      {experience.map(({ year, events }) => (
        <article key={year}>
          <h3 className="when">{year}年</h3>
          <ol>
            {events.map((event) => {
              const org =
                organizations[event.organization as keyof typeof organizations];
              if (!org)
                throw new Error("Missing organization: " + event.organization);
              return (
                <li key={event.title} id={"id" in event ? event.id : undefined}>
                  <div className="event-mark">
                    <Sprite name={event.sprite} />

                    <time
                      dateTime={
                        year + "-" + String(event.month).padStart(2, "0")
                      }
                    >
                      <span>{year}年</span>
                      {event.month}月
                    </time>
                  </div>
                  <h4>
                    <a className="organization" href={org.url}>
                      <HeadingText>{org.name}</HeadingText>
                    </a>
                    <HeadingText>{event.title}</HeadingText>
                  </h4>
                  {event.content &&
                    event.content
                      .split("\n\n")
                      .map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {"gpa" in event && event.gpa && (
                    <small className="education-meta">
                      {"degree" in event && event.degree && (
                        <span>{event.degree}</span>
                      )}
                      <span>GPA {event.gpa}</span>
                    </small>
                  )}
                </li>
              );
            })}
          </ol>
        </article>
      ))}
    </section>
  );
}
