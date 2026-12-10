import { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  MapPin,
  Phone,
} from 'lucide-react';
import { motion } from 'motion/react';
import { RESTAURANT_INFO } from '../data/blazeMenu';

const EASE = [0.16, 1, 0.3, 1] as const;

export function VisitSection() {
  const [copiedAddress, setCopiedAddress] = useState(false);

  async function handleCopyAddress() {
    const fullAddress = `${RESTAURANT_INFO.address}, ${RESTAURANT_INFO.city}`;
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 1800);
    } catch {
      setCopiedAddress(true);
      window.setTimeout(() => setCopiedAddress(false), 1800);
    }
  }

  return (
    <section id="visit" className="py-16 bg-[#FAF9F6]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="mb-8"
        >
          <p className="text-xs font-semibold text-[#E0441F] tracking-wide">
            Location &amp; Contact Details
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-semibold text-[#141618] mt-1 text-balance">
            Visit Blaze Addis in Megenagna
          </h2>
          <p className="text-sm text-[#4A524E] mt-1.5 max-w-xl">
            Drop in for morning coffee and warm croissants, enjoy lunch with colleagues, or book
            our 60+ guest lounge for birthdays and family feasts.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.42, ease: EASE }}
          className="w-full bg-white rounded-2xl border border-[#141618]/10 p-6 sm:p-8 shadow-xs"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Address, Hours & Direct Phones */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#545C58] mb-1.5">
                  <MapPin className="h-4 w-4 text-[#E0441F]" aria-hidden="true" />
                  <span>Street &amp; Neighborhood</span>
                </div>
                <p className="font-[family-name:var(--font-display)] text-lg sm:text-2xl font-semibold text-[#141618] leading-snug">
                  {RESTAURANT_INFO.address}
                </p>
                <p className="text-sm text-[#4A524E] mt-1">{RESTAURANT_INFO.city}</p>

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#141618]/15 bg-[#FAF9F6] hover:border-[#141618] text-xs font-medium text-[#141618] transition-colors cursor-pointer"
                  >
                    {copiedAddress ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                        <span>Address Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#141618]/10">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#545C58] mb-1.5">
                    <Clock className="h-4 w-4 text-[#E0441F]" aria-hidden="true" />
                    <span>Opening Hours</span>
                  </div>
                  <p className="text-sm font-semibold text-[#141618]">{RESTAURANT_INFO.hours}</p>
                  <p className="text-xs text-[#545C58] mt-1 leading-relaxed">
                    Morning breakfast &amp; fresh bakery open at 7:00 AM daily.
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#545C58] mb-1.5">
                    <Phone className="h-4 w-4 text-[#E0441F]" aria-hidden="true" />
                    <span>Direct Phone Lines</span>
                  </div>
                  <ul className="space-y-1.5">
                    {RESTAURANT_INFO.phones.map((phone) => (
                      <li key={phone.href}>
                        <a
                          href={phone.href}
                          className="text-sm font-semibold text-[#141618] hover:text-[#E0441F] transition-colors tabular-nums"
                        >
                          {phone.display}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-[#545C58] mt-1.5">
                    TikTok:{' '}
                    <a
                      href={RESTAURANT_INFO.tiktok.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#E0441F] hover:underline"
                    >
                      {RESTAURANT_INFO.tiktok.handle}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Clean Architectural Landmark Diagram */}
            <div className="lg:col-span-6 rounded-xl bg-[#FAF9F6] border border-[#141618]/10 p-4 sm:p-5">
              <div className="flex items-center justify-between text-xs mb-3">
                <span className="font-semibold text-[#141618]">Megenagna Landmark Guide</span>
                <span className="text-[#545C58]">24 Kebele · Addis Ababa</span>
              </div>
              <svg
                viewBox="0 0 460 150"
                className="w-full h-auto rounded-lg"
                role="img"
                aria-label="Neighborhood guide showing Blaze Addis at 24 Kebele near New Adey Ababa Stadium and Megenagna Square"
              >
                <rect width="460" height="150" rx="10" className="fill-[#EDEAE2]" />
                <path
                  d="M0 75 H460 M140 0 V150 M310 0 V150"
                  className="stroke-white"
                  strokeWidth="12"
                />
                <circle
                  cx="140"
                  cy="75"
                  r="18"
                  className="fill-[#EDEAE2] stroke-white"
                  strokeWidth="8"
                />
                <text
                  x="140"
                  y="34"
                  textAnchor="middle"
                  className="fill-[#545C58] text-[10px] font-medium"
                >
                  Megenagna Sq.
                </text>
                <rect x="336" y="24" width="96" height="38" rx="8" className="fill-[#DCD7CB]" />
                <text
                  x="384"
                  y="41"
                  textAnchor="middle"
                  className="fill-[#2E3431] text-[9px] font-semibold"
                >
                  New Adey Ababa
                </text>
                <text
                  x="384"
                  y="52"
                  textAnchor="middle"
                  className="fill-[#545C58] text-[8px]"
                >
                  Stadium
                </text>
                <circle cx="242" cy="75" r="14" className="fill-[#E0441F]" />
                <circle cx="242" cy="75" r="5" className="fill-white" />
                <rect x="176" y="98" width="132" height="26" rx="6" className="fill-[#141618]" />
                <text
                  x="242"
                  y="115"
                  textAnchor="middle"
                  className="fill-white text-[10px] font-semibold"
                >
                  Blaze Addis · 24 Kebele
                </text>
              </svg>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
