"use client";

import { useEffect, useMemo, useState } from "react";
import Logo from "@/components/atoms/Logo/Logo";
import Button from "@/components/atoms/Button/Button";
import CarteirinhaForm from "@/components/organisms/CarteirinhaForm/CarteirinhaForm";
import CarteirinhaCard from "@/components/organisms/CarteirinhaCard/CarteirinhaCard";
import PortalMode from "@/components/organisms/PortalMode/PortalMode";
import PwaPrompt from "@/components/organisms/PwaPrompt/PwaPrompt";
import {
  calcularValidade,
  gerarRA,
  primeiroNome,
  formatarNome,
  linhaCurso,
  apenasDigitos,
  formatarCPF,
} from "@/lib/carteirinha";
import { gerarCarteirinhaPdf } from "@/lib/pdf";
import styles from "./page.module.css";

const ESTADO_INICIAL = {
  nome: "",
  curso: "",
  turno: "M",
  cpf: "",
};

export default function Home() {
  const [values, setValues] = useState(ESTADO_INICIAL);
  const [downloading, setDownloading] = useState(false);
  const [portalAberto, setPortalAberto] = useState(false);

  const validade = useMemo(() => calcularValidade(), []);
  const [ra, setRa] = useState("");

  useEffect(() => {
    setRa(gerarRA());
  }, []);

  const carteira = useMemo(
    () => ({
      nome1: primeiroNome(values.nome),
      nomeCompleto: formatarNome(values.nome),
      curso: linhaCurso(values.curso, values.turno),
      ra,
      cpf: values.cpf,
      validade: validade.texto,
    }),
    [values, validade, ra]
  );

  const cardProps = {
    nome1: carteira.nome1 || "ESTUDANTE",
    nomeCompleto: carteira.nomeCompleto || "NOME DO ESTUDANTE",
    curso: carteira.curso || "CURSO - TURNO",
    ra: carteira.ra,
    cpf: carteira.cpf,
    validade: carteira.validade,
  };

  const canDownload =
    carteira.nomeCompleto.length > 0 &&
    apenasDigitos(values.cpf).length === 11;

  const handleChange = (field, value) => {
    let next = value;
    if (field === "cpf") next = formatarCPF(value);
    setValues((prev) => ({ ...prev, [field]: next }));
  };

  const handleReset = () => setValues(ESTADO_INICIAL);

  const handleDownload = async () => {
    if (!canDownload || downloading) return;
    setDownloading(true);
    try {
      const bytes = await gerarCarteirinhaPdf(carteira);
      const blob = new Blob([bytes], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `carteirinha-${carteira.nome1.toLowerCase() || "unime"}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error(err);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <>
      <main className={styles.main}>
        <div className={styles.ambient} aria-hidden="true" />
        <div className={styles.grain} aria-hidden="true" />

        <section className={styles.hero}>
          <span className={styles.eyebrow}>UNIME · Estudante</span>
          <div className={styles.titleRow}>
            <h1 className={styles.title}>
              Sua carteirinha,
              <span className={styles.titleAccent}> em segundos.</span>
            </h1>
            <div className={styles.heroLogo}>
              <Logo />
            </div>
          </div>
          <p className={styles.subtitle}>
            Informe seu nome e curso. A validade é calculada automaticamente para
            os próximos 4 anos e o PDF oficial sai com o seu nome — mantendo o
            layout original.
          </p>
        </section>

        <section className={styles.workspace}>
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <h2 className={styles.panelTitle}>Dados do estudante</h2>
              <p className={styles.panelHint}>
                Preencha os campos e veja a prévia ao lado.
              </p>
            </div>
            <CarteirinhaForm
              values={values}
              onChange={handleChange}
              validade={validade.texto}
              raGerado={ra}
              onDownload={handleDownload}
              onReset={handleReset}
              canDownload={canDownload}
              downloading={downloading}
            />
          </div>

          <div className={styles.preview}>
            <CarteirinhaCard {...cardProps} />
            <p className={styles.previewNote}>
              Válida até <strong>{validade.curta}</strong>
            </p>
            <div className={styles.portalCta}>
              <Button
                variant="ghost"
                onClick={() => setPortalAberto(true)}
                icon={<PortalIcon />}
              >
                Modo Portal
              </Button>
              <p className={styles.portalHint}>
                Exibe a carteirinha em tela cheia, sem precisar baixar.
                <br />
                Para sair, toque <strong>5×</strong> na tela.
              </p>
            </div>
          </div>
        </section>
      </main>

      {portalAberto && (
        <PortalMode carteira={cardProps} onClose={() => setPortalAberto(false)} />
      )}

      <PwaPrompt />
    </>
  );
}

function PortalIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3m13 5h3a2 2 0 0 0 2-2v-3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
