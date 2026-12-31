import HeadingText from "./HeadingText";
import { Sprite } from "../illustrations/Sprites";
import data from "../profile.json";
const { achievements } = data;
export default function Achievements() {
  return (
    <section id="achievements">
      <h2>
        <Sprite name="trophy" />
        <span><span>Qualifications &amp;</span> Achievements</span>
      </h2>
      {achievements.map((e) => (
        <article key={e.title} id={e.id}>
          <div className="award-date">
            <Sprite name={e.sprite} />
            {e.date}
          </div>
          <div>
            <h3>
              <a href={e.url}><HeadingText>{e.title}</HeadingText></a>
            </h3>
            <p>{e.content}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
