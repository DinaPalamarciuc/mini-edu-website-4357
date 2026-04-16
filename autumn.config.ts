import { feature, plan, item } from "atmn";

export const games = feature({
  id: "games",
  name: "Games",
  type: "boolean",
});

export const free = plan({
  id: "free",
  name: "Gratuit",
  autoEnable: true,
  items: [
    item({ featureId: games.id }),
  ],
});

export const mini = plan({
  id: "mini",
  name: "Mini",
  price: { amount: 3900, interval: "month" }, // 39 lei in bani
  items: [
    item({ featureId: games.id }),
  ],
});

export const full = plan({
  id: "full",
  name: "Complet",
  price: { amount: 8900, interval: "month" }, // 89 lei
  items: [
    item({ featureId: games.id }),
  ],
});

export const annual = plan({
  id: "annual",
  name: "Anual",
  price: { amount: 79000, interval: "year" }, // 790 lei
  items: [
    item({ featureId: games.id }),
  ],
});

export default {
  features: [games],
  plans: [free, mini, full, annual],
};
