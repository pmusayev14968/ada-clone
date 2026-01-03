import { Link } from "react-router-dom";

export default function Card({ title, meta, description, to, badge }) {
  return (
    <article className="uiCard">
      <div className="uiCardTop">
        {badge ? <span className="uiBadge">{badge}</span> : <span />}
        {meta ? <span className="uiMeta">{meta}</span> : null}
      </div>

      <h3 className="uiTitle">{title}</h3>

      {description ? <p className="uiDesc">{description}</p> : null}

      {to ? (
        <Link className="uiLink" to={to}>
          View details →
        </Link>
      ) : null}
    </article>
  );
}
