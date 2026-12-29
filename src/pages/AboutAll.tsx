import { useState, type FormEvent } from "react";
import { motion, MotionConfig } from "framer-motion";

const img = (n: string) => `/about/${n}.jpg`;
const pic = (n: string) => <img src={img(n)} alt="AISkin clinic" />;
const services = ["Skin", "Hair", "Injectables", "Laser", "Wellness"];
const stages = [["Consultation", "Individualized Clinical Assessment"], ["Treatment Plan", "Transparent & Accessible Care"], ["Follow-up", "Warm, Unhurried Hospitality"]];
const ring = ["gallery-desk", "gallery-rooms", "story-consultation", "gallery-signboard", "gallery-lounge", "cta-exterior"];
const why = ["Individualized Clinical Assessment", "Warm Unhurried Hospitality", "Transparent & Accessible Care", "Result-oriented Treatments", "Affordable Premium Care", "Safe & Trustworthy"];
const skillIcons = [
  "M12 3c4 5 6 8 6 11a6 6 0 1 1-12 0c0-3 2-6 6-11z",
  "M5 21C5 10 9 4 19 3M9 21c0-8 3-12 10-13M13 21c0-5 2-8 6-9",
  "M4 20l4-4M7 13l4 4M9 15l8-8-4-4-8 8M15 5l4 4M17 7l3-3",
  "M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l-4 4",
];
const panels = ["hero-reception", "story-waiting-area", "story-consultation", "gallery-rooms", "gallery-signboard"];
const phone = "+91 99404 42496";
const mail = "aiskinclinic24@gmail.com";
const reveal = { initial: { opacity: 0, y: 50 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.05 }, transition: { duration: 0.8 } };

