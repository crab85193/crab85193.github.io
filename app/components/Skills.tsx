import Study from "../illustrations/Study";
import TechBadge from "./TechBadge";
import { pixels } from "../illustrations/Pixels";
import data from "../profile.json";
const { skills } = data;
export default function Skills() {
  return (
    <section id="skills">
      <h2>{pixels.disk}Technical Skills</h2>
      <div className="desk">
        <Study />
        <dl>
          {skills.map((group) => (
            <div key={group.title}>
              <dt>{group.title}</dt>
              <dd>
                {group.items.map((item) => (
                  <TechBadge key={item.name} item={item} />
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
