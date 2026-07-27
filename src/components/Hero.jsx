import { WA, Icon } from "./UI";
export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="kicker">
            <i />
            📍 Atendemos Lima, Callao y provincias
          </div>
          <h1>
            Mudanzas seguras en Lima, Callao y <em>todo el Perú</em>
          </h1>
          <p>
            Trasladamos tus pertenencias con cuidado, puntualidad y personal
            responsable. Mudanzas para hogares, departamentos, oficinas y
            provincias.
          </p>
          <div className="actions">
            <WA message="Hola, quiero solicitar una cotización gratis para mi mudanza con MUDANZAS JM">
              Cotizar por WhatsApp
            </WA>
            <a className="btn secondary" href="#servicios">
              Ver servicios →
            </a>
          </div>
          <div className="badges">
            {[
              "Atención rápida",
              "Embalaje seguro",
              "Todo el Perú",
              "Personal responsable",
            ].map((x) => (
              <span key={x}>✓ {x}</span>
            ))}
          </div>
        </div>
        <div className="hero-image">
          <img
            src="/assets/cajas-mudanza.png"
            alt="Cajas embaladas listas para una mudanza puntual y segura"
          />
          <div className="float-card top">
            <Icon name="shield" />
            <b>
              Transporte seguro<small>Cuidamos cada detalle</small>
            </b>
          </div>
          <div className="float-card bottom">
            <Icon name="clock" />
            <b>
              Respuesta rápida<small>Cotiza por WhatsApp</small>
            </b>
          </div>
        </div>
      </div>
    </section>
  );
}