const css = `
.al{background:#FDF4F2;color:#2B1F22;font-family:Manrope,sans-serif;overflow-x:clip}
.al *{box-sizing:border-box}
.al img{display:block;width:100%;height:100%;object-fit:cover}
.al h1,.al h2,.al h3{font-family:Marcellus,serif;font-weight:400;margin:0;color:inherit;line-height:1.1}
.al h1{font-size:clamp(44px,7vw,100px)}
.al h2{font-size:clamp(32px,4.5vw,68px);margin-bottom:28px}
.al em{font-family:'Bodoni Moda',serif;color:#6B2A33}
.al section{padding:56px max(6vw,20px)}
.al .dk{background:#2A1217;color:#FDF4F2}
.two{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center}
.orbit{position:relative;height:620px;text-align:center}
.orbit .main{position:absolute;left:50%;bottom:0;width:min(340px,70vw);height:500px;margin-left:calc(min(340px,70vw)/-2);border-radius:999px 999px 0 0;overflow:hidden}
.orbit .main img{object-position:top}
.chip{position:absolute;width:190px;height:130px;border-radius:14px;overflow:hidden;box-shadow:0 18px 40px #0003;z-index:2}
.note{position:absolute;width:210px;background:#fff;padding:20px;border-radius:14px;box-shadow:0 18px 40px #0002;text-align:left}
.spin{position:absolute;right:4%;top:0;width:110px;height:110px;background:#6B2A33;color:#FDF4F2;border:2px solid #F7C1C1;border-radius:50%;display:grid;place-items:center;font:600 14px Manrope,sans-serif;letter-spacing:.08em}
.collage{position:relative;height:600px}
.collage.exp{height:560px}
.collage>div{position:absolute;width:62%;height:55%;overflow:hidden;border:6px solid #2A1217;box-shadow:0 20px 45px #0006}
.icons{display:grid;grid-template-columns:1fr 1fr;gap:30px;font:24px Marcellus,serif}
.icons svg{display:block;width:56px;height:56px;fill:none;stroke:#F7C1C1;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round;margin-bottom:10px}
.item{border-top:1px solid #6B2A3355;padding:22px 0;cursor:pointer}
.banner-wrap{background:#2A1217;padding:40px max(20px,10.5vw) 0}
.banner{position:relative;height:520px;border-radius:16px;overflow:hidden}
.banner>img{object-fit:cover;object-position:center 62%}
.banner::after{content:"";position:absolute;inset:0;background:linear-gradient(to bottom,transparent 55%,#2A1217 100%);pointer-events:none}
.title{position:relative;height:48vh;min-height:320px;display:grid;place-items:center;color:#FDF4F2;background:#2A1217}
.title>img{position:absolute;inset:0;opacity:.22}
.title h1{position:relative}
.curve{position:absolute;inset:0;width:100%;height:100%;fill:none;stroke:#6B2A33aa;stroke-width:1.6}
.three{display:grid;grid-template-columns:repeat(3,1fr);gap:28px}
.strip{display:grid;grid-template-columns:repeat(4,1fr);padding:48px max(20px,10.5vw);text-align:center;font:400 32px/1.2 Marcellus,serif}
.strip-item{display:flex;flex-direction:column;align-items:center;gap:12px;padding:12px 16px}
.strip-item:not(:last-child){border-right:1px solid #F7C1C155}
.strip-item svg{width:28px;height:28px;fill:none;stroke:#F7C1C1;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}
.line{display:flex;align-items:center;justify-content:center;gap:24px;font:clamp(34px,5vw,66px) Marcellus,serif;color:inherit;text-decoration:none;transition:color .25s ease}
.line:hover{color:#F7C1C1}
.line::before,.line::after{content:"";width:8vw;height:1px;background:#F7C1C1}
.stage{display:grid;grid-template-columns:auto 1fr;gap:24px;align-items:end;border-bottom:2px solid #FDF4F2;margin-top:36px;overflow:hidden}
.num{font:700 clamp(120px,20vw,260px)/.76 Manrope,sans-serif;background:linear-gradient(#FDF4F2 35%,#FDF4F218);-webkit-background-clip:text;background-clip:text;color:transparent}
.stage div{justify-self:end;text-align:right;padding-bottom:20px}
.panels{display:flex;gap:10px;height:480px}
.panels>div{flex:1;overflow:hidden;transition:flex .6s ease}
.panels>div:hover{flex:3}
.why-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.why-card{background:#4F242D;padding:32px;border-radius:16px;transition:transform .3s ease}
.why-card:hover{transform:translateY(-6px)}
.why-num{display:block;font:400 28px 'Bodoni Moda',serif;color:#F7C1C1;margin-bottom:14px}
.why-card h3{font:400 26px/1.25 Marcellus,serif;color:#FDF4F2;margin:0}
.four{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;padding:0 max(20px,10.5vw)}
.four>div{aspect-ratio:4/5;overflow:hidden;border-radius:16px}
.four img{transition:transform .8s ease}
.four>div:hover img{transform:scale(1.06)}
.field{width:100%;padding:15px;margin-bottom:12px;border:1px solid #FDF4F255;background:transparent;color:#FDF4F2;font:inherit}
.pill{display:inline-block;padding:16px 34px;border:0;border-radius:99px;background:#F7C1C1;color:#2B1F22;font:600 14px Manrope,sans-serif;text-decoration:none;cursor:pointer}
.info{display:grid;grid-template-columns:1fr 1fr;gap:26px;margin-bottom:26px;overflow-wrap:anywhere;text-align:center}
.info a{color:#2B1F22;text-decoration:none;display:flex;flex-direction:column;align-items:center;gap:8px}
.info svg{width:40px;height:40px;fill:none;stroke:#F7C1C1;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}
.story-grid{display:grid;grid-template-columns:0.9fr 1.1fr;gap:48px;align-items:center}
.stage-label{display:block;font:600 12px Manrope,sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#F7C1C1;margin-bottom:6px}
.foot-links{display:flex;flex-direction:column;gap:8px}
.foot-links a{color:#FDF4F2;text-decoration:none;transition:color .25s}
.foot-links a:hover{color:#F7C1C1}
.foot-copy{background:#2A1217;color:#FDF4F2aa;text-align:center;font-size:13px;padding:20px max(20px,10.5vw);border-top:1px solid #FDF4F222}
.cta{position:relative;height:420px;display:grid;place-items:center;text-align:center;color:#FDF4F2}
.cta>img{position:absolute;inset:0}
.cta>div{position:relative;background:#2A1217cc;padding:40px;border-radius:16px}
.al .dark,.al .dark section{background:#2A1217;color:#FDF4F2}
.al .dark em{color:#F7C1C1}
.al .dark .info a,.al .dark .line{color:#FDF4F2}
.al .dark .item{border-color:#FDF4F244}
.title>img{filter:blur(6px);transform:scale(1.05);opacity:.3}
.title{overflow:hidden}
.al section{padding-inline:max(20px,10.5vw)}
#services{column-gap:80px;padding-top:56px;padding-bottom:56px}
#services h2{padding-top:0;margin:0}
#services .svc-img{position:relative;width:100%;height:420px;margin-top:24px;overflow:hidden;border-radius:12px}
#services .svc-img img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#services .item{border-top:1px solid #FDF4F244;padding:30px 0;cursor:pointer}
#services .item:last-child{border-bottom:1px solid #FDF4F244}
#services .item h3{font-size:36px;transition:color .25s ease}
#services .item.active h3{color:#F7C1C1}
@media(max-width:850px){
#services .svc-img{height:260px}
#services .item h3{font-size:28px}
.three{grid-template-columns:1fr}
.curve{display:none}
.two,.story-grid{grid-template-columns:1fr}
.note,.spin{display:none}
.chip{width:88px;height:64px}
.collage{height:380px}
.panels{flex-direction:column;height:auto}
.panels>div,.panels>div:hover{flex:none;height:220px}
.why-grid{grid-template-columns:1fr}
.four{grid-template-columns:1fr 1fr}
.strip{grid-template-columns:1fr 1fr;font-size:22px}
.strip-item:not(:last-child){border-right:none}
.banner{height:260px}
}`;

