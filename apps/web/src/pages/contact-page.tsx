import { ContactForm } from "../components/contact-form";
import { FeatureHighlights } from "../layout/feature-highlights";
import { PageBanner } from "../layout/page-banner";

export function ContactPage() {
  return (
    <>
      <PageBanner backgroundImage="/images/common/banner-shelf.jpg" title="Contact" />

      <section className="py-16">
        <div className="mx-auto w-[min(1058px,calc(100%-32px))]">
          <div className="mx-auto mb-16 max-w-[644px] text-center">
            <h2 className="text-4xl font-semibold text-dark">Get In Touch With Us</h2>
            <p className="mt-4 text-muted">
              For More Information About Our Product &amp; Services. Please Feel Free To Drop Us
              An Email. Our Staff Always Be There To Help You Out. Do Not Hesitate!
            </p>
          </div>

          <div className="grid gap-14 lg:grid-cols-[393px_1fr]">
            <aside className="grid content-start gap-10 px-8">
              <div>
                <h3 className="text-2xl font-medium text-dark">Address</h3>
                <p className="mt-2 text-muted">
                  236 5th SE Avenue, New York NY10000, United States
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-medium text-dark">Phone</h3>
                <p className="mt-2 text-muted">
                  Mobile: +(84) 546-6789
                  <br />
                  Hotline: +(84) 456-6789
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-medium text-dark">Working Time</h3>
                <p className="mt-2 text-muted">
                  Monday-Friday: 9:00 - 22:00
                  <br />
                  Saturday-Sunday: 9:00 - 21:00
                </p>
              </div>
            </aside>

            <ContactForm />
          </div>
        </div>
      </section>

      <FeatureHighlights />
    </>
  );
}
