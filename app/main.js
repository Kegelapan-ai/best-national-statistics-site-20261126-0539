// NusaData entry point: hash routing, one page per section.
import { render, state } from "./views.js";

const ROUTES = ["overview", "population", "economy", "employment", "education", "health", "regions", "data"];

function route() {
  const hash = location.hash.replace(/^#\/?/, "").split("/")[0];
  return ROUTES.includes(hash) ? hash : "overview";
}

let current = "";
function go() {
  const r = route();
  if (r !== current) { state.query = ""; current = r; }
  render(r);
}

window.addEventListener("hashchange", go);
go();
