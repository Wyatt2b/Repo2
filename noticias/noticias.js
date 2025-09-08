const noticias = [
  "Nueva actualización en el mundo de la tecnología.",
  "El clima extremo afecta varias ciudades.",
  "Avances en inteligencia artificial para educación."
];

const lista = document.getElementById("lista-noticias");
noticias.forEach(noticia => {
  const li = document.createElement("li");
  li.textContent = noticia;
  lista.appendChild(li);
});
