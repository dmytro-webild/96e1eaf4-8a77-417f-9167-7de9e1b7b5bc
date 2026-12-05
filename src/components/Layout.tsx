import { Outlet } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="deep" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="Dr Phumza Mshuqwana"
          navItems={[
            {
              name: "Specialities",
              href: "#platform"
            },
            {
              name: "About Dr Mshuqwana",
              href: "#about"
            },
            {
              name: "Clinical Distinction",
              href: "#work"
            },
            {
              name: "Patient Info",
              href: "#faq-lime-accordion-1"
            }
          ]}
          primaryButton={{
            text: "Book Consultation",
            href: "#contact"
          }}
          secondaryButton={{
            text: "WhatsApp Booking",
            href: "https://wa.me/27823076522"
          }}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="deep" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="Dr Phumza Mshuqwana"
          note="Specialist orthopaedic and hand surgeon offering precision surgical care for hand trauma, nerve repairs, and paediatric reconstruction in Springs."
          columns={[
            {
              title: "Expertise",
              links: [
                {
                  text: "Hand & Wrist Trauma",
                  href: "#platform"
                },
                {
                  text: "Carpal & Cubital Release",
                  href: "#platform"
                },
                {
                  text: "Paediatric Hand Surgery",
                  href: "#platform"
                },
                {
                  text: "Reconstructive Surgery",
                  href: "#platform"
                }
              ]
            },
            {
              title: "Practice",
              links: [
                {
                  text: "About Dr Mshuqwana",
                  href: "#about"
                },
                {
                  text: "Clinical Distinction",
                  href: "#work"
                },
                {
                  text: "Patient Journeys",
                  href: "#testimonial-particle-road-1"
                },
                {
                  text: "Consultation Details",
                  href: "#faq-lime-accordion-1"
                }
              ]
            },
            {
              title: "Contact & Locations",
              links: [
                {
                  text: "Netcare N17 Hospital",
                  href: "#contact"
                },
                {
                  text: "Netcare Sunward Park",
                  href: "#contact"
                },
                {
                  text: "Life Dalview Hospital",
                  href: "#contact"
                },
                {
                  text: "Book Consultation",
                  href: "#contact"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "WhatsApp Reception",
              href: "https://wa.me/27823076522"
            },
            {
              text: "Urgent Clinician Line",
              href: "tel:0823076522"
            }
          ]}
          copyright="© 2026 Dr Phumza Mshuqwana. Specialist Orthopaedic & Hand Surgeon."
          legal="HPCSA MP0700614 | Practice 1017888 | Privacy Policy"
        />
      </footer>
    </div>
  );
}
