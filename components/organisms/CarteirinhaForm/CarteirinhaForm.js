import Field from "@/components/molecules/Field/Field";
import Input from "@/components/atoms/Input/Input";
import Select from "@/components/atoms/Select/Select";
import Button from "@/components/atoms/Button/Button";
import { TURNOS } from "@/lib/carteirinha";
import styles from "./CarteirinhaForm.module.css";

export default function CarteirinhaForm({
  values,
  onChange,
  validade,
  raGerado,
  onDownload,
  onReset,
  canDownload,
  downloading,
}) {
  const set = (field) => (e) => onChange(field, e.target.value);

  return (
    <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
      <Field id="nome" label="Nome completo" hint="Aparece em destaque e por extenso na carteirinha.">
        <Input
          id="nome"
          value={values.nome}
          onChange={set("nome")}
          placeholder="Ex.: Lucas Andrade Oliveira"
          maxLength={48}
        />
      </Field>

      <Field id="curso" label="Curso">
        <Input
          id="curso"
          value={values.curso}
          onChange={set("curso")}
          placeholder="Ex.: Engenharia de Software"
          maxLength={40}
        />
      </Field>

      <div className={styles.row}>
        <Field id="turno" label="Turno">
          <Select
            id="turno"
            value={values.turno}
            onChange={set("turno")}
            options={TURNOS}
          />
        </Field>

        <Field id="validade" label="Validade">
          <div className={styles.locked}>
            <span>{validade}</span>
            <span className={styles.badge}>+4 anos · automático</span>
          </div>
        </Field>
      </div>

      <div className={styles.divider} />

      <div className={styles.row}>
        <Field id="ra" label="RA">
          <div className={styles.locked}>
            <span>{raGerado}</span>
            <span className={styles.badge}>gerado automaticamente</span>
          </div>
        </Field>

        <Field id="cpf" label="CPF">
          <Input
            id="cpf"
            value={values.cpf}
            onChange={set("cpf")}
            placeholder="123.456.789-09"
            inputMode="numeric"
            maxLength={14}
          />
        </Field>
      </div>

      <div className={styles.footer}>
        {!canDownload && (
          <p className={styles.required}>
            Preencha <strong>nome</strong> e <strong>CPF</strong> para baixar.
          </p>
        )}
        <div className={styles.actions}>
          <Button
            variant="primary"
            fullWidth
            onClick={onDownload}
            disabled={!canDownload || downloading}
            icon={<DownloadIcon />}
          >
            {downloading ? "Gerando PDF…" : "Baixar carteirinha"}
          </Button>
          <Button variant="ghost" onClick={onReset}>
            Limpar
          </Button>
        </div>
      </div>
    </form>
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
