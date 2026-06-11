"use client";

import { useEffect, useState } from "react";
import Button from "@/components/atoms/Button/Button";
import styles from "./PwaPrompt.module.css";

const KEY = "unime-pwa-dispensado";

export default function PwaPrompt() {
  const [visivel, setVisivel] = useState(false);
  const [deferred, setDeferred] = useState(null);
  const [ios, setIos] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;
    if (standalone) return;

    const ua = navigator.userAgent || "";
    const mobile =
      /Android|iPhone|iPad|iPod/i.test(ua) ||
      window.matchMedia("(max-width: 768px)").matches;
    if (!mobile) return;

    if (localStorage.getItem(KEY)) return;

    setIos(/iPhone|iPad|iPod/i.test(ua) && !window.MSStream);

    const onPrompt = (e) => {
      e.preventDefault();
      setDeferred(e);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);

    const t = setTimeout(() => setVisivel(true), 1400);

    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      clearTimeout(t);
    };
  }, []);

  const fechar = () => {
    try {
      localStorage.setItem(KEY, "1");
    } catch (e) {
      /* ignore */
    }
    setVisivel(false);
  };

  const instalar = async () => {
    if (!deferred) return;
    deferred.prompt();
    await deferred.userChoice;
    setDeferred(null);
    fechar();
  };

  if (!visivel) return null;

  return (
    <div className={styles.backdrop} onClick={fechar} role="presentation">
      <div
        className={styles.sheet}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Instalar aplicativo"
      >
        <span className={styles.grip} aria-hidden="true" />

        <div className={styles.head}>
          <img src="/icon-192.png" alt="" className={styles.appIcon} />
          <div>
            <h2 className={styles.title}>Tenha na tela inicial</h2>
            <p className={styles.subtitle}>Carteirinha UNIME</p>
          </div>
        </div>

        <p className={styles.text}>
          Este site é um <strong>PWA</strong> (aplicativo web): você pode
          instalá-lo na tela inicial do celular e abrir como um app — em{" "}
          <strong>tela cheia</strong>, carregando rápido e sempre à mão, sem
          baixar nada da loja.
        </p>

        {ios ? (
          <ol className={styles.steps}>
            <li>
              Toque em <ShareIcon /> <strong>Compartilhar</strong> na barra do
              Safari.
            </li>
            <li>
              Escolha <strong>“Adicionar à Tela de Início”</strong>.
            </li>
          </ol>
        ) : deferred ? (
          <p className={styles.textMuted}>
            Toque em <strong>Instalar</strong> e confirme. Pronto, o ícone
            aparece na sua tela inicial.
          </p>
        ) : (
          <p className={styles.textMuted}>
            Abra o menu <strong>⋮</strong> do navegador e toque em{" "}
            <strong>“Instalar app”</strong> ou{" "}
            <strong>“Adicionar à tela inicial”</strong>.
          </p>
        )}

        <div className={styles.actions}>
          {deferred && (
            <Button variant="primary" fullWidth onClick={instalar} icon={<DownloadIcon />}>
              Instalar app
            </Button>
          )}
          <Button variant="ghost" fullWidth onClick={fechar}>
            Agora não
          </Button>
        </div>
      </div>
    </div>
  );
}

function ShareIcon() {
  return (
    <svg className={styles.inlineIcon} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3v12M12 3L8 7m4-4l4 4M6 12v7a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
