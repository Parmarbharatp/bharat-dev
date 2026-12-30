// The same rules as the shop's backup negotiator, used when the AI model is not available.
export const MAX_OFFERS = 6;
export const PRODUCT = { name: "Cotton kurta", price: 1499, lowest: 1099 };

export type Reply = { kind: "counter" | "deal" | "final"; price: number };

export function counterFor(offerNumber: number) {
  const step = Math.round((PRODUCT.price - PRODUCT.lowest) / (MAX_OFFERS + 1));
  return Math.max(PRODUCT.lowest, PRODUCT.price - step * offerNumber);
}

export function reply(offer: number, offerNumber: number): Reply {
  const counter = counterFor(offerNumber);
  const lateEnough = offerNumber >= MAX_OFFERS - 1;
  if (offer >= PRODUCT.lowest && (offer >= counter || lateEnough)) return { kind: "deal", price: offer };
  if (offerNumber >= MAX_OFFERS) return { kind: "final", price: counter };
  return { kind: "counter", price: counter };
}
