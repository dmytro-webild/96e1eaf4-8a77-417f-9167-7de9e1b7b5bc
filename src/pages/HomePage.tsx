import HeroParticleTruck from "@/components/sections/hero/HeroParticleTruck";
import AboutCentredStatementLogos from "@/components/sections/about/AboutCentredStatementLogos";
import FeaturesExpandCards from "@/components/sections/features/FeaturesExpandCards";
import GalleryParticleYard from "@/components/sections/gallery/GalleryParticleYard";
import TestimonialParticleRoad from "@/components/sections/testimonial/TestimonialParticleRoad";
import FaqLimeAccordion from "@/components/sections/faq/FaqLimeAccordion";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import ParticleYardStage from "@/components/kit/ParticleYardStage";
import LoaderNotchSplit from "@/components/loaders/LoaderNotchSplit";

export default function HomePage() {
  return (
    <>
      <ParticleYardStage
        introDelay={2.1}
        variant="health"
      />

      <LoaderNotchSplit
        brand="Dr Phumza Mshuqwana"
      />

      <div id="home" data-webild-section="HeroParticleTruck" data-webild-section-id="HeroParticleTruck-1" data-section="home" data-scene>
        <HeroParticleTruck
          label="Specialist Hand Surgery"
          title="Precision in every movement."
          description="Restoring movement. Reclaiming independence. Specialist orthopaedic hand surgery by Dr Phumza Mshuqwana in Springs."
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
          label="Surgical Distinction"
          title="Dedicated upper limb expertise grounded in fellowship microsurgical training"
          items={[
            {
              name: "HPCSA"
            },
            {
              name: "Baragwanath"
            },
            {
              name: "SMU University"
            },
            {
              name: "Netcare N17"
            },
            {
              name: "Life Dalview"
            }
          ]}
        />
      </div>

      <div id="platform" data-webild-section="FeaturesExpandCards" data-webild-section-id="FeaturesExpandCards-1" data-section="platform" data-gallery>
        <FeaturesExpandCards
          label="Surgical Expertise"
          title="Specialised hand and upper limb surgery"
          description="Targeted clinical and reconstructive procedures for complex trauma, nerve compression, and upper limb restoration."
          items={[
            {
              label: "Trauma",
              title: "Hand & Wrist",
              description: "Precision fracture fixation, carpal instability restoration, and acute tendon repair following emergency upper limb injury.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796458185788-1n1s8hm1.jpg",
              imageAlt: "Hand & Wrist",
              cta: {
                text: "Book consultation",
                href: "#contact"
              }
            },
            {
              label: "Nerves",
              title: "Tunnel Release",
              description: "Targeted nerve decompression surgery relieving chronic carpal and cubital tunnel numbness, tingling, and motor weakness.",
              imageSrc: "https://img.b2bpic.net/free-photo/osteopathy-patient-getting-treatment-massage_23-2149159094.jpg",
              imageAlt: "Osteopathy patient getting treatment massage",
              cta: {
                text: "Book consultation",
                href: "#contact"
              }
            },
            {
              label: "Paediatric",
              title: "Congenital Care",
              description: "Reconstructive procedures for congenital limb differences, including meticulous polydactyly correction and syndactyly release.",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-sensitive-hands-concept_23-2149535950.jpg",
              imageAlt: "Beautiful and sensitive hands concept",
              cta: {
                text: "Book consultation",
                href: "#contact"
              }
            },
            {
              label: "Reconstruction",
              title: "Tendon Transfers",
              description: "Restorative tendon and nerve transfers to re-establish function, thumb arthritis stability, and precision grip strength.",
              imageSrc: "https://img.b2bpic.net/free-photo/massage-with-four-hands-concept-healthcare-female-beauty-two-masseuses-make-double-massage-girl-woman-spa-salon_1157-44661.jpg",
              imageAlt: "The massage with four hands. Concept of healthcare and female beauty. Two masseuses make a double  massage of a girl. Woman in a spa salon.",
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
          label="Clinical distinction"
          title="Surgical excellence and precision"
          description="Fellowship-trained surgical care focused on delicate hand, wrist, and upper limb reconstruction."
          items={[
            {
              value: "FC Orth",
              suffix: " (SA)",
              label: "Specialist qualification"
            },
            {
              value: 4,
              suffix: " languages",
              label: "Multilingual consultations"
            },
            {
              value: 3,
              suffix: " locations",
              label: "Springs & Benoni clinics"
            },
            {
              value: "HPCSA",
              suffix: " registered",
              label: "Practice number 1017888"
            }
          ]}
        />
      </div>

      <div id="testimonial-particle-road-1" data-webild-section="TestimonialParticleRoad" data-webild-section-id="TestimonialParticleRoad-1" data-section="testimonial-particle-road-1">
        <TestimonialParticleRoad
          label="Patient story"
          quote="Dr Mshuqwana restored full mobility to my hand after nerve repair. Her surgical care was thorough and reassuring."
          name="Jessica Barnes"
          role="Hand Trauma Patient"
          company="Springs Resident"
          avatarSrc="https://storage.googleapis.com/webild/users/user_3MywIX0FuDFkHMrkLV3FLjCphYb/uploaded-1796458186058-7oxbw2dp.jpg"
        />
      </div>

      <div id="faq-lime-accordion-1" data-webild-section="FaqLimeAccordion" data-webild-section-id="FaqLimeAccordion-1" data-section="faq-lime-accordion-1">
        <FaqLimeAccordion
          label="Support"
          title="Consultation details"
          description="Clear guidelines on bookings, medical aid coverage, and urgent referrals."
          contactLabel="Direct inquiries"
          contactTitle="Have additional clinical or booking questions?"
          contactButton={{
            text: "Book consultation",
            href: "#contact"
          }}
          items={[
            {
              title: "Which medical aids and funding options are accepted?",
              description: "All medical aids, private paying patients, and COIDA injury-on-duty cases are accepted."
            },
            {
              title: "Do I need a doctor's referral to book a consultation?",
              description: "Self-referrals are welcome. Professional medical referrals are accepted via letter or phone call."
            },
            {
              title: "How are urgent surgical emergencies handled?",
              description: "For urgent clinical matters, healthcare practitioners and patients may contact our dedicated clinician line at 0828203423."
            },
            {
              title: "Where are practice locations and sessional rooms situated?",
              description: "Primary consultations are at Netcare N17 Hospital in Springs, with additional sessions at Netcare Sunward Park and Life Dalview Hospital."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactDarkFormCardTerminal" data-webild-section-id="ContactDarkFormCardTerminal-1" data-section="contact">
        <ContactDarkFormCardTerminal
          label="Direct Contact"
          title="Schedule your specialist consultation"
          description="Contact receptionist Faith for appointments, surgical enquiries, and medical practitioner referrals."
          itemsTitle="What happens next"
          items={[
            "Faith contacts you to confirm appointment details",
            "Bring your medical aid details and referral notes",
            "Comprehensive clinical examination in Springs"
          ]}
          note="All medical aids & COIDA accepted"
          topics={[
            "Hand & wrist trauma",
            "Nerve compression",
            "Paediatric surgery",
            "Professional referral"
          ]}
          submitText="Request Booking"
          labels={{
            name: "Full name",
            role: "Patient or Doctor",
            phone: "Phone number",
            email: "Email address",
            company: "Medical aid or Practice",
            topic: "Reason for consultation"
          }}
          placeholders={{
            name: "e.g. Jessica Barnes",
            role: "e.g. Patient or Referring GP",
            phone: "0823076522",
            email: "reception@drmshuqwana.co.za",
            company: "e.g. Discovery Health",
            topic: "Select your surgical enquiry area"
          }}
          successText="Thank you. Receptionist Faith will contact you shortly to confirm your consultation."
          sendingText="Sending request..."
          errorText="Unable to send. Please call 0113651565 directly."
        />
      </div>
    </>
  );
}
