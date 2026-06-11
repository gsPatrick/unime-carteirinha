import { CARD, RIGHT_EDGE, LINES, relX, relY, relSize } from "@/lib/layout";
import styles from "./CarteirinhaCard.module.css";

const RIGHT_INSET = 100 - relX(RIGHT_EDGE);

function Line({ line, children, bold = false }) {
  return (
    <span
      className={`${styles.line} ${bold ? styles.bold : ""}`}
      style={{
        top: `${relY(line.y)}cqh`,
        right: `${RIGHT_INSET}cqw`,
        fontSize: `${relSize(line.size)}cqh`,
      }}
    >
      {children}
    </span>
  );
}

export default function CarteirinhaCard({
  nome1,
  nomeCompleto,
  curso,
  ra,
  cpf,
  validade,
  maxWidth = "360px",
}) {
  return (
    <div
      className={styles.card}
      style={{ aspectRatio: `${CARD.w} / ${CARD.h}`, maxWidth }}
    >
      <Line line={LINES.nome1}>{nome1}</Line>
      <Line line={LINES.nomeCompleto}>{nomeCompleto}</Line>
      <Line line={LINES.ra}>
        <strong>RA</strong> {ra}
      </Line>
      <Line line={LINES.curso}>{curso}</Line>
      <Line line={LINES.cpf}>
        <strong>CPF</strong> {cpf}
      </Line>
      <Line line={LINES.validade}>
        <strong>VALIDADE</strong> {validade}
      </Line>
    </div>
  );
}
