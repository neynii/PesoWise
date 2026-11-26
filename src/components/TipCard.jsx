function TipCard(props) {
  return (
    <article className="card">
      <p className="card-label">{props.label}</p>
      <h3>{props.title}</h3>
      <p className="card-text">{props.short}</p>
      <p className="card-text">{props.detail}</p>
    </article>
  );
}

export default TipCard;
