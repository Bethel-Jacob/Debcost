
import { Link } from "react-router-dom";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  copy: string;
  image?: string;
};

export function PageHero({
  eyebrow,
  title,
  copy,
  image,
}: PageHeroProps) {
  return (
    <section
      className={`page-hero ${image ? "page-hero--image" : ""}`}
      style={
        image
          ? { backgroundImage: `url("${image}")` }
          : undefined
      }
    >
      <div className="shell page-hero__grid">
        <span className="eyebrow eyebrow--light">{eyebrow}</span>

        <div>
          <h1>{title}</h1>
          <p>{copy}</p>
        </div>

        <Link to="/contact">
          Start a conversation <span>→</span>
        </Link>
      </div>
    </section>
  );
}
