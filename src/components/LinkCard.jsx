export default function LinkCard({ link, onRemove }) {
  return (
    <article className="link-card">
      <div className="link-card__main">
        {link.tag ? <span className="link-card__tag">{link.tag}</span> : null}
        <h3 className="link-card__title">{link.title}</h3>
        <a
          className="link-card__url"
          href={link.url}
          target="_blank"
          rel="noreferrer"
        >
          {link.url}
        </a>
      </div>
      <button
        type="button"
        className="link-card__remove"
        onClick={() => onRemove(link.id)}
        aria-label={`Remove ${link.title}`}
      >
        Remove
      </button>
    </article>
  );
}
