export const COMPANY = {
  name: "MUDANZAS JM",
  phone: "51934910219",
  display: "934 910 219",
};
export const wa = (text = "Hola, quiero cotizar una mudanza con MUDANZAS JM") =>
  `https://wa.me/${COMPANY.phone}?text=${encodeURIComponent(text)}`;
