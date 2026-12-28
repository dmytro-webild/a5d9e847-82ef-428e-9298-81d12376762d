import HeroParticleIsland from "@/components/sections/hero/HeroParticleIsland";
import CtaParticleRock from "@/components/sections/statement/CtaParticleRock";
import ServicesFieldCards from "@/components/sections/features/ServicesFieldCards";
import PricingReadoutPlans from "@/components/sections/pricing/PricingReadoutPlans";
import GalleryFieldRail from "@/components/sections/gallery/GalleryFieldRail";
import FaqNumberedRows from "@/components/sections/faq/FaqNumberedRows";
import ContactTickForm from "@/components/sections/contact/ContactTickForm";
import LoaderSignalDot from "@/components/loaders/LoaderSignalDot";

export default function HomePage() {
  return (
    <>
      <LoaderSignalDot
        readout="0.00x NAV"
        brand="Rockby"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroParticleIsland" data-webild-section-id="HeroParticleIsland-1" data-section="hero" data-scene>
        <HeroParticleIsland
          title="A new commitment or an existing interest?"
          description="Navigate private equity interest lifecycles with precision. Trace paths from valuation to transfer."
          primaryButton={{
            text: "Discuss transfer",
            href: "#contact"
          }}
          readoutValue={-14.5}
          readoutUnit="%NAV"
          readoutCaption="Average secondary bid spread against fund NAV"
          scrollHint="Scroll to explore"
          introDelay={1.4}
        />
      </div>

      <div id="cta" data-webild-section="CtaParticleRock" data-webild-section-id="CtaParticleRock-1" data-section="cta">
        <CtaParticleRock
          title="Navigating Private Equity Transfer Decisions"
          description="Providing clarity on technology exposure, capital loss risks, and valuation paths for professional investors."
          primaryButton={{
            text: "Discuss a transfer",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Compare commitments",
            href: "#services"
          }}
        />
      </div>

      <div id="services" data-webild-section="ServicesFieldCards" data-webild-section-id="ServicesFieldCards-1" data-section="services">
        <ServicesFieldCards
          tag="Insights"
          title="Compare and Analyze"
          items={[
            {
              label: "Capital calls",
              title: "Primary Commitments",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-office-focused-white-woman-comparing-company-data-laptop-document-female-analyst_482257-136344.jpg",
              imageAlt: "In modern office focused white woman comparing company data on laptop and document female analyst",
              description: "Trace capital calls and uncalled commitments to structure liquidity."
            },
            {
              label: "Transfer steps",
              title: "Secondary Transfers",
              imageSrc: "https://img.b2bpic.net/free-photo/businessman-overlooking-cityscape_23-2151998167.jpg",
              imageAlt: "Businessman overlooking cityscape",
              description: "Identify transfer parties, fund consents, restrictions, and key closing steps."
            },
            {
              label: "Valuation date",
              title: "Net Asset Value",
              imageSrc: "https://img.b2bpic.net/free-photo/content-businesspeople-greeting-meeting-smiling-successful-indian-ceo-eyeglasses-handshaking-with-grey-haired-businesswoman-talking-looking-her-business-partnership-concept_74855-11638.jpg",
              imageAlt: "Content businesspeople greeting, meeting and smiling. Successful Indian CEO in eyeglasses handshaking with grey-haired businesswoman, talking and looking at her. Business and partnership concept",
              description: "Examine how valuation dates, fund assets, and liabilities impact NAV."
            },
            {
              label: "Pricing gap",
              title: "Transfer Pricing",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-analysing-charts-laptop-start-up-business-meeting-room_482257-5026.jpg",
              imageAlt: "Young woman analysing charts on laptop in start up business meeting room",
              description: "Separate secondary bids from NAV while accounting for legal and fund fees."
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingReadoutPlans" data-webild-section-id="PricingReadoutPlans-1" data-section="pricing">
        <PricingReadoutPlans
          tag="Advisory Scope"
          title="Structured Advisory for Secondary Transactions"
          items={[
            {
              name: "Primary Review",
              price: "Tailored",
              period: "per mandate",
              description: "Evaluation of uncalled commitments and cash call schedules.",
              features: [
                "Uncalled capital analysis",
                "Cash call projections",
                "Commitment comparison"
              ],
              button: {
                text: "Discuss a transfer",
                href: "#contact"
              }
            },
            {
              name: "Secondary Interest",
              price: "Bespoke",
              period: "per mandate",
              description: "Full transfer path mapping, NAV analysis, and seller guidance.",
              features: [
                "NAV vs bid comparison",
                "Consent requirement check",
                "Fee structure breakdown",
                "Transfer step guidance"
              ],
              button: {
                text: "Discuss a transfer",
                href: "#contact"
              }
            },
            {
              name: "NAV Valuation",
              price: "Custom",
              period: "per review",
              description: "Analysis of valuation dates, underlying assets, and liabilities.",
              features: [
                "Valuation date review",
                "Tech exposure analysis",
                "Concentration assessment",
                "Capital loss risk review"
              ],
              button: {
                text: "Discuss a transfer",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryFieldRail" data-webild-section-id="GalleryFieldRail-1" data-section="gallery" data-scene>
        <GalleryFieldRail
          tag="Market Metrics"
          title="Quantitative Benchmarks for Advisory"
          items={[
            {
              title: "Portfolio NAV Evaluations",
              readout: "€150M Volume",
              imageSrc: "https://img.b2bpic.net/free-photo/businesswoman-working-laptop-sitting-office-suit-waiting-client-preparing-documentation_1258-194476.jpg",
              imageAlt: "Businesswoman working on laptop sitting in office in suit waiting for client preparing documentation"
            },
            {
              title: "Uncalled Capital Allocations",
              readout: "€42M Capital",
              imageSrc: "https://img.b2bpic.net/free-photo/financial-figures-pc-device-display-bright-modern-office_482257-128361.jpg",
              imageAlt: "Financial figures on PC device display in bright modern office"
            },
            {
              title: "General Partner Approvals",
              readout: "98% Consents",
              imageSrc: "https://img.b2bpic.net/free-photo/business-partners-are-shaking-hands-after-establishing-new-project_482257-98080.jpg",
              imageAlt: "Business partners are shaking hands after establishing a new project"
            },
            {
              title: "Secondary Transfer Reviews",
              readout: "24 Transfers",
              imageSrc: "https://img.b2bpic.net/free-photo/thoughtful-millennial-ceo-dreaming-success_1163-5329.jpg",
              imageAlt: "Thoughtful millennial CEO dreaming of success"
            },
            {
              title: "Technology Exposure Analysis",
              readout: "65% Tech Funds",
              imageSrc: "https://img.b2bpic.net/free-photo/nobody-business-office-with-computer-instruments-desk-empty-startup-space-used-work-company-growth-with-monitor-equipment-no-people-workplace-with-decorations_482257-32187.jpg",
              imageAlt: "Nobody in business office with computer and instruments on desk. Empty startup space used to work on company growth with monitor and equipment. No people in workplace with decorations."
            },
            {
              title: "Institutional Buyer Network",
              readout: "40+ Advisers",
              imageSrc: "https://img.b2bpic.net/free-photo/entrepreneur-looking-charts-computer-screen-startup-office-smiling-businesswoman-working-reports-desk-successful-employee-red-shirt-using-desktop-pc-analyze-business-data_482257-37710.jpg",
              imageAlt: "Entrepreneur looking at charts on computer screen in startup office. Smiling businesswoman working on reports at desk. Successful employee in red shirt using desktop pc to analyze business data."
            },
            {
              title: "Average Valuation Variance",
              readout: "12% Discount",
              imageSrc: "https://img.b2bpic.net/free-photo/businesswoman-talking-man-with-digital-tablet-about-project-planning-marketing-strategy-woman-doing-teamwork-with-engineer-presentation-design-with-data-charts-computer_482257-32063.jpg",
              imageAlt: "Businesswoman talking to man with digital tablet about project planning and marketing strategy. Woman doing teamwork with engineer for presentation design with data charts on computer"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqNumberedRows" data-webild-section-id="FaqNumberedRows-1" data-section="faq">
        <FaqNumberedRows
          tag="Common Enquiries"
          title="Frequently Asked Questions"
          items={[
            {
              title: "What is the timeline for a secondary transfer?",
              description: "Timelines vary based on manager consent requirements and legal documentation cycles."
            },
            {
              title: "How is my confidentiality maintained?",
              description: "All enquiries are managed with professional discretion; document sharing occurs only upon verified interest."
            },
            {
              title: "Are there fees associated with the enquiry?",
              description: "Enquiry procedures are standard; please contact us to discuss the specifics of your transfer request."
            },
            {
              title: "How are manager consents handled during transfer?",
              description: "Transfer permissions rely on General Partner consent and fund agreement restrictions. We guide investors through approval requirements."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactTickForm" data-webild-section-id="ContactTickForm-1" data-section="contact">
        <ContactTickForm
          title="Private Equity Secondary Enquiry"
          submitText="Send enquiry"
          successText="Thank you. We will respond promptly."
          readout="48.874° N, 2.336° E"
          sendingText="Sending..."
          errorText="Submission failed. Try again."
          labels={{
            name: "Full Name",
            email: "Email Address",
            company: "Role & Organisation",
            message: "Enquiry Details"
          }}
        />
      </div>
    </>
  );
}
