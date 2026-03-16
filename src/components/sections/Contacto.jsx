import { Section } from "../ui/Section";
import { SectionHeader } from "../ui/SectionHeader";
import { useContactForm } from "../../hooks/useContactForm";
import { CONTACT_INFO } from "../../constants/data";
import styles from "./Contacto.module.css";

export function Contacto() {
  const { form, sent, handleChange, handleSubmit, reset } = useContactForm();

  return (
    <div id="contacto" className={styles.section}>
      <Section>
        <div className={styles.inner}>
          <div>
            <SectionHeader
              label="Contacto & reservas"
              title="Hablemos y<br />armamos tu estadía"
              light
            />
            <p className={styles.intro}>
              Cada reserva es un proceso personalizado. Nos contactás, nos
              contás qué necesitás y te asesoramos para que tu visita a Merlo
              sea perfecta.
            </p>

            {CONTACT_INFO.map((item) => (
              <div key={item.label} className={styles.contactItem}>
                <span className={styles.contactIcon}>{item.icon}</span>
                <div>
                  <span className={styles.contactLabel}>{item.label}</span>
                  <span className={styles.contactVal}>{item.val}</span>
                </div>
              </div>
            ))}

            <div className={styles.trustBadge}>
              🔒 <strong>Reserva segura:</strong> Trabajamos con confirmación
              personal. Sin intermediarios, sin plataformas. Directo con la
              dueña.
            </div>
          </div>

          <div>
            {sent ? (
              <div className={styles.success}>
                <span className={styles.successIcon}>✉️</span>
                <h3 className={styles.successTitle}>
                  ¡Gracias por tu consulta!
                </h3>
                <p className={styles.successText}>
                  Te redirigimos a WhatsApp para continuar la conversación. Olga
                  te responde en menos de 24 horas.
                </p>
                <button className={styles.resetBtn} onClick={reset}>
                  Nueva consulta
                </button>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <h3 className={styles.formTitle}>Consultar disponibilidad</h3>

                <div className={styles.row}>
                  <div>
                    <label className={styles.label}>Nombre *</label>
                    <input
                      className={styles.input}
                      name="nombre"
                      value={form.nombre}
                      onChange={handleChange}
                      placeholder="Tu nombre completo"
                      required
                    />
                  </div>
                  <div>
                    <label className={styles.label}>Teléfono *</label>
                    <input
                      className={styles.input}
                      name="telefono"
                      value={form.telefono}
                      onChange={handleChange}
                      placeholder="+54 9 ..."
                      required
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Email</label>
                  <input
                    className={styles.input}
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="tu@email.com"
                  />
                </div>

                <div className={styles.row3}>
                  <div>
                    <label className={styles.label}>Check-in</label>
                    <input
                      className={styles.input}
                      name="checkin"
                      type="date"
                      value={form.checkin}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <label className={styles.label}>Check-out</label>
                    <input
                      className={styles.input}
                      name="checkout"
                      type="date"
                      value={form.checkout}
                      onChange={handleChange}
                    />
                  </div>
                  <div>
                    <label className={styles.label}>Personas</label>
                    <select
                      className={styles.select}
                      name="personas"
                      value={form.personas}
                      onChange={handleChange}
                    >
                      {["1", "2", "3", "4", "5", "6"].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === "1" ? "persona" : "personas"}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Mensaje</label>
                  <textarea
                    className={styles.textarea}
                    name="mensaje"
                    value={form.mensaje}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Contanos qué necesitás, si traés mascotas, si festejás algo especial..."
                  />
                </div>

                <button type="submit" className={styles.submit}>
                  Enviar consulta por WhatsApp →
                </button>
                <p className={styles.submitNote}>
                  Al enviar serás redirigido a WhatsApp con tu consulta lista
                </p>
              </form>
            )}
          </div>
        </div>
      </Section>
    </div>
  );
}
