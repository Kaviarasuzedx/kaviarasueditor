import { contactLinks, safeSocialUrl } from "@/lib/contact-links";
import { ContactLogoDock } from "./ContactLogoDock";

const gmailComposeUrl = new URL("https://mail.google.com/mail/");
gmailComposeUrl.search = new URLSearchParams({ view: "cm", fs: "1", to: contactLinks.email }).toString();

const socialLinks = [
  { logo: "discord", url: safeSocialUrl(contactLinks.discord), label: "Discord profile" },
  { logo: "instagram", url: safeSocialUrl(contactLinks.instagram), label: "Instagram profile" },
  { logo: "telegram", url: contactLinks.telegram, label: "Telegram profile" },
  { logo: "gmail", url: gmailComposeUrl.href, label: "Compose email in Gmail" },
  { logo: "linkedin", url: safeSocialUrl(contactLinks.linkedin), label: "LinkedIn profile" },
  { logo: "x-black", url: safeSocialUrl(contactLinks.x), label: "X profile" },
];

const moreLinks = [
  { label: "YouTube", url: safeSocialUrl(contactLinks.youtube) },
  { label: "Fiverr", url: safeSocialUrl(contactLinks.fiverr) },
  { label: "GitHub", url: safeSocialUrl(contactLinks.github) },
].filter(({ url }) => url !== null);

export function ContactChannels() {
  return (
    <section className="mt-14 text-center sm:mt-20" aria-labelledby="contact-social-heading">
      <p className="eyebrow">Beyond the form</p>
      <h2 id="contact-social-heading" className="mt-3 font-display text-3xl font-semibold tracking-display sm:text-4xl">
        Elsewhere on the internet<span className="text-accent">.</span>
      </h2>
      <ContactLogoDock links={socialLinks} />
      {moreLinks.length > 0 && (
        <ul className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
          {moreLinks.map(({ label, url }) => (
            <li key={label}>
              <a href={url ?? undefined} className="inline-block py-2 text-secondary underline underline-offset-4 hover:text-accent">
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
