import { wa } from "../config";

export const Icon = ({ name }) =>
  name === "whatsapp" ? (
    <span className="ico ico-whatsapp" aria-hidden="true">
      <svg viewBox="0 0 32 32" focusable="false">
        <path
          fill="currentColor"
          d="M16.05 3A12.8 12.8 0 0 0 5.1 22.42L3 29l6.82-2A12.82 12.82 0 1 0 16.05 3Zm0 23.35a10.53 10.53 0 0 1-5.37-1.47l-.38-.22-4.05 1.19 1.22-3.94-.25-.4a10.56 10.56 0 1 1 8.83 4.84Zm5.79-7.9c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.31-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.31-.16-1.33-.49-2.54-1.57a9.48 9.48 0 0 1-1.76-2.19c-.18-.32-.02-.49.14-.65.14-.14.31-.37.47-.56.16-.18.21-.31.32-.52.1-.21.05-.39-.03-.55-.08-.16-.71-1.71-.98-2.35-.25-.61-.51-.53-.71-.54h-.6c-.21 0-.55.08-.84.39-.29.32-1.1 1.08-1.1 2.63s1.13 3.05 1.29 3.26c.16.21 2.22 3.39 5.38 4.75.75.32 1.34.52 1.8.67.76.24 1.44.21 1.98.13.61-.09 1.88-.77 2.14-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z"
        />
      </svg>
    </span>
  ) : (
    <span className={`ico ico-${name}`} aria-hidden="true" />
  );

export function Logo({ light = false }) {
  return (
    <a
      className={`logo ${light ? "light" : ""}`}
      href="#inicio"
      aria-label="MUDANZAS JM, volver al inicio"
    >
      <img
        src="/assets/logo-mudanzas-jm.png"
        alt="Logo MUDANZAS JM"
      />

      <span>
        <b>MUDANZAS JM</b>
        <small>Movemos lo que importa</small>
      </span>
    </a>
  );
}

export function Title({
  tag,
  title,
  children,
  left = false,
  light = false,
}) {
  return (
    <div className={`title ${left ? "left" : ""} ${light ? "light" : ""}`}>
      <span>{tag}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

export function WA({
  children,
  message,
  className = "btn primary",
}) {
  return (
    <a
      href={wa(message)}
      target="_blank"
      rel="noreferrer"
      className={className}
    >
      <Icon name="whatsapp" />

      {children}

      <b aria-hidden="true">→</b>
    </a>
  );
}