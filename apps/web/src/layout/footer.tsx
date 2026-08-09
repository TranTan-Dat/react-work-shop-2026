import { useState } from "react";
import { Link } from "react-router";

const FOOTER_LINKS = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" }
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-white pt-12">
      <div className="mx-auto grid w-[min(1240px,calc(100%-32px))] gap-10 pb-12 lg:grid-cols-[2fr_1fr_1fr_2fr]">
        <div>
          <h2 className="mb-12 text-2xl font-bold">Furniro.</h2>
          <p className="max-w-[285px] text-muted">
            400 University Drive Suite 200 Coral Gables, FL 33134 USA
          </p>
        </div>
        <div>
          <h3 className="mb-10 text-muted">Links</h3>
          <div className="grid gap-9 font-medium">
            {FOOTER_LINKS.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-10 text-muted">Help</h3>
          <div className="grid gap-9 font-medium">
            <a href="#">Payment Options</a>
            <a href="#">Returns</a>
            <a href="#">Privacy Policies</a>
          </div>
        </div>
        <div>
          <h3 className="mb-10 text-muted">Newsletter</h3>
          <NewsletterForm />
        </div>
      </div>
      <div className="mx-auto w-[min(1240px,calc(100%-32px))] border-t border-line py-9 text-sm">
        {new Date().getFullYear()} Furniro. All rights reserved
      </div>
    </footer>
  );
}

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      className="flex gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
    >
      <label className="sr-only" htmlFor="newsletter-email">
        Email address
      </label>
      <input
        required
        className="min-w-0 flex-1 border-b border-black py-1 text-sm outline-none"
        id="newsletter-email"
        placeholder="Enter Your Email Address"
        type="email"
        value={email}
        onChange={(event) => {
          setEmail(event.target.value);
          setSubmitted(false);
        }}
      />
      <button className="border-b border-black py-1 text-sm font-medium uppercase" type="submit">
        {submitted ? "Subscribed" : "Subscribe"}
      </button>
    </form>
  );
}
