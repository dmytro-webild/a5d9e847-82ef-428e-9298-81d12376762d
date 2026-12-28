import { Outlet } from "react-router-dom";
import NavbarHudBar from "@/components/navbars/NavbarHudBar";
import FooterFieldWordmark from "@/components/sections/footer/FooterFieldWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-particles="finance" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHudBar
          brand="Rockby"
          navItems={[
            {
              name: "Compare",
              href: "#services"
            },
            {
              name: "Advisory",
              href: "#contact"
            },
            {
              name: "Valuation",
              href: "#pricing"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Discuss a transfer",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-particles="finance" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterFieldWordmark
          brand="Rockby"
          offices={[
            "94 Rue de la Victoire, 75009 Paris",
            "Paris, France"
          ]}
          columns={[
            {
              title: "Advisory",
              links: [
                {
                  text: "Primary Commitments",
                  href: "#services"
                },
                {
                  text: "Secondary Transfers",
                  href: "#services"
                },
                {
                  text: "NAV Analysis",
                  href: "#services"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About Rockby",
                  href: "#contact"
                },
                {
                  text: "Manager Selection",
                  href: "#contact"
                },
                {
                  text: "Client Testimonials",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Resources",
              links: [
                {
                  text: "Market Insights",
                  href: "#gallery"
                },
                {
                  text: "Frequently Asked Questions",
                  href: "#faq"
                },
                {
                  text: "Regulatory Disclosures",
                  href: "#hero"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "Discuss a Transfer",
                  href: "#contact"
                },
                {
                  text: "support@rockby.eu",
                  href: "mailto:support@rockby.eu"
                },
                {
                  text: "+33 687779409",
                  href: "tel:+33687779409"
                }
              ]
            }
          ]}
          copyright="© 2026 Rockby. All rights reserved."
          backToTop="Back to top"
          imageSrc="https://img.b2bpic.net/free-photo/silhouette-businessman-enjoying-view_1098-613.jpg"
          imageAlt="Businessman overlooking modern executive workplace"
          ariaLabel="Rockby website footer"
        />
      </footer>
    </div>
  );
}
