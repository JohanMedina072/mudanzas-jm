import { Title, WA, Icon } from "./UI";
export function TrustBar() {
  let a = [
    ["whatsapp", "Cotización rápida", "Directo por WhatsApp"],
    ["shield", "Cuidado especial", "Muebles y objetos frágiles"],
    ["truck", "Cobertura nacional", "Lima, Callao y provincias"],
    ["office", "Hogares y empresas", "Soluciones a tu medida"],
  ];
  return (
    <section className="trust">
      <div className="container trust-grid">
        {a.map(([i, t, s]) => (
          <div key={t}>
            <Icon name={i} />
            <p>
              <b>{t}</b>
              <small>{s}</small>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
export function About() {
  return (
    <section className="section" id="nosotros">
      <div className="container split">
        <div className="about-art">
          <img
            src="/assets/cajas-mudanza.png"
            alt="Cajas protegidas para una mudanza ordenada"
          />
          <div>
            ✓{" "}
            <b>
              Tu tranquilidad<small>es nuestra prioridad</small>
            </b>
          </div>
        </div>
        <div>
          <Title tag="Sobre nosotros" title="Tu mudanza en buenas manos" left>
            MUDANZAS JM ayuda a familias, profesionales y empresas a mudarse de
            forma segura, ordenada y sin estrés. Cuidamos cada detalle, desde el
            embalaje hasta la carga, transporte y descarga.
          </Title>
          <div className="values">
            {[
              "Puntualidad",
              "Responsabilidad",
              "Cuidado",
              "Comunicación",
              "Seguridad",
              "Trato amable",
            ].map((x) => (
              <span key={x}>✓ {x}</span>
            ))}
          </div>
          <WA className="textlink">Conversemos sobre tu mudanza</WA>
        </div>
      </div>
    </section>
  );
}
const sv = [
  [
    "home",
    "Casas y departamentos",
    "Trasladamos muebles, electrodomésticos y pertenencias con cuidado de inicio a fin.",
  ],
  [
    "office",
    "Mudanzas de oficinas",
    "Coordinamos mobiliario y equipos para reducir interrupciones en tu operación.",
  ],
  [
    "truck",
    "Mudanzas a provincias",
    "Desde Lima hacia distintas ciudades del Perú y viceversa, según disponibilidad.",
  ],
  [
    "box",
    "Servicio de embalaje",
    "Protegemos muebles y objetos delicados con los materiales adecuados.",
  ],
  [
    "lift",
    "Izaje de muebles",
    "Soluciones para objetos que no pasan por escaleras o ascensores.",
  ],
  [
    "load",
    "Carga y descarga",
    "Personal responsable para manipular y acomodar tus pertenencias.",
  ],
];
export function Services() {
  return (
    <section className="section pale" id="servicios">
      <div className="container">
        <Title tag="Nuestros servicios" title="Una solución para cada traslado">
          Cotiza según el volumen, la distancia y las características de tu
          mudanza.
        </Title>
        <div className="cards">
          {sv.map(([i, t, p], n) => (
            <article key={t}>
              <i>0{n + 1}</i>
              <Icon name={i} />
              <h3>{t}</h3>
              <p>{p}</p>
              <WA
                className="textlink"
                message={`Hola, quiero cotizar el servicio de ${t.toLowerCase()} con MUDANZAS JM`}
              >
                Cotizar este servicio
              </WA>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function FeaturedService() {
  let x = [
    "Evaluación de la mudanza",
    "Embalaje de muebles y objetos delicados",
    "Carga y descarga",
    "Transporte seguro",
    "Mudanzas locales y a provincias",
    "Comunicación por WhatsApp",
  ];
  return (
    <section className="featured">
      <div className="container split">
        <div>
          <Title
            tag="Servicio integral"
            title="Mudanza completa, sin complicaciones"
            left
            light
          >
            Te acompañamos en todo el proceso: evaluación, embalaje, carga,
            transporte y descarga. Ideal para familias y oficinas.
          </Title>
          <div className="checklist">
            {x.map((v) => (
              <span key={v}>✓ {v}</span>
            ))}
          </div>
          <WA message="Hola, quiero cotizar una mudanza completa con MUDANZAS JM">
            Quiero cotizar mi mudanza
          </WA>
        </div>
        <div className="feature-art">
          <img src="/assets/logo-mudanzas-jm.png" alt="Camión de MUDANZAS JM" />
          <div>
            <b>LIMA</b>
            <i />
            🚚
            <i />
            <b>DESTINO</b>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Coverage() {
  let d = [
    "Miraflores",
    "San Isidro",
    "Surco",
    "La Molina",
    "San Borja",
    "Chorrillos",
    "Barranco",
    "Surquillo",
    "San Miguel",
    "Magdalena",
    "Pueblo Libre",
    "Jesús María",
    "Lince",
    "Los Olivos",
    "Comas",
    "S. J. de Lurigancho",
    "Villa El Salvador",
    "Villa M. del Triunfo",
    "S. J. de Miraflores",
    "Callao",
    "Otros distritos",
  ];
  let c = [
    "Arequipa",
    "Trujillo",
    "Chiclayo",
    "Piura",
    "Ica",
    "Cusco",
    "Huancayo",
    "Otras ciudades",
  ];
  return (
  <section className="section" id="cobertura">
    <div className="container split coverage">
      {/* Mapa */}
      <div className="map">
        <div className="map-visual">
          <img
            src="/assets/mapa-peru.svg"
            alt="Mapa del Perú con cobertura de MUDANZAS JM"
          />

          <span
            className="map-pin pin-lima"
            title="Lima y Callao"
            aria-hidden="true"
          />

          <span
            className="map-pin pin-norte"
            title="Norte del Perú"
            aria-hidden="true"
          />

          <span
            className="map-pin pin-centro"
            title="Centro del Perú"
            aria-hidden="true"
          />

          <span
            className="map-pin pin-sur"
            title="Sur del Perú"
            aria-hidden="true"
          />
        </div>

        <b>📍 Cobertura nacional</b>

        <small className="map-credit">
          Mapa: Wikimedia Commons · JCRules · CC BY-SA 4.0
        </small>
      </div>

      {/* Contenido derecho */}
      <div className="coverage-content">
        <Title
          tag="Dónde llegamos"
          title="Lima, Callao y todo el Perú"
          left
        >
          Realizamos mudanzas locales y coordinamos traslados hacia las
          principales ciudades del país.
        </Title>

        <h3>Distritos de Lima y Callao</h3>

        <div className="chips">
          {d.map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>

        <h3>Principales ciudades</h3>

        <div className="chips orange">
          {c.map((x) => (
            <span key={x}>{x}</span>
          ))}
        </div>

        <p className="note">
          💬 Consulta por WhatsApp según origen, destino, volumen y fecha.
        </p>
      </div>
    </div>
  </section>
  );
}
export function Process() {
  let a = [
    [
      "whatsapp",
      "Escríbenos por WhatsApp",
      "Cuéntanos de dónde a dónde te mudas.",
    ],
    ["load", "Evaluamos tu mudanza", "Revisamos volumen, accesos y servicios."],
    ["check", "Recibe tu cotización", "Una propuesta clara y personalizada."],
    [
      "truck",
      "Realizamos el traslado",
      "Coordinamos y cuidamos tus pertenencias.",
    ],
  ];
  return (
    <section className="section pale" id="proceso">
      <div className="container">
        <Title tag="Así de fácil" title="Tu mudanza en 4 pasos">
          Un proceso simple y acompañado desde el primer mensaje.
        </Title>
        <div className="steps">
          {a.map(([i, t, p], n) => (
            <article key={t}>
              <span>
                <b>{n + 1}</b>
                <Icon name={i} />
              </span>
              <h3>{t}</h3>
              <p>{p}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function CTA() {
  return (
    <section className="cta">
      <div className="container">
        <div>
          <small>ESTAMOS PARA AYUDARTE</small>
          <h2>¿Necesitas mudarte pronto?</h2>
          <p>Escríbenos ahora y recibe una cotización rápida.</p>
        </div>
        <WA>Cotizar ahora por WhatsApp</WA>
      </div>
    </section>
  );
}
export function Why() {
  let a = [
    ["whatsapp", "Atención rápida"],
    ["office", "Hogares y empresas"],
    ["truck", "Mudanzas a provincias"],
    ["shield", "Cuidado en cada traslado"],
    ["box", "Embalaje seguro"],
    ["check", "Personal responsable"],
    ["clock", "Puntualidad"],
    ["load", "Cotización clara"],
  ];
  return (
    <section className="section">
      <div className="container">
        <Title tag="La diferencia JM" title="¿Por qué elegir MUDANZAS JM?">
          Tu tranquilidad guía cada decisión antes, durante y después.
        </Title>
        <div className="why">
          {a.map(([i, t]) => (
            <article key={t}>
              <Icon name={i} />
              <h3>{t}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
