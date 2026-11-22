import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import { routes } from "../app/config";
import { Container } from "../components/container";

const links = [
  { label: "Home", to: routes.home },
  { label: "Shop", to: routes.shop },
  { label: "About", to: routes.about },
  { label: "Contact", to: routes.contact },
];

const help = ["Payment Options", "Returns", "Privacy Policies"];

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubscribed(true);
  }

  return (
    <footer className="border-t border-black/17 bg-white pt-12">
      <Container className="grid gap-10 pb-12 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.4fr]">
        <div>
          <h2 className="mb-10 text-2xl font-bold">Funiro.</h2>
          <p className="max-w-[285px] text-subtle">
            400 University Drive Suite 200 Coral Gables, FL 33134 USA
          </p>
        </div>

        <nav aria-label="Footer links">
          <h3 className="mb-10 font-medium text-subtle">Links</h3>
          <ul className="grid gap-[46px] font-medium">
            {links.map((link) => (
              <li key={link.to}>
                <Link className="hover:text-brand" to={link.to}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="mb-10 font-medium text-subtle">Help</h3>
          <ul className="grid gap-[46px] font-medium">
            {help.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-10 font-medium text-subtle">Newsletter</h3>
          {subscribed ? (
            <p className="text-sm text-fresh" role="status">
              Thanks for subscribing!
            </p>
          ) : (
            <form className="flex items-end gap-3" onSubmit={handleSubmit}>
              <input
                aria-label="Newsletter email"
                className="min-w-0 flex-1 border-b border-black pb-0.5 text-sm outline-none placeholder:text-subtle"
                placeholder="Enter Your Email Address"
                required
                type="email"
              />
              <button
                className="border-b border-black pb-0.5 text-sm font-medium uppercase"
                type="submit"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </Container>

      <Container>
        <p className="border-t border-line py-9">2023 furino. All rights reverved</p>
      </Container>
    </footer>
  );
}
