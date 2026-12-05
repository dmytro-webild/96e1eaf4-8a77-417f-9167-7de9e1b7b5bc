import HeroParticleTruck from "@/components/sections/hero/HeroParticleTruck";
import AboutCentredStatementLogos from "@/components/sections/about/AboutCentredStatementLogos";
import FeaturesExpandCards from "@/components/sections/features/FeaturesExpandCards";
import GalleryParticleYard from "@/components/sections/gallery/GalleryParticleYard";
import TestimonialParticleRoad from "@/components/sections/testimonial/TestimonialParticleRoad";
import FaqLimeAccordion from "@/components/sections/faq/FaqLimeAccordion";
import PracticeLocationsMap from "@/components/sections/locations/PracticeLocationsMap";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import ParticleYardStage from "@/components/kit/ParticleYardStage";
import LoaderNotchSplit from "@/components/loaders/LoaderNotchSplit";

export default function HomePage() {
  return (
    <>
      <ParticleYardStage
        introDelay={2.1}
        variant="handAnatomy"
      />

      <LoaderNotchSplit
        brand="Dr Phumza Mshuqwana"
      />

      <div id="home" data-webild-section="HeroParticleTruck" data-webild-section-id="HeroParticleTruck-1" data-section="home" data-scene>
        <HeroParticleTruck
          label="Orthopaedic & Hand Surgeon"
          title="Precision in every movement."
          description="Restoring movement. Reclaiming independence. Specialist orthopaedic hand and upper limb surgery by Dr Phumza Mshuqwana. HPCSA Registered MP0700614 / Practice 1017888."
          primaryButton={{
            text: "Book consultation",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Explore expertise",
            href: "#platform"
          }}
          introDelay={2.1}
        />
      </div>

      <div id="about" data-webild-section="AboutCentredStatementLogos" data-webild-section-id="AboutCentredStatementLogos-1" data-section="about">
        <AboutCentredStatementLogos
          label="Surgical Distinction & Training"
          title="Dedicated upper limb expertise grounded in fellowship microsurgical training"
          description="Dr Phumza Mshuqwana provides specialized clinical and surgical care across leading Gauteng hospital facilities, focusing on hand, wrist, peripheral nerve, and reconstructive surgery."
          items={[
            {
              name: "HPCSA MP0700614"
            },
            {
              name: "Netcare N17 (Springs)"
            },
            {
              name: "Netcare Sunward Park"
            },
            {
              name: "Life Dalview Hospital"
            },
            {
              name: "Baragwanath Fellowship"
            }
          ]}
        />
      </div>

      <div id="platform" data-webild-section="FeaturesExpandCards" data-webild-section-id="FeaturesExpandCards-1" data-section="platform" data-gallery>
        <FeaturesExpandCards
          label="Specialised Surgical Expertise"
          title="Specialised hand & upper limb procedures"
          description="Detailed anatomical visualisations detailing target structures, nerve pathways, and surgical techniques for patient understanding."
          items={[
            {
              label: "Trauma & Fractures",
              title: "Hand & Wrist Trauma",
              description: "Precision fracture fixation, carpal instability restoration, joint realignment, and acute tendon repair following emergency hand or wrist trauma.",
              anatomyTag: "Metacarpals, Carpals & Radius Fractures",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796461157560-9hewoc1t.jpg",
              imageAlt: "Hand and wrist trauma anatomical X-ray visualization",
              cta: {
                text: "Book consultation",
                href: "#contact"
              }
            },
            {
              label: "Nerve Compression",
              title: "Carpal & Cubital Release",
              description: "Targeted decompression of the median nerve at the carpal tunnel and ulnar nerve at the cubital tunnel to relieve chronic numbness, tingling, and motor weakness.",
              anatomyTag: "Median & Ulnar Nerve Pathways",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796461157561-v7n70vxw.jpg",
              imageAlt: "Upper limb nerve and vascular anatomical visualization",
              cta: {
                text: "Book consultation",
                href: "#contact"
              }
            },
            {
              label: "Congenital Care",
              title: "Paediatric Hand Surgery",
              description: "Meticulous reconstructive procedures for paediatric upper limb congenital differences, including polydactyly correction and syndactyly web separation.",
              anatomyTag: "Polydactyly & Syndactyly Reconstruction",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796467920889-na188ba3.jpg",
              imageAlt: "Dr Phumza Mshuqwana performing paediatric hand surgery in operating theatre",
              cta: {
                text: "Book consultation",
                href: "#contact"
              }
            },
            {
              label: "Tendon Sheath",
              title: "De Quervain's Release",
              description: "Surgical release of the first dorsal extensor compartment tendon sheath, relieving localized radial styloid pain and thumb movement restriction.",
              anatomyTag: "1st Extensor Compartment & EPB/APL Sheath",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796461157562-g1sc5hzq.png",
              imageAlt: "De Quervain extensor compartment anatomical graphic",
              cta: {
                text: "Book consultation",
                href: "#contact"
              }
            },
            {
              label: "Functional Restoration",
              title: "Reconstructive Tendon Transfers",
              description: "Reconstructive tendon and nerve transfers to re-establish active finger motion, thumb opposition, and precision pinch strength after nerve injury.",
              anatomyTag: "Flexor & Extensor Reconstructive Pathways",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796467920890-qttwv5af.jpg",
              imageAlt: "Dr Phumza Mshuqwana operating in theatre for reconstructive tendon transfer",
              cta: {
                text: "Book consultation",
                href: "#contact"
              }
            },
            {
              label: "Joint Osteoarthritis",
              title: "Thumb CMC Arthritis",
              description: "Surgical trapeziectomy, ligament reconstruction, tendon interposition, and non-operative management of painful basal joint carpo-metacarpal arthritis.",
              anatomyTag: "Trapeziometacarpal Saddle Joint",
              imageSrc: "https://img.b2bpic.net/free-photo/osteopathy-patient-getting-treatment-massage_23-2149159094.jpg?_wi=2",
              imageAlt: "thumb cmc joint arthritis anatomical illustration",
              cta: {
                text: "Book consultation",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="work" data-webild-section="GalleryParticleYard" data-webild-section-id="GalleryParticleYard-1" data-section="work">
        <GalleryParticleYard
          label="Clinical Distinction"
          title="Surgeon qualifications & practice scope"
          description="Fellowship-trained surgical care focused on delicate hand, wrist, nerve, and upper limb reconstruction."
          items={[
            {
              value: "FC Orth",
              suffix: " (SA)",
              label: "Specialist Orthopaedic Qualification"
            },
            {
              value: "MBChB",
              suffix: " | MMed",
              label: "Medical & Master of Medicine Degrees"
            },
            {
              value: 4,
              suffix: " languages",
              label: "Multilingual consultations (English, isiZulu, Sesotho, isiXhosa)"
            },
            {
              value: "HPCSA",
              suffix: " registered",
              label: "Practice 1017888 / MP0700614"
            }
          ]}
        />
      </div>

      <div id="testimonial-particle-road-1" data-webild-section="TestimonialParticleRoad" data-webild-section-id="TestimonialParticleRoad-1" data-section="testimonial-particle-road-1">
        <TestimonialParticleRoad
          label="Specialist Practice Leadership"
          quote="Restoring precise hand function requires meticulous microsurgical technique, transparent patient communication, and an unwavering commitment to individualised clinical care."
          name="Dr Phumza Mshuqwana"
          role="Specialist Orthopaedic & Hand Surgeon"
          company="MBChB | FC Orth (SA) | MMed"
          avatarSrc="https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796458186058-7oxbw2dp.jpg"
          avatarAlt="Dr Phumza Mshuqwana professional photograph"
        />
      </div>

      <div id="faq-lime-accordion-1" data-webild-section="FaqLimeAccordion" data-webild-section-id="FaqLimeAccordion-1" data-section="faq-lime-accordion-1">
        <FaqLimeAccordion
          label="Support & Practice Info"
          title="Consultation & booking details"
          description="Clear guidelines on appointment requests, medical aid coverage, and urgent referrals."
          contactLabel="Direct enquiries"
          contactTitle="Have clinical or consultation booking questions?"
          contactButton={{
            text: "Book consultation",
            href: "#contact"
          }}
          items={[
            {
              title: "Which medical aids and payment options are accepted?",
              description: "All major South African medical aids (Discovery Health, Gems, Bonitas, Medscheme, etc.), self-paying private patients, and COIDA (Compensation for Occupational Injuries and Diseases) cases are accepted."
            },
            {
              title: "Do I need a doctor's referral to book a consultation?",
              description: "Self-referrals are welcome. Medical practitioner referrals from general practitioners or specialists are accepted via phone, letter, or direct email."
            },
            {
              title: "How are urgent surgical emergencies handled?",
              description: "For acute hand trauma or urgent clinical cases, healthcare practitioners and patients may contact our dedicated rooms consultation line directly at 011 365 1565 or WhatsApp 082 307 6522."
            },
            {
              title: "Where are practice consultation rooms located?",
              description: "Primary consultations take place at Netcare N17 Hospital in Springs (Tonk Meter Drive), with additional sessional rooms at Netcare Sunward Park and Life Dalview Hospital."
            }
          ]}
        />
      </div>

      <div id="locations" data-webild-section="PracticeLocationsMap" data-webild-section-id="PracticeLocationsMap-1" data-section="locations">
        <PracticeLocationsMap />
      </div>

      <div id="contact" data-webild-section="ContactDarkFormCardTerminal" data-webild-section-id="ContactDarkFormCardTerminal-1" data-section="contact">
        <ContactDarkFormCardTerminal
          label="Direct Contact"
          title="Schedule your specialist consultation"
          description="Contact receptionist Faith to request an appointment, surgical enquiry, or professional medical referral."
          itemsTitle="Consultation Steps"
          items={[
            "Reception confirms appointment time and facility location",
            "Bring your South African ID, medical aid details, and referral notes",
            "Comprehensive clinical examination and surgical consultation discussion"
          ]}
          note="All South African medical aids & COIDA accepted"
          topics={[
            "Hand & wrist trauma",
            "Carpal or cubital tunnel release",
            "Paediatric hand surgery",
            "De Quervain's release",
            "Tendon transfers",
            "Thumb CMC joint arthritis",
            "General practitioner referral"
          ]}
          submitText="Request Consultation"
          labels={{
            name: "Full name",
            role: "Patient or Referring Doctor",
            phone: "Phone number",
            email: "Email address",
            company: "Medical aid or Practice name",
            topic: "Surgical enquiry area"
          }}
          placeholders={{
            name: "e.g. Dr Phumza Mshuqwana Patient",
            role: "e.g. Patient or Referring GP",
            phone: "082 307 6522",
            email: "reception@drmshuqwana.co.za",
            company: "e.g. Discovery Health / Private",
            topic: "Select surgical enquiry area"
          }}
          successText="Thank you. Receptionist Faith will contact you shortly to confirm your consultation schedule."
          sendingText="Sending request..."
          errorText="Unable to send. Please call direct consultation line 011 365 1565 or WhatsApp 082 307 6522 directly."
        />
      </div>
    </>
  );
}
