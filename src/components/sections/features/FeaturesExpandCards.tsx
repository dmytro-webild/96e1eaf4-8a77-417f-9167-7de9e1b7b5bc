import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import SpatialCardSlider, { type SpatialCardItem } from "@/components/showcase/SpatialCardSlider";
import GradientWaveText from "@/components/showcase/GradientWaveText";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Card = {
  label?: string;
  title: string;
  description: string;
  anatomyTag?: string;
  imageSrc?: string;
  imageAlt?: string;
  cta?: { text: string; href: string };
};

type FeaturesExpandCardsProps = {
  label?: string;
  title: string;
  description?: string;
  items: Card[];
  ariaLabel?: string;
  className?: string;
};

const FeaturesExpandCards = ({ label, title, description, items, ariaLabel, className }: FeaturesExpandCardsProps) => {
  const spatialItems: SpatialCardItem[] = items.map((card) => ({
    title: card.title,
    description: card.description,
    imageSrc: card.imageSrc || "",
    imageAlt: card.imageAlt || card.title,
    label: card.anatomyTag || card.label,
  }));

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground overflow-hidden", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="mx-auto flex max-w-[58rem] flex-col items-center text-center mb-6">
          {label && <p className="text-[length:var(--text-body-lg)] leading-[1.3] text-muted-foreground">{label}</p>}
          <GradientWaveText
            as="h2"
            waveColor="var(--accent,#38bdf8)"
            className="mt-[clamp(0.75rem,1.4vw,1.25rem)] max-w-[18em] text-balance text-[length:var(--text-h1)] leading-none tracking-[-0.05em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
          >
            {title}
          </GradientWaveText>
          {description && (
            <GradientWaveText
              as="p"
              waveColor="var(--accent,#38bdf8)"
              className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[40rem] text-pretty text-[length:var(--text-body)] leading-[1.4] tracking-[0.02em] text-muted-foreground"
            >
              {description}
            </GradientWaveText>
          )}
        </div>

        <SpatialCardSlider
          items={spatialItems}
          autoplay={5}
          curve={26}
          prevLabel="Previous"
          nextLabel="Next"
          ariaLabel={title}
        />
      </div>
    </section>
  );
};

export default FeaturesExpandCards;
