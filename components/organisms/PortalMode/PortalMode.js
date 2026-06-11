"use client";

import { useEffect, useRef, useState } from "react";
import CarteirinhaCard from "@/components/organisms/CarteirinhaCard/CarteirinhaCard";
import styles from "./PortalMode.module.css";

const TOQUES = 5;
const JANELA = 1600;
const TAMANHO = "min(92vw, 58vh)";
const ESCALA_MIN = 1;
const ESCALA_MAX = 4;

const clamp = (v) => Math.min(ESCALA_MAX, Math.max(ESCALA_MIN, v));
const dist = (t) =>
  Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
const meio = (t) => ({
  x: (t[0].clientX + t[1].clientX) / 2,
  y: (t[0].clientY + t[1].clientY) / 2,
});

export default function PortalMode({ carteira, onClose }) {
  const [tf, setTf] = useState({ s: 1, x: 0, y: 0 });
  const wrap = useRef(null);
  const gesto = useRef(null);
  const taps = useRef(0);
  const timer = useRef(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    let wakeLock = null;

    if (navigator.wakeLock) {
      navigator.wakeLock
        .request("screen")
        .then((wl) => {
          wakeLock = wl;
        })
        .catch(() => {});
    }
    document.documentElement.requestFullscreen?.().catch(() => {});

    return () => {
      document.body.style.overflow = "";
      clearTimeout(timer.current);
      wakeLock?.release?.().catch(() => {});
      if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    };
  }, []);

  const registrarToque = () => {
    clearTimeout(timer.current);
    taps.current += 1;
    if (taps.current >= TOQUES) {
      taps.current = 0;
      onClose();
      return;
    }
    timer.current = setTimeout(() => {
      taps.current = 0;
    }, JANELA);
  };

  const onTouchStart = (e) => {
    if (e.touches.length === 2) {
      gesto.current = {
        tipo: "pinca",
        d0: dist(e.touches),
        rect: wrap.current.getBoundingClientRect(),
        s0: tf.s,
        x0: tf.x,
        y0: tf.y,
      };
    } else if (e.touches.length === 1 && tf.s > 1) {
      gesto.current = {
        tipo: "mover",
        px: e.touches[0].clientX,
        py: e.touches[0].clientY,
        x0: tf.x,
        y0: tf.y,
      };
    } else {
      gesto.current = null;
    }
  };

  const onTouchMove = (e) => {
    const g = gesto.current;
    if (!g) return;

    if (g.tipo === "pinca" && e.touches.length === 2) {
      const s = clamp(g.s0 * (dist(e.touches) / g.d0));
      const f = meio(e.touches);
      const layoutLeft = g.rect.left - g.x0;
      const layoutTop = g.rect.top - g.y0;
      const lx = (f.x - g.rect.left) / g.s0;
      const ly = (f.y - g.rect.top) / g.s0;
      setTf({ s, x: f.x - layoutLeft - s * lx, y: f.y - layoutTop - s * ly });
    } else if (g.tipo === "mover" && e.touches.length === 1) {
      setTf((t) => ({
        ...t,
        x: g.x0 + (e.touches[0].clientX - g.px),
        y: g.y0 + (e.touches[0].clientY - g.py),
      }));
    }
  };

  const onTouchEnd = (e) => {
    if (e.touches.length === 0) {
      gesto.current = null;
      setTf((t) => (t.s <= 1.01 ? { s: 1, x: 0, y: 0 } : t));
    } else if (e.touches.length === 1) {
      gesto.current = {
        tipo: "mover",
        px: e.touches[0].clientX,
        py: e.touches[0].clientY,
        x0: tf.x,
        y0: tf.y,
      };
    }
  };

  return (
    <div
      className={styles.overlay}
      onClick={registrarToque}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      role="presentation"
    >
      <div
        ref={wrap}
        className={styles.cardWrap}
        style={{
          width: TAMANHO,
          transform: `translate(${tf.x}px, ${tf.y}px) scale(${tf.s})`,
        }}
      >
        <CarteirinhaCard {...carteira} maxWidth={TAMANHO} />
      </div>
    </div>
  );
}
