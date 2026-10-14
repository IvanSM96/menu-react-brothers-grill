import MenuItem from "./MenuItem";

function MenuSection({ section }) {
  return (
    <section className="nuevo-menu-section" id={section.id} aria-label={`Sección ${section.title}`}>
      <div className="nuevo-section-heading">
        <span>
          <span className="nuevo-section-title">{section.title}</span>
          {section.subtitle?.map((sub, i) => <span className="nuevo-section-subtitle" key={i}>{sub}</span>)}
        </span>
      </div>

      <div className="nuevo-menu-items" role="list" aria-label={`Artículos en ${section.title}`}>
        {section.items.map((item, i) => <MenuItem item={item} key={i} />)}
      </div>
    </section>
  );
}

export default MenuSection;
