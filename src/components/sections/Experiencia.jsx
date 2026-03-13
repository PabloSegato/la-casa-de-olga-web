import { Section } from "../ui/Section";
import { SectionHeader } from "../ui/SectionHeader";
import styles from "./Experiencia.module.css";

const CARDS = [
  { icon: "🌬️", title: "El microclima único",     desc: "Merlo posee el tercer mejor microclima del mundo, con aire puro, temperatura estable y una energía natural que te recupera en días." },
  { icon: "🏔️", title: "Naturaleza a tu puerta",  desc: "A minutos del cerro, ríos de montaña, cascadas y senderos para trekking. La naturaleza serrana es el atractivo principal de la región." },
  { icon: "🌅", title: "Atardeceres únicos",       desc: "Las puestas de sol sobre las Sierras Comechingones son consideradas entre las más hermosas del país. Las vivís desde el jardín en primera fila." },
  { icon: "🍷", title: "Gastronomía regional",     desc: "A pocos minutos encontrás restaurantes, bodegas artesanales y productores locales con quesos, fiambres y vinos de la región." },
  { icon: "🎭", title: "Cultura y artesanías",     desc: "El centro de Merlo tiene una arteria cultural activa, con artesanos locales, músicos y fiestas populares durante todo el año." },
  { icon: "🧘", title: "Descanso real",             desc: "El silencio nocturno, el canto de los pájaros al amanecer y la ausencia de ruido urbano hacen de cada noche un descanso profundo y reparador." },
];

export function Experiencia() {
  return (
    <div id="experiencia" className={styles.section}>
      <Section>
        <div className={styles.inner}>
          <SectionHeader
            label="La experiencia Merlo"
            title="Más que un alquiler,<br />una vivencia completa"
          />
          <div className={styles.grid}>
            {CARDS.map((card) => (
              <div key={card.title} className={styles.card}>
                <span className={styles.icon}>{card.icon}</span>
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardDesc}>{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
}
