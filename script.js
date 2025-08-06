
// routes
const routes = {
  "/": "./views/home.html",
  "/csv": "./views/csv.html"
};

async function navigate(pathname) {
  const route = routes[pathname];
  
  if (!route) {
    // Si la ruta no existe, redirigir a home
    navigate("/");
    return;
  }
  
  try {
    const html = await fetch(route).then((res) => res.text());
    document.getElementById("content").innerHTML = html;
    history.pushState({}, "", pathname);
  } catch (error) {
    console.error("Error cargando la página:", error);
    // En caso de error, redirigir a home
    navigate("/");
  }
}

document.body.addEventListener("click", (e) => {
  if (e.target.matches("[data-link]")) {
    e.preventDefault();
    const path = e.target.getAttribute("href");
    navigate(path);
  }
});

window.addEventListener("DOMContentLoaded", () => {
  navigate(location.pathname);
});

window.addEventListener("popstate", () => {
  console.log("se hizo clic");
  console.log(location);
  navigate(location.pathname);
});