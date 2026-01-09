import "./App.css";
import { menu } from "./menu";

function App() {
  return (
    <div className="menu-padre">
      <div className="menu-encabezado">
        <h1 className="nombre">Brother's Grill</h1>
      </div>

      <div className="menu-columnas">
        {/* COLUMNA IZQUIERDA */}
        <div className="menu-col">
          {menu.left.map((section) => (
            <div className="menu-seccion" key={section.id}>
              <h2 className="menu-enc">{section.title}</h2>
              {section.subtitle.map((sub, i) => (
                <p className="menu-sub" key={i}>
                  {sub}
                </p>
              ))}

              {section.items.map((item, i) => (
                <div className="item" key={i}>
                  <span>
                    {item.name}
                    {/* <span className="menu-sub">{item.price}</span> */}
                  </span>
                  <span>${item.price}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* COLUMNA DERECHA */}
        <div className="menu-col">
          {menu.right.map((section) => (
            <div className="menu-seccion" key={section.id}>
              <h2 className="menu-enc">{section.title}</h2>

              {section.subtitle.map((sub, i) => (
                <p className="menu-sub" key={i}>
                  {sub}
                </p>
              ))}

              {section.items.map((item, i) => (
                <div className="item" key={i}>
                  <span>{item.name}</span>
                  <span>${item.price}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
