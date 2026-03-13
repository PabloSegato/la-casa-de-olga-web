import { useState } from "react";
import { WHATSAPP_NUMBER } from "../constants/data";

const INITIAL = { nombre: "", email: "", telefono: "", checkin: "", checkout: "", personas: "2", mensaje: "" };

export function useContactForm() {
  const [form, setForm] = useState(INITIAL);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = [
      "Hola! Me interesa hacer una reserva:",
      "",
      `👤 Nombre: ${form.nombre}`,
      `📧 Email: ${form.email}`,
      `📱 Teléfono: ${form.telefono}`,
      `📅 Check-in: ${form.checkin}`,
      `📅 Check-out: ${form.checkout}`,
      `👥 Personas: ${form.personas}`,
      `💬 Mensaje: ${form.mensaje}`,
    ].join("\n");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
    setSent(true);
  };

  const reset = () => { setForm(INITIAL); setSent(false); };

  return { form, sent, handleChange, handleSubmit, reset };
}
