import { Container } from "../components/container";
import { ClockIcon, PhoneIcon, PinIcon } from "../components/icons";
import { ContactForm } from "../features/contact/components/contact-form";
import { FeatureBar } from "../layout/feature-bar";
import { PageBanner } from "../layout/page-banner";

const info = [
  { icon: <PinIcon />, title: "Address", lines: ["236 5th SE Avenue, New York NY10000, United States"] },
  { icon: <PhoneIcon />, title: "Phone", lines: ["Mobile: +(84) 546-6789", "Hotline: +(84) 456-6789"] },
  { icon: <ClockIcon />, title: "Working Time", lines: ["Monday-Friday: 9:00 - 22:00", "Saturday-Sunday: 9:00 - 21:00"] },
];

export function ContactPage() {
  return (
    <>
      <PageBanner title="Contact" />
      <Container className="py-[97px]" width={1240}>
        <div className="mx-auto max-w-[644px] text-center">
          <h2 className="text-4xl font-semibold leading-[54px]">Get In Touch With Us</h2>
          <p className="mt-2 text-subtle">
            For More Information About Our Product &amp; Services. Please Feel Free To Drop Us An Email. Our Staff
            Always Be There To Help You Out. Do Not Hesitate!
          </p>
        </div>

        <div className="mt-20 grid gap-12 lg:grid-cols-[393px_minmax(0,635px)] lg:justify-between lg:gap-8">
          <ul className="grid content-start gap-10 lg:px-[0px] lg:pl-[24px]">
            {info.map((item) => (
              <li className="flex gap-8" key={item.title}>
                <span className="mt-2 shrink-0">{item.icon}</span>
                <div>
                  <h3 className="text-2xl font-medium leading-9">{item.title}</h3>
                  {item.lines.map((line) => (
                    <p className="max-w-[212px]" key={line}>
                      {line}
                    </p>
                  ))}
                </div>
              </li>
            ))}
          </ul>
          <ContactForm />
        </div>
      </Container>
      <FeatureBar />
    </>
  );
}
