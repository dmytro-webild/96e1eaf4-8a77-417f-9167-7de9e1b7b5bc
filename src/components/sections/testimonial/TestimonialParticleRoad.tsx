import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type TestimonialParticleRoadProps = {
  label?: string;
  quote?: string;
  name?: string;
  role?: string;
  company?: string;
  avatarSrc?: string;
  avatarAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const TestimonialParticleRoad = ({
  label,
  quote = "Restoring precise hand function requires meticulous microsurgical technique, transparent patient communication, and an unwavering commitment to individualised clinical care.",
  name = "Dr Phumza Mshuqwana",
  role,
  company,
  avatarSrc,
  avatarAlt,
  ariaLabel,
  className,
}: TestimonialParticleRoadProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const text = quote.trim().replace(/^["“”']+|["“”']+$/g, "");
  const meta = [role, company].filter(Boolean).join(", ");

  return (
    <section data-particle="none" aria-label={ariaLabel ?? `Specialist Leadership: ${name}`} className={cn("relative z-[10] py-[var(--section-space)] text-deep-foreground", className)}>
      <div className="pointer-events-none absolute inset-0 [background:radial-gradient(ellipse_60%_50%_at_50%_50%,color-mix(in_srgb,var(--deep)_90%,transparent),transparent)]" />
      <div className="relative flex min-h-[max(90svh,34rem)] items-center">
        <figure className="mx-auto flex w-[var(--container)] flex-col items-center text-center">
          {label && <p className="text-[length:var(--text-body-lg)] font-mono uppercase tracking-widest text-accent/90">{label}</p>}
          <blockquote className={cn("max-w-[22em] text-[length:var(--text-h2)]", label && "mt-[clamp(0.75rem,1.4vw,1.25rem)]")}>
            <TerminalTitleSweep
              tag="p"
              text={`“${text}”`}
              from="color-mix(in srgb, var(--deep-foreground) 30%, var(--deep))"
              final="var(--deep-foreground)"
              className="text-balance leading-[1.2] tracking-[-0.03em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
            />
          </blockquote>
          <motion.figcaption
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.15 }}
            className="mt-[clamp(2rem,4vw,3rem)] flex max-w-4xl flex-col items-center gap-[2rem] rounded-[var(--radius-card)] border border-accent/30 bg-[#0b1036]/90 p-6 sm:p-10 shadow-[0_2.5rem_5rem_-1.5rem_rgba(0,0,0,0.7)] backdrop-blur-md sm:flex-row sm:items-center sm:text-left"
          >
            {avatarSrc && (
              <div className="relative shrink-0 overflow-hidden rounded-[calc(var(--radius-card)*0.8)] border border-accent/40 shadow-[0_1.5rem_3rem_-0.75rem_rgba(0,0,0,0.6)]">
                <Media
                  src={avatarSrc}
                  alt={avatarAlt ?? name}
                  loading="lazy"
                  decoding="async"
                  className="h-[18rem] w-[14rem] object-cover object-top sm:h-[24rem] sm:w-[19rem] lg:h-[28rem] lg:w-[23rem]"
                />
              </div>
            )}
            <div className="flex min-w-0 flex-col items-center gap-[0.75rem] sm:items-start">
              <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent">Specialist Practice Leadership</p>
              <h3 className="text-[length:var(--text-h2)] font-semibold leading-[1.15] text-deep-foreground [font-family:var(--font-heading)] [overflow-wrap:anywhere]">{name}</h3>
              {meta && (
                <div className="font-mono text-[length:var(--text-label)] uppercase leading-[1.4] tracking-[var(--label-tracking)] text-deep-foreground/85 [overflow-wrap:anywhere]">
                  {role && <p className="block text-accent/90">{role}</p>}
                  {company && <p className="block text-deep-foreground/70">{company}</p>}
                </div>
              )}
              <p className="mt-2 max-w-[30rem] text-[length:var(--text-body)] leading-[1.5] text-deep-foreground/80">
                HPCSA Registered Orthopaedic Surgeon (MP0700614 / Practice 1017888) with fellowship microsurgical training, offering specialized clinical care across Gauteng hospital facilities.
              </p>
            </div>
          </motion.figcaption>
        </figure>
      </div>
    </section>
  );
};

export default TestimonialParticleRoad;
