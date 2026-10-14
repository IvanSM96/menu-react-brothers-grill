function MenuItem({ item }) {
  if (item.type === "subtitle") {
    return (
      <div className="nuevo-note-row" role="heading" aria-level="3">
        <strong>{item.label || item.name}</strong>
        <span>{item.subtitle?.join(" ")}</span>
      </div>
    );
  }

  return (
    <article className="nuevo-menu-item" role="listitem" aria-label={`${item.name} - $${item.price}`}>
      <div className="nuevo-item-copy">
        <h3>{item.name} {item.badge && <span className="nuevo-badge" aria-label={item.badge}>{item.badge}</span>}</h3>
        {item.subtitle?.map((sub, i) => <p key={i}>{sub}</p>)}
      </div>
      <strong className="nuevo-price" aria-label={`Precio: $${item.price}`}>
        ${item.price}
      </strong>
    </article>
  );
}

export default MenuItem;
