
import { Link } from "react-router-dom";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      className={`logo ${light ? "logo--light" : ""}`}
      to="/"
      aria-label="Debcost Nigeria Limited home"
    >
      <img
        src="/images/debcost-logo.png"
        alt="Debcost Nigeria Limited — RC: 45749"
        className="logo__image"
      />
    </Link>
  );
}
