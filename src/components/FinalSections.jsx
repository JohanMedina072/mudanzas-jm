import { useState } from "react";
import { Title, WA, Logo, Icon } from "./UI";
import { wa, COMPANY } from "../config";
export function Gallery() {
  let a = [
    ["truck", "Camión de mudanza"],
    ["box", "Cajas embaladas"],
    ["load", "Carga de muebles"],
    ["office", "Oficina en traslado"],
    ["home", "Departamento en mudanza"],
    ["map", "Rutas en todo el Perú"],
  ];
  return (
    <section className="section pale">
      <div className="container">
        <Title tag="Nuestro trabajo" title="Cada mudanza, un nuevo comienzo">
          Galería preparada para reemplazar fácilmente por fotografías reales.
        </Title>
        <div className="gallery">
          {a.map(([i, t], n) => (
            <figure className={n === 0 || n === 5 ? "wide" : ""} key={t}>
              <div>
                <Icon name={i} />
                <span />
                <span />
              </div>
              <figcaption>
                <b>{t}</b>
                <small>Servicio MUDANZAS JM</small>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Testimonials() {
  let a = [
    "Muy buen servicio, llegaron puntuales y cuidaron mis muebles.",
    "Me ayudaron con el embalaje y todo llegó en buen estado.",
    "Cotización rápida por WhatsApp y atención amable.",
    "Los recomiendo para mudanzas a provincia.",
  ];
  return (
    <section className="section reviews" id="opiniones">
      <div className="container">
        <Title tag="Opiniones" title="La confianza de quienes se mudan">
          Testimonios editables para sustituir por reseñas verificadas.
        </Title>
        <div>
          {a.map((x, n) => (
            <article key={x}>
              <span>★★★★★</span>
              <blockquote>“{x}”</blockquote>
              <footer>
                <b>{"FCMA"[n]}</b>
                <p>
                  <strong>Cliente JM</strong>
                  <small>Reseña referencial editable</small>
                </p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
const qs = [
  [
    "¿Cuánto cuesta una mudanza?",
    "Depende del volumen, la distancia, los accesos y los servicios necesarios. Envíanos tus datos para una cotización personalizada.",
  ],
  [
    "¿Hacen mudanzas a provincias?",
    "Sí. Coordinamos traslados desde Lima hacia distintas ciudades del Perú y viceversa.",
  ],
  [
    "¿Incluyen embalaje?",
    "Puedes solicitar embalaje. Evaluamos los materiales y cuidados que necesita cada objeto.",
  ],
  [
    "¿Hacen mudanzas de oficinas?",
    "Sí. Trasladamos mobiliario, cajas y equipos coordinando el proceso.",
  ],
  [
    "¿Realizan izaje?",
    "Sí, previa evaluación del objeto, altura, accesos y condiciones del lugar.",
  ],
  [
    "¿Qué datos necesitan para cotizar?",
    "Origen, destino, fecha tentativa, lista o fotos, pisos, ascensor y servicios adicionales.",
  ],
  [
    "¿Atienden domingos o feriados?",
    "La disponibilidad puede variar. Consúltanos con la fecha que necesitas.",
  ],
  [
    "¿Con cuánto tiempo debo separar mi mudanza?",
    "Recomendamos anticipación. Si es urgente, revisaremos la disponibilidad más cercana.",
  ],
];
export function FAQ() {
  const [o, setO] = useState(0);
  return (
    <section className="section pale" id="preguntas">
      <div className="container faq">
        <div>
          <Title tag="Preguntas frecuentes" title="Resolvemos tus dudas" left>
            Si tu consulta es particular, conversemos por WhatsApp.
          </Title>
          <WA className="btn dark">Hacer otra pregunta</WA>
        </div>
        <div>
          {qs.map(([q, a], n) => (
            <article className={o === n ? "active" : ""} key={q}>
              <button onClick={() => setO(o === n ? -1 : n)}>
                <b>{q}</b>
                <span>{o === n ? "−" : "+"}</span>
              </button>
              <p>{a}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export function QuoteForm() {
  const [d, setD] = useState({
    name: "",
    phone: "",
    origin: "",
    destination: "",
    type: "",
    date: "",
    details: "",
  });
  let up = (e) => setD({ ...d, [e.target.name]: e.target.value });
  let submit = (e) => {
    e.preventDefault();
    let m = `Hola, soy ${d.name}. Quiero cotizar una mudanza con MUDANZAS JM.\nOrigen: ${d.origin}\nDestino: ${d.destination}\nTipo de mudanza: ${d.type}\nFecha tentativa: ${d.date || "Por coordinar"}\nTeléfono: ${d.phone}\nDetalles: ${d.details || "Sin detalles adicionales"}`;
    window.open(wa(m), "_blank", "noopener,noreferrer");
  };
  return (
    <section className="section quote" id="contacto">
      <div className="container split">
        <div>
          <Title
            tag="Cotización gratis"
            title="Cuéntanos sobre tu próxima mudanza"
            left
            light
          >
            Completa tus datos y te llevaremos a WhatsApp con el mensaje listo.
            Sin compromiso.
          </Title>
          <div className="phone">
            💬{" "}
            <p>
              <small>WhatsApp</small>
              <b>{COMPANY.display}</b>
            </p>
          </div>
          <p className="safe">🔒 No almacenamos información en esta web.</p>
        </div>
        <form onSubmit={submit}>
          <h3>Solicita tu cotización</h3>
          <p>Los campos marcados son necesarios.</p>
          <div className="formgrid">
            <label>
              Nombre *
              <input
                required
                name="name"
                value={d.name}
                onChange={up}
                placeholder="¿Cómo te llamas?"
              />
            </label>
            <label>
              Teléfono *
              <input
                required
                name="phone"
                value={d.phone}
                onChange={up}
                placeholder="Tu número"
              />
            </label>
            <label>
              Origen *
              <input
                required
                name="origin"
                value={d.origin}
                onChange={up}
                placeholder="Distrito o ciudad"
              />
            </label>
            <label>
              Destino *
              <input
                required
                name="destination"
                value={d.destination}
                onChange={up}
                placeholder="Distrito o ciudad"
              />
            </label>
            <label>
              Tipo de mudanza *
              <select required name="type" value={d.type} onChange={up}>
                <option value="">Selecciona</option>
                <option>Casa o departamento</option>
                <option>Oficina</option>
                <option>A provincia</option>
                <option>Embalaje</option>
                <option>Izaje</option>
              </select>
            </label>
            <label>
              Fecha tentativa
              <input type="date" name="date" value={d.date} onChange={up} />
            </label>
            <label className="full">
              Detalles
              <textarea
                name="details"
                value={d.details}
                onChange={up}
                rows="3"
                placeholder="Objetos, pisos, ascensor..."
              />
            </label>
          </div>
          <button className="btn primary" type="submit">
            <Icon name="whatsapp" />
            Enviar datos por WhatsApp →
          </button>
          <small className="legal">
            Se abrirá WhatsApp con los datos ingresados.
          </small>
        </form>
      </div>
    </section>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="container footergrid">
        <div>
          <Logo light />
          <p>
            Mudanzas seguras para hogares y empresas en Lima, Callao y todo el
            Perú.
          </p>
          <a href={`tel:+${COMPANY.phone}`}>☎ {COMPANY.display}</a>
        </div>
        <div>
          <h3>Servicios</h3>
          <a href="#servicios">Casas y departamentos</a>
          <a href="#servicios">Oficinas</a>
          <a href="#servicios">Provincias</a>
          <a href="#servicios">Embalaje e izaje</a>
        </div>
        <div>
          <h3>Enlaces</h3>
          <a href="#nosotros">Nosotros</a>
          <a href="#cobertura">Cobertura</a>
          <a href="#proceso">Proceso</a>
          <a href="#preguntas">Preguntas</a>
        </div>
        <div>
          <h3>Información</h3>
          <span>Lima, Callao y todo el Perú</span>
          <a href="#">Redes sociales [editar]</a>
          <a href="#">Libro de Reclamaciones [editar]</a>
          <a href="#">Privacidad y términos [editar]</a>
        </div>
      </div>
      <div className="container copy">
        © {new Date().getFullYear()} MUDANZAS JM{" "}
        <span>Movemos lo que importa.</span>
      </div>
    </footer>
  );
}
export function FloatWA() {
  return (
    <a
      className="floatwa"
      href={wa()}
      target="_blank"
      rel="noreferrer"
      aria-label="Cotizar por WhatsApp"
    >
      <Icon name="whatsapp" />
      <span>Cotiza aquí</span>
    </a>
  );
}
