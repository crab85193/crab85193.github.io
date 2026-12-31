import { pixels } from "../illustrations/Pixels";
import Shore from "./Shore";
import data from "../profile.json";
const { contact } = data;
export default function Contact() {
  return (
    <footer id="contact">
      <h2>
        {pixels.letter}
        {contact.title}
      </h2>
      <p>{contact.content}</p>
      <div className="reach">
        <a
          className="mail"
          href={"mailto:" + contact.email}
          target="_blank"
          rel="noopener noreferrer"
        >
          {pixels.letter}
          {contact.email}
        </a>
      </div>
      <Shore />
      <small>© {new Date().getFullYear()} All rights reserved</small>
    </footer>
  );
}
