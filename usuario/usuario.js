const perfil = document.getElementById("perfil");
const usuario = {
  nombre: "Wyatt Rodríguez",
  ciudad: "Tamaulipas",
  hobby: "Jugar novelas visuales 🎮"
};

perfil.innerHTML = `
  <p><strong>Nombre:</strong> ${usuario.nombre}</p>
  <p><strong>Ciudad:</strong> ${usuario.ciudad}</p>
  <p><strong>Hobby:</strong> ${usuario.hobby}</p>
`;
