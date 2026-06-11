export const PAGE = { w: 595, h: 842 };

export const CARD = { x0: 160, y0: 200, w: 271.0254, h: 426.5039 };

export const RIGHT_EDGE = 405.5;

export const LINES = {
  nome1: { y: 547.49, size: 13.59 },
  nomeCompleto: { y: 566.18, size: 9.35 },
  ra: { y: 577.65, size: 9.35, label: "RA " },
  curso: { y: 588.7, size: 9.35 },
  cpf: { y: 601.02, size: 6.8, label: "CPF " },
  validade: { y: 609.51, size: 6.8, label: "VALIDADE " },
};

export function relX(x) {
  return ((x - CARD.x0) / CARD.w) * 100;
}

export function relY(y) {
  return ((y - CARD.y0) / CARD.h) * 100;
}

export function relSize(size) {
  return (size / CARD.h) * 100;
}