export default function AboutAll() {
  const [open, setOpen] = useState(0);
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    window.location.href = `mailto:${mail}?subject=${encodeURIComponent(String(d.get("subject")))}&body=${encodeURIComponent(`${d.get("message")}\n\n${d.get("name")}\n${d.get("email")}`)}`;
  };
  const spots = [
    ["2%", "42%", "-12deg", 0.92],
    ["14%", "20%", "-7deg", 1],
    ["24%", "64%", "4deg", 0.96],
    ["62%", "20%", "7deg", 1],
    ["74%", "42%", "12deg", 0.92],
    ["64%", "64%", "-4deg", 0.96],
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="al">
        <style>{css}</style>

        {/* 1. About Us */}
        <div className="dark">
        <div className="title">{pic("hero-reception")}<motion.h1 {...reveal}>ABOUT US</motion.h1></div>

        <section id="services" className="two" style={{ alignItems: "end" }}>
          <div>
            <h2>Our <em>Services</em></h2>
            <div className="svc-img">
              <motion.img
                key={ring[open]}
                src={img(ring[open])}
                alt="AISkin clinic"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45 }}
              />
            </div>
          </div>
          <div>
            {services.map((s, i) => (
              <div className={`item${open === i ? " active" : ""}`} key={s} onClick={() => setOpen(i)}>
                <h3>0{i + 1}&nbsp;&nbsp;{s}</h3>
              </div>
            ))}
          </div>
        </section>

        <section style={{ paddingTop: 48, paddingBottom: 48 }}>
          <h2 style={{ fontSize: "clamp(36px,5vw,72px)", marginBottom: 32 }}>Inside AISkin</h2>
          <div className="panels">
            {panels.map((p) => {
              const pos =
                p === "gallery-signboard"
                  ? "center 35%"
                  : p === "hero-reception"
                    ? "center 45%"
                    : p === "story-waiting-area"
                      ? "center 70%"
                      : "center center";
              return (
                <div key={p}>
                  <img src={img(p)} alt="AISkin clinic" style={{ objectPosition: pos }} />
                </div>
              );
            })}
          </div>
        </section>

        <section style={{ paddingTop: 48, paddingBottom: 56 }}>
          <h2 style={{ textAlign: "center", marginBottom: 40 }}>Why <em>AISkin</em></h2>
          <div className="why-grid">
            {why.map((x, i) => (
              <motion.div className="why-card" key={x} {...reveal}>
                <span className="why-num">0{i + 1}</span>
                <h3>{x}</h3>
              </motion.div>
            ))}
          </div>
        </section>

        </div>

        {/* 2. Mindly */}
        <div className="light">
        <section style={{ textAlign: "center", paddingBottom: 0 }}>
          <motion.h1 {...reveal}>Where Expertise Meets<br /><em>Compassion.</em></motion.h1>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", margin: "28px 0" }}>
            <a className="pill" href="#contact">Book a consultation</a>
            <a className="pill" href="#services">Explore services</a>
          </div>
          <div className="orbit">
            <svg className="curve" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {["M6 22 Q24 72 48 64", "M94 28 Q76 76 52 64"].map((d) => (
                <motion.path
                  key={d}
                  d={d}
                  pathLength={100}
                  strokeDasharray="100"
                  vectorEffect="non-scaling-stroke"
                  initial={{ strokeDashoffset: 100, opacity: 0 }}
                  whileInView={{ strokeDashoffset: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 1.4, ease: "easeInOut" }}
                />
              ))}
            </svg>
            <div className="main">{pic("doctor")}</div>
            {ring.map((r, i) => (
              <motion.div
                className="chip"
                key={r}
                style={{ left: spots[i][0], top: spots[i][1], rotate: spots[i][2], scale: spots[i][3] }}
                animate={{ y: [0, -14, 0] }}
                transition={{ repeat: Infinity, duration: 4, delay: i * 0.4 }}
              >
                {pic(r)}
              </motion.div>
            ))}
            <div className="note" style={{ left: 0, top: 80, rotate: "-6deg" }}>Personalized, result-oriented aesthetic care</div>
            <div className="note" style={{ right: 0, top: 150, rotate: "6deg" }}>Beauty is personal. Care should be too.</div>
            <motion.div className="spin" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 14, ease: "linear" }}>7+ Years</motion.div>
          </div>
        </section>

        </div>

        {/* 3. Photography */}
        <div className="dark">
        <section className="dk story-grid">
          <div className="collage">
            <div style={{ right: 0, top: 0 }}>{pic("hero-reception")}</div>
            <div style={{ left: 0, bottom: 0 }}>{pic("story-consultation")}</div>
          </div>
          <motion.div {...reveal}>
            <h2>Beauty is personal.<br />Care should be too.</h2>
            <p style={{ lineHeight: 1.9, marginBottom: 40 }}>AISkin focuses on personalized, result-oriented aesthetic care, combining refined clinical experiences with warmth, transparency, and accessible pricing.</p>
          </motion.div>
        </section>

        <section className="dk two">
          <motion.div {...reveal}>
            <h2>Our Expertise</h2>
            <div className="icons">
              {skillIcons.map((d, i) => <div key={d}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>{services[i]}</div>)}
            </div>
          </motion.div>
          <div className="collage exp">
            <div style={{ left: "16%", top: 0, width: "58%", height: "44%" }}>{pic("gallery-rooms")}</div>
            <div style={{ right: 0, top: "28%", width: "56%", height: "44%", zIndex: 1 }}>{pic("gallery-desk")}</div>
            <div style={{ left: 0, bottom: 0, width: "58%", height: "42%", zIndex: 2 }}>{pic("cta-exterior")}</div>
          </div>
        </section>

        <div className="strip">
          {[
            { label: "7+ Years", d: "M12 6v6l4 2M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z" },
            { label: "Personalized Care", d: "M12 3l1.9 5.8h6.1l-4.9 3.6 1.9 5.8-5-3.6-5 3.6 1.9-5.8-4.9-3.6h6.1z" },
            { label: "Warm Hospitality", d: "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" },
            { label: "Transparent Pricing", d: "M12 2l7 4v6c0 5-3.5 9-7 10-3.5-1-7-5-7-10V6l7-4z" },
          ].map((item) => (
            <div className="strip-item" key={item.label}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={item.d} /></svg>
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        <div className="four">
          {[
            { name: "gallery-desk", pos: "center 55%" },
            { name: "entrance-sign", pos: "center center" },
            { name: "gallery-rooms", pos: "center center" },
            { name: "gallery-lounge", pos: "center 45%" },
          ].map((g) => (
            <motion.div key={g.name} {...reveal}>
              <img src={img(g.name)} alt="AISkin clinic" style={{ objectPosition: g.pos }} />
            </motion.div>
          ))}
        </div>

        <section style={{ textAlign: "center" }}>
          <p>Interested in a consultation?</p>
          <a className="line" href="tel:+919940442496">Contact us</a>
        </section>

        </div>

        {/* 4. Numbered */}
        <div className="dark">
        <div className="banner-wrap"><div className="banner">{pic("cta-exterior")}</div></div>
        <section className="dk" style={{ paddingTop: 48 }}>
          {stages.map(([title, text], i) => (
            <div className="stage" key={title}>
              <div>
                <span className="stage-label">{i === 0 ? "Stage One" : i === 1 ? "Stage Two" : "Stage Three"}</span>
                <motion.span className="num" initial={{ y: "100%" }} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.05 }} transition={{ duration: 1 }}>0{i + 1}</motion.span>
              </div>
              <div style={{ justifySelf: i === 0 ? "start" : i === 1 ? "center" : "end", textAlign: i === 0 ? "left" : i === 1 ? "center" : "right" }}><h3 style={{ fontSize: "clamp(28px,3.8vw,54px)" }}>{title}</h3><p style={{ fontSize: "clamp(15px,1.4vw,19px)" }}>{text}</p></div>
            </div>
          ))}
        </section>

        </div>

        {/* 5. Contact */}
        <div className="dark">
        <div className="title"><img src={img("gallery-signboard")} alt="AISkin clinic" style={{ opacity: 0.35 }} /><motion.h1 {...reveal}>Contact Us</motion.h1></div>

        <section id="contact" className="two">
          <form className="dk" style={{ padding: 36 }} onSubmit={send}>
            <h2>Get In Touch</h2>
            {["name", "email", "subject"].map((n) => <input className="field" key={n} name={n} type={n === "email" ? "email" : "text"} placeholder={n} aria-label={n} required />)}
            <textarea className="field" name="message" placeholder="message" aria-label="message" rows={4} />
            <button className="pill">Send Now</button>
          </form>
          <div>
            <div className="info">
              <a href="tel:+919940442496">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                <h3>Phone</h3><p>{phone}</p>
              </a>
              <a href={`mailto:${mail}`}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></svg>
                <h3>Email</h3><p>{mail}</p>
              </a>
              <a href="tel:+919566225444">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                <h3>Alternate</h3><p>+91 95662 25444</p>
              </a>
              <a href="https://instagram.com/aiskinclinic" target="_blank" rel="noreferrer">
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.5" fill="#F7C1C1" /></svg>
                <h3>Instagram</h3><p>@aiskinclinic</p>
              </a>
            </div>
            <p>CMR Tower, New No. 160, Gollavar Agraharam Road, Old Washermanpet, Chennai 600021<br />Open daily, 10 AM to 9 PM</p>
            <iframe title="AISkin clinic location" src="https://www.google.com/maps?q=13.1186528,80.2899247&output=embed" loading="lazy" style={{ width: "100%", height: 260, border: 0 }} />
          </div>
        </section>

        <div className="cta">
          {pic("hero-reception")}
          <div><h2>Book a Consultation</h2><a className="pill" href="tel:+919940442496">Call now</a></div>
        </div>
        <footer className="dk three" style={{ padding: "56px max(20px,10.5vw)" }}>
          <div><h2>AISkin</h2><p>Aesthetics &amp; Anti-Aging</p></div>
          <div className="foot-links">
            <a href="/">Home</a>
            <a href="#services">Services</a>
            <a href="/about">About Us</a>
            <a href="#contact">Contact Us</a>
          </div>
          <p>{phone}<br />+91 95662 25444<br />{mail}<br />@aiskinclinic<br /><br />CMR Tower, New No. 160, Gollavar Agraharam Road, Old Washermanpet, Chennai 600021</p>
        </footer>
        <div className="foot-copy">© 2026 AISkin</div>
        </div>
      </div>
    </MotionConfig>
  );
}
