import { useEffect, useRef } from "react";

const MAIL = "https://mail.google.com/mail/?view=cm&fs=1&to=palavrhutuja27@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/rhutujapalav";

const LINKS = [
  { label: "Home", href: "#top" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Resume", href: "/resume.pdf", external: true },
];

function goToSection(event, link) {
  if (link.external) return;
  event.preventDefault();
  document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function smoothstep(edge0, edge1, value) {
  const t = clamp((value - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function mix(a, b, t) {
  return a + (b - a) * t;
}

export default function Contact() {
  const sectionRef = useRef(null);
  const figureRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const figure = figureRef.current;
    let frame = 0;

    const place = () => {
      const pin = document.querySelector(".about-pin");
      const about = document.querySelector(".about");
      const turn = pin ? Number(pin.dataset.turn || 0) : 1;
      const helloTop = section.getBoundingClientRect().top;
      const narrow = window.innerWidth <= 800;
      const sectionBox = section.getBoundingClientRect();
      const links = section.querySelector(".footer-links");
      const band = section.querySelector(".hello-band");
      const copy = section.querySelector(".hello-copy");
      const finalFeet = narrow
        ? (links ? links.getBoundingClientRect().top - 8 : sectionBox.top + (band ? band.offsetHeight : 220) + 70)
        : sectionBox.top + section.offsetHeight - Math.min(320, Math.max(220, window.innerHeight * 0.34));
      const finalTop = narrow && copy ? copy.getBoundingClientRect().bottom + 6 : sectionBox.top + 16;
      const finalH = narrow
        ? Math.max(160, finalFeet - finalTop)
        : Math.min(window.innerHeight * 0.56, 520);
      const finalW = finalH * (660 / 990);
      const finalLeft = narrow
        ? 4
        : Math.max(8, (window.innerWidth - Math.min(1200, window.innerWidth)) / 2 - 12);

      const girlX = pin ? Number(pin.dataset.girlX) : finalLeft + finalW / 2;
      const girlFeet = pin ? Number(pin.dataset.girlFeet) : finalFeet;
      const girlW = pin ? Number(pin.dataset.girlW) : finalW;
      const startW = girlW * (660 / 620);
      const startH = startW * (990 / 660);
      const move = about && about.getBoundingClientRect().bottom > 0
        ? smoothstep(0.18, 1, clamp((window.innerHeight - helloTop) / Math.max(1, window.innerHeight), 0, 1))
        : 1;

      const width = mix(startW, finalW, move);
      const height = mix(startH, finalH, move);
      const center = mix(girlX, finalLeft + finalW / 2, move);
      const feet = mix(girlFeet, finalFeet, move);

      figure.style.position = "fixed";
      figure.style.left = `${center - width / 2}px`;
      figure.style.top = `${feet - height}px`;
      figure.style.bottom = "auto";
      figure.style.width = `${width}px`;
      figure.style.height = `${height}px`;
      figure.style.transform = "none";
      figure.style.opacity = String(smoothstep(0.28, 0.7, turn));
      figure.style.clipPath = "none";
    };

    const tick = () => {
      place();
      frame = window.requestAnimationFrame(tick);
    };

    place();
    frame = window.requestAnimationFrame(tick);
    window.addEventListener("resize", place);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", place);
    };
  }, []);

  return (
    <>
    <section className="hello" id="hello" ref={sectionRef}>
      <div className="hello-band">
        <div className="hello-copy">
          <h2>
            Say hi (I reply fast <span aria-hidden="true">👉👈</span>)
          </h2>
          <a className="hello-mail" href={MAIL} target="_blank" rel="noreferrer">
            Email Me
          </a>
        </div>
      </div>

      <footer className="site-footer">
        <div className="footer-top">
          <nav className="footer-links" aria-label="Footer">
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noreferrer" : undefined}
                onClick={(event) => goToSection(event, link)}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="footer-icons">
            <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <img src="/images/linkedin.png" alt="" />
            </a>
            <a href="/resume.pdf" target="_blank" rel="noreferrer" aria-label="Resume">
              <img src="/images/resume-icon.png" alt="" />
            </a>
          </div>
        </div>
        <p className="footer-name">rhutujapalav</p>
      </footer>
    </section>
    <img className="hello-figure" ref={figureRef} src="/images/about/stand.png" alt="" />
    </>
  );
}
