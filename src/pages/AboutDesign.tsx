import type { ReactNode } from "react";
import { motion, MotionConfig, type MotionStyle } from "framer-motion";

const img = (n: string) => `/about/${n}.jpg`;

const skills = [
  ["Skin", "M12 3c4 5 6 8 6 11a6 6 0 1 1-12 0c0-3 2-6 6-11z"],
  ["Hair", "M5 21C5 10 9 4 19 3M9 21c0-8 3-12 10-13M13 21c0-5 2-8 6-9"],
  ["Injectables", "M4 20l4-4M7 13l4 4M9 15l8-8-4-4-8 8M15 5l4 4M17 7l3-3"],
  ["Laser", "M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4"],
];
const strip = ["7+ Years", "Personalized Care", "Warm Hospitality", "Transparent Pricing"];
const featured = ["gallery-desk", "gallery-signboard", "gallery-rooms", "gallery-lounge"];

const css = `
.ab{background:#2A1217;color:#FDF4F2;font-family:Manrope,sans-serif;overflow-x:clip;padding-top:40px}
.ab *{box-sizing:border-box}
.ab h2{font:400 clamp(32px,3.6vw,56px)/1.2 Marcellus,serif;margin:0;color:#FDF4F2}
.ab p{line-height:1.9;color:#FDF4F2b3}
.ab img{display:block;width:100%;height:100%;object-fit:cover}
.wrap{max-width:1180px;margin:0 auto;padding:70px 24px}
.two{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:center}
.label{display:flex;align-items:center;gap:14px;font-size:12px;letter-spacing:.24em;text-transform:uppercase;color:#F7C1C1;margin-bottom:22px}
.label::before{content:"";width:36px;height:1px;background:#F7C1C1}
.rule{height:1px;background:#FDF4F233;margin:30px 0}
.collage{position:relative;height:540px}
.collage>div{position:absolute;overflow:hidden;box-shadow:0 24px 50px #0008}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:36px}
.grid svg{width:44px;height:44px;fill:none;stroke:#F7C1C1;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round}
.grid h3{font:400 24px Marcellus,serif;margin:14px 0 0;color:#FDF4F2}
.strip{display:flex;flex-wrap:wrap;justify-content:space-between;gap:24px;font:400 clamp(20px,2vw,28px) Marcellus,serif;color:#FDF4F2cc}
.featured{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:0 8px}
.featured>div{aspect-ratio:3/4;overflow:hidden}
.featured img{transition:transform .8s}
.featured img:hover{transform:scale(1.1)}
.cta{text-align:center}
.cta a{display:flex;align-items:center;justify-content:center;gap:28px;font:400 clamp(36px,5vw,68px) Marcellus,serif;color:#FDF4F2;text-decoration:none}
.cta a::before,.cta a::after{content:"";width:8vw;height:1px;background:#F7C1C1}
.foot{text-align:center;border-top:1px solid #FDF4F222;padding:56px 24px;font-size:14px}
.foot a{color:#FDF4F2;text-decoration:none;margin:0 14px;line-height:2.4;display:inline-block}
@media(max-width:850px){
.two{grid-template-columns:1fr;gap:40px}
.collage{height:400px}
.featured{grid-template-columns:1fr 1fr}
.strip{justify-content:center;text-align:center}
}`;

type BoxProps = { children: ReactNode; x?: number; delay?: number; style?: MotionStyle; className?: string };
const In = ({ children, x = 0, delay = 0, style, className }: BoxProps) => (
  <motion.div
    className={className}
    style={style}
    initial={{ opacity: 0, x, y: x ? 0 : 50 }}
    whileInView={{ opacity: 1, x: 0, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.9, delay }}
  >
    {children}
  </motion.div>
);

const Photo = ({ n, x, delay, box }: { n: string; x: number; delay: number; box: MotionStyle }) => (
  <In x={x} delay={delay} style={box}>
    <img src={img(n)} alt="AISkin clinic" />
  </In>
);

export default function AboutDesign() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="ab">
        <style>{css}</style>

        <section className="wrap two">
          <div className="collage">
            <Photo n="doctor" x={60} delay={0} box={{ right: 0, top: 0, width: "58%", height: "68%" }} />
            <Photo n="story-waiting-area" x={-60} delay={0.3} box={{ left: 0, bottom: 0, width: "62%", height: "52%", zIndex: 1 }} />
          </div>
          <In>
            <div className="label">About AISkin</div>
            <h2>Where Expertise<br />Meets Compassion.</h2>
            <div className="rule" />
            <p>AISkin focuses on personalized, result-oriented aesthetic care, combining refined clinical experiences with warmth, transparency, and accessible pricing.</p>
            <p>Result-oriented treatments with premium care at affordable prices, warm hospitality, and a safe, trustworthy experience for every patient.</p>
          </In>
        </section>

        <section className="wrap two">
          <div>
            <div className="label">Our Expertise</div>
            <h2>Beauty is personal.<br />Care should be too.</h2>
            <div className="rule" />
            <div className="grid">
              {skills.map(([name, d], i) => (
                <In key={name} delay={i * 0.15}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
                  <h3>{name}</h3>
                </In>
              ))}
            </div>
          </div>
          <div className="collage">
            <Photo n="hero-reception" x={60} delay={0} box={{ left: "8%", top: 0, width: "68%", height: "46%" }} />
            <Photo n="story-consultation" x={60} delay={0.2} box={{ right: 0, top: "34%", width: "58%", height: "40%", zIndex: 1 }} />
            <Photo n="cta-exterior" x={-60} delay={0.4} box={{ left: 0, bottom: 0, width: "62%", height: "42%", zIndex: 2 }} />
          </div>
        </section>

        <section className="wrap">
          <div className="label">What we stand for</div>
          <div className="strip">
            {strip.map((s, i) => <In key={s} delay={i * 0.12}>{s}</In>)}
          </div>
        </section>

        <section>
          <div className="wrap" style={{ paddingBottom: 0 }}><div className="label">Inside the Clinic</div></div>
          <div className="featured">
            {featured.map((f, i) => (
              <In key={f} delay={i * 0.12}><img src={img(f)} alt="AISkin clinic" /></In>
            ))}
          </div>
        </section>

        <section className="wrap cta">
          <p>Interested in a consultation?</p>
          <a href="tel:+919940442496">Contact us</a>
        </section>

        <footer className="foot">
          <h2>AISkin</h2>
          <p>Aesthetics &amp; Anti-Aging</p>
          <a href="tel:+919940442496">+91 99404 42496</a>
          <a href="tel:+919566225444">+91 95662 25444</a>
          <a href="mailto:aiskinclinic24@gmail.com">aiskinclinic24@gmail.com</a>
          <a href="https://instagram.com/aiskinclinic" target="_blank" rel="noreferrer">@aiskinclinic</a>
        </footer>
      </div>
    </MotionConfig>
  );
}
