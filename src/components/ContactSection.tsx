import {
  ArrowUpRight,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { getActiveContacts, type ContactPlatform } from '../lib/validation';
import type { ContactLinks } from '../types/portfolio';
import { PatternBg } from './PatternBg';

interface ContactSectionProps {
  contacts: ContactLinks;
}

function ContactIcon({ platform }: { platform: ContactPlatform }) {
  switch (platform) {
    case 'email':
      return <Mail className="h-5 w-5" aria-hidden="true" />;
    case 'github':
      return <Github className="h-5 w-5" aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className="h-5 w-5" aria-hidden="true" />;
    case 'instagram':
      return <Instagram className="h-5 w-5" aria-hidden="true" />;
    case 'whatsapp':
      return <MessageCircle className="h-5 w-5" aria-hidden="true" />;
  }
}

export function ContactSection({ contacts }: ContactSectionProps) {
  const activeContacts = getActiveContacts(contacts);

  return (
    <section
      id="Contact"
      className="relative overflow-hidden bg-cream pt-10 pb-24 text-sage-900 lg:pt-16 lg:pb-28"
    >
      <PatternBg tone="light" variant="stripes" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-72 rotate-12 rounded-[3.5rem] bg-sage-200/50 blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-2xl font-bold text-sage-800">Open to collaboration</p>
          <h2 className="mt-1 font-display text-4xl font-bold tracking-tight text-sage-800 sm:text-5xl">
            Contact Me
          </h2>
          <p className="mt-3 text-base font-medium text-sage-600 [text-wrap:balance]">
            Reach out for web development collaborations, projects, or a quick conversation.
          </p>
        </div>

        {activeContacts.length === 0 ? (
          <div className="mx-auto mt-12 max-w-xl rounded-[2rem] border-2 border-dashed border-sage-200 bg-white/85 px-8 py-12 text-center shadow-cute">
            <p className="font-display text-lg font-bold text-sage-800">
              Contact details coming soon
            </p>
            <p className="mt-2 text-sm text-sage-600">
              Social profiles and email details will appear here once published.
            </p>
          </div>
        ) : (
          <div className="relative mx-auto mt-12 max-w-xl rounded-[2rem] border-2 border-sage-100 bg-white/90 p-7 shadow-cute-lg sm:p-9">
            <h3 className="font-display text-lg font-bold text-sage-800">Get in touch</h3>
            <ul className="mt-4 divide-y-2 divide-dashed divide-sage-100">
              {activeContacts.map((item) => {
                const isExternal = item.platform !== 'email';
                return (
                  <li key={item.platform}>
                    <a
                      href={item.href}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className="group flex min-h-16 items-center justify-between gap-4 py-3.5 transition-colors hover:text-sage-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-500"
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        <div className="flex h-11 w-11 shrink-0 -rotate-3 items-center justify-center rounded-2xl bg-sage-500 text-white shadow-cute transition-all duration-200 group-hover:rotate-3 group-hover:bg-sage-600">
                          <ContactIcon platform={item.platform} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-sage-800 transition-colors group-hover:text-sage-600">
                            {item.label}
                          </p>
                          <p className="truncate text-sm text-sage-600">{item.displayValue}</p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-sage-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sage-600"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
