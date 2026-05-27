import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("/projeto","routes/projeto.tsx"),
  route("/tecnologias", "routes/tecnologias.tsx")
] satisfies RouteConfig;