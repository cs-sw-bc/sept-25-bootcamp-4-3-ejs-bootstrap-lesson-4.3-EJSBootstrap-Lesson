import recipes from "../data/recipes.js";

export function list(req, res) {
  res.render("recipes/index", { title: "Recipe List", recipes });
}
