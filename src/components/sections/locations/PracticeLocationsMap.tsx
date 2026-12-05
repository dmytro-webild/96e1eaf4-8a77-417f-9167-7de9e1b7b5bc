import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { MapPin, Phone, MessageSquare, Clock, Navigation, Hospital, ExternalLink } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type PracticeSite = {
  id: string;
  name: string;
  tag: string;
  facilityType: string;
  address: string;
  suburb: string;
  province: string;
  postalCode: string;
  suiteInfo: string;
  directPhone: string;
  whatsappNumber: string;
  hours: string;
  notes: string;
  embedUrl: string;
  directionsUrl: string;
};

const PRACTICE_SITES: PracticeSite[] = [
  {
    id: "n17-springs",
    name: "Netcare N17 Hospital",
    tag: "Primary Consulting Rooms",
    facilityType: "Netcare Hospital Springs",
    address: "Tonk Meter Drive & Pollak Park",
    suburb: "Springs",
    province: "Gauteng",
    postalCode: "1559",
    suiteInfo: "Ground Floor Specialist Consulting Suites",
    directPhone: "011 365 1565",
    whatsappNumber: "082 307 6522",
    hours: "Mon - Fri: 08:00 - 17:00",
    notes: "Primary practice location for full clinical evaluations, pre-operative bookings, and COIDA assessments.",
    embedUrl: "https://maps.google.com/maps?q=Netcare+N17+Hospital+Springs+South+Africa&t=&z=15&ie=UTF8&iwloc=&output=embed",
    directionsUrl: "https://maps.google.com/?q=Netcare+N17+Hospital+Springs",
  },
  {
    id: "sunward-park",
    name: "Netcare Sunward Park Hospital",
    tag: "Sessional Consulting Rooms",
    facilityType: "Netcare Hospital Boksburg",
    address: "Kingfisher Avenue & Aquamarine Drive",
    suburb: "Sunward Park, Boksburg",
    province: "Gauteng",
    postalCode: "1459",
    suiteInfo: "Specialist Sessional Suite",
    directPhone: "011 365 1565",
    whatsappNumber: "082 307 6522",
    hours: "Sessional Consultations by Appointment",
    notes: "Dedicated sessional rooms serving East Rand patients for specialized hand, wrist, and nerve consultations.",
    embedUrl: "https://maps.google.com/maps?q=Netcare+Sunward+Park+Hospital+Boksburg+South+Africa&t=&z=15&ie=UTF8&iwloc=&output=embed",
    directionsUrl: "https://maps.google.com/?q=Netcare+Sunward+Park+Hospital+Boksburg",
  },
  {
    id: "dalview-brakpan",
    name: "Life Dalview Hospital",
    tag: "Sessional Consulting Rooms",
    facilityType: "Life Healthcare Hospital Brakpan",
    address: "Hendrik Potgieter Road & 12th Avenue",
    suburb: "Dalview, Brakpan",
    province: "Gauteng",
    postalCode: "1541",
    suiteInfo: "Specialist Sessional Suite",
    directPhone: "011 365 1565",
    whatsappNumber: "082 307 6522",
    hours: "Sessional Consultations by Appointment",
    notes: "Sessional consultation facilities serving Brakpan and surrounding Gauteng communities.",
    embedUrl: "https://maps.google.com/maps?q=Life+Dalview+Hospital+Brakpan+South+Africa&t=&z=15&ie=UTF8&iwloc=&output=embed",
    directionsUrl: "https://maps.google.com/?q=Life+Dalview+Hospital+Brakpan",
  },
];

type PracticeLocationsMapProps = {
  label?: string;
  title?: string;
  description?: string;
  ariaLabel?: string;
  className?: string;
};

