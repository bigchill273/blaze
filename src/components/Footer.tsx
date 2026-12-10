import { RESTAURANT_INFO } from '../data/blazeMenu';
import type { PageRoute } from '../utils/menuUtils';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#111315] text-white">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-white mb-2.5">
              Location
            </h3>
            <p className="text-[#B8BEB9] leading-relaxed">
              {RESTAURANT_INFO.address}
              <br />
              {RESTAURANT_INFO.city}
            </p>
            <p className="text-xs text-[#8D9490] mt-2">{RESTAURANT_INFO.hours}</p>
          </div>

          <div>
            <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-white mb-2.5">
              Explore
            </h3>
            <ul className="space-y-1.5 text-[#B8BEB9]">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', 'home');
                  }}
                  className="hover:text-[#F0B443] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#specials"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', 'specials');
                  }}
                  className="hover:text-[#F0B443] transition-colors"
                >
                  House Specials
                </a>
              </li>
              <li>
                <a
                  href="#menu-page"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('menu');
                  }}
                  className="hover:text-[#F0B443] transition-colors"
                >
                  Full Menu
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', 'about');
                  }}
                  className="hover:text-[#F0B443] transition-colors"
                >
                  About &amp; Guest Voices
                </a>
              </li>
              <li>
                <a
                  href="#visit"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home', 'visit');
                  }}
                  className="hover:text-[#F0B443] transition-colors"
                >
                  Visit &amp; Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-white mb-2.5">
              Contact Info
            </h3>
            <ul className="space-y-1.5 text-[#B8BEB9]">
              {RESTAURANT_INFO.phones.map((phone) => (
                <li key={phone.href}>
                  <a
                    href={phone.href}
                    className="hover:text-[#F0B443] transition-colors tabular-nums"
                  >
                    {phone.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-white mb-2.5">
              Follow Blaze Addis
            </h3>
            <a
              href={RESTAURANT_INFO.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#B8BEB9] hover:text-[#F0B443] transition-colors"
            >
              <span>TikTok {RESTAURANT_INFO.tiktok.handle}</span>
            </a>
          </div>
        </div>

        <div className="mt-9 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#8D9490]">
          <p>© {new Date().getFullYear()} Blaze Addis — Restaurant, Cafe &amp; Bakery</p>
          <p>ብሌዝ አዲስ · Addis Ababa</p>
        </div>
      </div>
    </footer>
  );
}
