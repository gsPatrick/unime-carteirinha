const MESES = [
  "JAN",
  "FEV",
  "MAR",
  "ABR",
  "MAI",
  "JUN",
  "JUL",
  "AGO",
  "SET",
  "OUT",
  "NOV",
  "DEZ",
];

export const TURNOS = [
  { value: "M", label: "Matutino (M)" },
  { value: "T", label: "Vespertino (T)" },
  { value: "N", label: "Noturno (N)" },
];

export const RA_MAX = 11;
const ANOS_VALIDADE = 4;

export function calcularValidade(base = new Date()) {
  const expira = new Date(base);
  expira.setFullYear(expira.getFullYear() + ANOS_VALIDADE);

  const ano = expira.getFullYear();
  const primeiroSemestre = expira.getMonth() <= 5;
  const semestre = primeiroSemestre ? "JAN a JUN" : "JUL a DEZ";

  const dia = String(expira.getDate()).padStart(2, "0");
  const mes = String(expira.getMonth() + 1).padStart(2, "0");

  return {
    texto: `${semestre} de ${ano}`,
    curta: `${dia}/${mes}/${ano}`,
    ano,
  };
}

export function gerarRA() {
  let ra = "108";
  for (let i = 0; i < 8; i += 1) {
    ra += Math.floor(Math.random() * 10);
  }
  return ra;
}

export function primeiroNome(nomeCompleto) {
  const limpo = (nomeCompleto || "").trim();
  if (!limpo) return "";
  return limpo.split(/\s+/)[0].toUpperCase();
}

export function formatarNome(nomeCompleto) {
  return (nomeCompleto || "").trim().toUpperCase();
}

export function linhaCurso(curso, turno) {
  const c = (curso || "").trim();
  if (!c) return "";
  return turno ? `${c} - ${turno}` : c;
}

export function apenasDigitos(valor, max) {
  const d = (valor || "").replace(/\D/g, "");
  return max ? d.slice(0, max) : d;
}

export function formatarCPF(valor) {
  const d = apenasDigitos(valor, 11);
  const p = [];
  if (d.length > 0) p.push(d.slice(0, 3));
  if (d.length > 3) p.push(d.slice(3, 6));
  if (d.length > 6) p.push(d.slice(6, 9));
  let out = p.join(".");
  if (d.length > 9) out += "-" + d.slice(9, 11);
  return out;
}
