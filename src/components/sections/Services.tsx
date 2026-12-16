"use client";

import { type PointerEvent } from "react";
import { services } from "@/data/services";
import SmartBtn from "../ui/SmartBtn";
import ScrollReveal from "../motion/ScrollReveal";
import styles from "./Services.module.css";

export default function Services() {
  const move = (event: PointerEvent<HTMLElement>) => {
    if (matchMedia("(hover:none), (prefers-reduced-motion:reduce)").matches)
      return;
    const el = event.currentTarget,
      rect = el.getBoundingClientRect(),
      x = (event.clientX - rect.left) / rect.width,
      y = (event.clientY - rect.top) / rect.height;
    el.style.setProperty("--bx", `${x * 100}%`);
    el.style.setProperty("--by", `${y * 100}%`);
    el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 6}deg)`;
  };
  return (
    <section
      id="services"
      className="section"
      aria-labelledby="services-heading"
    >
      <div className="container">
        <h1 className={`largeHeading ${styles.heading}`} id="services-heading">
          Also available for freelance
        </h1>
        <div className={styles.grid}>
          {services.map((service) => (
            <ScrollReveal key={service.id}>
              <article
                className={`${styles.card} ${styles[service.palette]}`}
                onPointerMove={move}
                onPointerLeave={(e) => {
                  e.currentTarget.style.transform = "";
                }}
              >
                <span className={styles.label}>{service.name}</span>
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                {service.audience && <p>{service.audience}</p>}
                <div className={styles.readMore}>
                  <SmartBtn
                    href="#contact"
                    size="sm"
                    className={styles.button}
                    onClick={() =>
                      window.dispatchEvent(
                        new CustomEvent("select-service", {
                          detail: service.contactOption,
                        }),
                      )
                    }
                  >
                    Learn more
                    <span className="sr-only"> about {service.name}</span>
                  </SmartBtn>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