export default function PracticeLocationsMap({
  label = "Practice Locations & Facilities",
  title = "Find Dr Phumza Mshuqwana's Practice Sites",
  description = "Consultation rooms are conveniently located across Netcare N17 Hospital in Springs, Netcare Sunward Park, and Life Dalview Hospital.",
  ariaLabel = "Practice Locations and Maps",
  className,
}: PracticeLocationsMapProps) {
  const [activeSiteId, setActiveSiteId] = useState<string>(PRACTICE_SITES[0].id);
  const activeSite = PRACTICE_SITES.find((s) => s.id === activeSiteId) ?? PRACTICE_SITES[0];

  return (
    <section id="locations" data-particle="none" aria-label={ariaLabel} className={cn("relative z-[2] py-[var(--section-space)] text-foreground bg-[#070b2e]", className)}>
      <div className="mx-auto w-[var(--container)]">
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12">
          {label && (
            <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent mb-3">
              {label}
            </p>
          )}
          <h2 className="text-[length:var(--text-h2)] font-semibold leading-[1.15] text-deep-foreground [font-family:var(--font-heading)]">
            {title}
          </h2>
          {description && (
            <p className="mt-4 text-[length:var(--text-body-lg)] leading-[1.5] text-deep-foreground/80">
              {description}
            </p>
          )}
        </div>

        {/* Site Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {PRACTICE_SITES.map((site) => {
            const isActive = site.id === activeSiteId;
            return (
              <button
                key={site.id}
                type="button"
                onClick={() => setActiveSiteId(site.id)}
                className={cn(
                  "flex items-center gap-2.5 rounded-full px-5 py-3 text-xs sm:text-sm font-medium transition-all duration-300 border",
                  isActive
                    ? "bg-accent text-slate-950 border-accent font-semibold shadow-[0_0.25rem_1.5rem_rgba(101,201,205,0.4)] scale-105"
                    : "bg-[#0d1445]/80 text-deep-foreground/80 border-accent/20 hover:border-accent/50 hover:bg-[#121b57]"
                )}
              >
                <Hospital className="size-4 shrink-0" />
                <span>{site.name}</span>
                <span className="text-[10px] uppercase font-mono tracking-wider opacity-80 border-l border-current/30 pl-2">
                  {site.suburb}
                </span>
              </button>
            );
          })}
        </div>

        {/* Location Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Active Site Details Card */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-[var(--radius-card)] border border-accent/30 bg-[#0d1445]/90 p-6 sm:p-8 backdrop-blur-md shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSite.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-6"
              >
                {/* Tag & Title */}
                <div>
                  <span className="inline-block font-mono text-[11px] font-semibold uppercase tracking-wider text-accent bg-accent/10 border border-accent/30 px-3 py-1 rounded-full mb-3">
                    {activeSite.tag}
                  </span>
                  <h3 className="text-[length:var(--text-h3)] font-semibold text-deep-foreground [font-family:var(--font-heading)]">
                    {activeSite.name}
                  </h3>
                  <p className="text-xs text-accent/80 font-mono uppercase mt-1">
                    {activeSite.facilityType}
                  </p>
                </div>

                {/* Details List */}
                <div className="flex flex-col gap-4 text-sm text-deep-foreground/85">
                  <div className="flex items-start gap-3">
                    <MapPin className="size-5 shrink-0 text-accent mt-0.5" />
                    <div>
                      <p className="font-semibold text-deep-foreground">{activeSite.address}</p>
                      <p className="text-xs text-deep-foreground/75">{activeSite.suburb}, {activeSite.province}, {activeSite.postalCode}</p>
                      <p className="text-xs text-accent/90 font-medium mt-0.5">{activeSite.suiteInfo}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="size-5 shrink-0 text-accent mt-0.5" />
                    <div>
                      <p className="text-xs uppercase font-mono text-deep-foreground/60">Rooms Direct Line</p>
                      <a href={`tel:${activeSite.directPhone.replace(/\s+/g, "")}`} className="font-mono text-base font-bold text-accent hover:underline">
                        {activeSite.directPhone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageSquare className="size-5 shrink-0 text-[#25D366] mt-0.5" />
                    <div>
                      <p className="text-xs uppercase font-mono text-deep-foreground/60">WhatsApp Reception</p>
                      <a
                        href={`https://wa.me/27823076522?text=Hello%20Dr%20Mshuqwana%20Practice%2C%20I%20am%20enquiring%20about%20consultations%20at%20${encodeURIComponent(activeSite.name)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-base font-bold text-[#25D366] hover:underline flex items-center gap-1.5"
                      >
                        {activeSite.whatsappNumber}
                        <ExternalLink className="size-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="size-5 shrink-0 text-accent mt-0.5" />
                    <div>
                      <p className="text-xs uppercase font-mono text-deep-foreground/60">Consultation Schedule</p>
                      <p className="font-medium text-deep-foreground">{activeSite.hours}</p>
                    </div>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-deep-foreground/70 bg-[#070b2e]/60 border border-accent/20 p-3.5 rounded-xl">
                  {activeSite.notes}
                </p>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href={activeSite.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary flex-1 justify-center min-h-[2.85rem] text-xs uppercase font-mono tracking-wider"
                  >
                    <Navigation className="size-4 mr-2" />
                    Get Directions
                  </a>
                  <a
                    href="#contact"
                    className="btn-secondary flex-1 justify-center min-h-[2.85rem] bg-background text-xs uppercase font-mono tracking-wider"
                  >
                    Book Appointment
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Embedded Google Map Frame */}
          <div className="lg:col-span-7 flex flex-col min-h-[26rem] lg:min-h-[32rem] rounded-[var(--radius-card)] overflow-hidden border border-accent/30 shadow-2xl relative bg-[#0a0e33]">
            <iframe
              key={activeSite.id}
              title={`Google Map location for ${activeSite.name}`}
              src={activeSite.embedUrl}
              className="w-full h-full min-h-[26rem] lg:min-h-[32rem] border-0 filter contrast-[1.05] brightness-[0.95]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="absolute bottom-4 right-4 z-10 bg-[#0d1445]/90 backdrop-blur-md px-3.5 py-2 rounded-xl border border-accent/30 text-xs font-mono text-accent flex items-center gap-2 shadow-lg">
              <MapPin className="size-3.5 shrink-0" />
              <span>{activeSite.name} — {activeSite.suburb}</span>
            </div>
          </div>
        </div>

        {/* All Practice Locations Summary Bar */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          {PRACTICE_SITES.map((site) => (
            <div
              key={`summary-${site.id}`}
              onClick={() => setActiveSiteId(site.id)}
              className={cn(
                "p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center justify-between",
                site.id === activeSiteId
                  ? "bg-accent/15 border-accent/60 shadow-lg"
                  : "bg-[#0d1445]/50 border-accent/15 hover:border-accent/40 hover:bg-[#0d1445]/80"
              )}
            >
              <div>
                <p className="text-sm font-semibold text-deep-foreground">{site.name}</p>
                <p className="text-xs text-accent font-mono">{site.suburb}</p>
              </div>
              <span className="text-xs text-accent hover:underline flex items-center gap-1 font-mono">
                View map
                <ExternalLink className="size-3" />
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
