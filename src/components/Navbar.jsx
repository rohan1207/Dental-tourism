import { useState, useEffect } from "react";
import { Dialog } from "@headlessui/react";
import { useLocation } from "react-router-dom";
import {
  Compass,
  MapPin,
  Route,
  Layers,
  Image,
  Gift,
  MessageCircle,
  Newspaper,
  PhoneCall,
} from "lucide-react";

const navigation = [
  
  { name: "Treatments", href: "#treatments", icon: Layers },
  { name: "Gallery", href: "#gallery", icon: Image },
  { name: "Packages", href: "#packages", icon: Gift },
  { name: "Reviews", href: "#reviews", icon: MessageCircle },
  { name: "Blog", href: "#blog", icon: Newspaper },
 
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = location.pathname === "/";
  const transparent = isHome && !scrolled;

  const linkBase =
    "relative text-[14px] font-medium px-3 py-2 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/40 group";
  const linkTheme = "text-white/75 hover:text-white";
  const underlineBase =
    "absolute bottom-1 left-0 right-0 h-[2px] origin-left transform transition-transform duration-300 ease-out";
  const underlineClass = `${underlineBase} scale-x-0 group-hover:scale-x-100 bg-emerald-400`;
  const activeUnderlineClass = `${underlineBase} scale-x-100 bg-emerald-300`;
  const ctaClasses =
    "text-white bg-emerald-500 hover:bg-emerald-400 rounded-full shadow-md shadow-emerald-900/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/40";

  const isItemActive = (item) => {
    if (item.href.startsWith("#")) {
      return location.hash === item.href;
    }
    return location.pathname === item.href;
  };

  return (
    <header className="fixed inset-x-0 top-0 z-[120]">
      <nav
        className="bg-[#041f1c]/90 bg-gradient-to-br from-emerald-700/30 via-transparent to-black/40 border border-white/5 backdrop-blur-2xl rounded-b-3xl transition-all duration-300 shadow-[0_20px_60px_rgba(2,6,4,0.65)]"
        aria-label="Global"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-3 sm:py-4 lg:py-6 flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a href="/" className="-m-1.5 p-1.5 flex items-center">
              <img
                src="/logo4.png"
                alt="Beyond Smiles"
                className={`h-10 sm:h-12 lg:h-14 w-auto object-contain ${
                  transparent ? "drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]" : ""
                }`}
              />
            </a>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex lg:hidden">
            <button
              type="button"
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-white"
              onClick={() => setMobileMenuOpen(true)}
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            </button>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex flex-1 justify-center">
            <nav className="flex items-center gap-x-4">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = isItemActive(item);
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`${linkBase} ${linkTheme} inline-flex items-center gap-2`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.name}</span>
                    <span
                      className={
                        isActive ? activeUnderlineClass : underlineClass
                      }
                    />
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Contact Number & CTA */}
          <div className="hidden lg:flex flex-shrink-0 items-center gap-4">
            <a
              href="tel:8600073706"
              className="flex items-center gap-2 text-white hover:text-emerald-200 transition-colors group"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <span className="text-base font-bold tracking-wide">
                8600073706
              </span>
            </a>
            <a
              href="#contact"
              className={`text-sm font-semibold leading-6 px-5 py-2.5 transition-colors ${ctaClasses}`}
            >
              Contact Us
            </a>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <Dialog
        as="div"
        className="lg:hidden"
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
      >
        <div className="fixed inset-0 z-[150] bg-black/60 backdrop-blur-sm" />
        <Dialog.Panel className="fixed inset-y-0 right-0 z-[160] w-full overflow-y-auto bg-gradient-to-b from-[#032019] via-[#041f1c] to-black px-6 py-6 sm:max-w-sm shadow-2xl border-l border-white/10">
          <div className="flex items-center justify-between mb-8">
            <a
              href="/"
              className="-m-1.5 p-1.5 flex items-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              <img
                src="/logo_white.png"
                alt="Beyond Smiles"
                className="h-10 w-auto object-contain"
              />
            </a>
            <button
              type="button"
              className="-m-2.5 rounded-full p-2.5 text-white hover:bg-white/10 transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="sr-only">Close menu</span>
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <div className="space-y-3">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 text-base font-semibold text-white/90 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
                >
                  <Icon className="w-5 h-5 text-emerald-300" />
                  {item.name}
                </a>
              );
            })}
          </div>

          <div className="mt-8 pt-6 border-t border-white/15 space-y-4">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-center rounded-full px-6 py-3.5 text-base font-bold bg-emerald-500 text-white hover:bg-emerald-400 shadow-lg transition-all duration-200"
            >
              Contact Us
            </a>

            <div className="space-y-3 text-sm text-white/80">
              <a
                href="tel:8600073706"
                className="flex items-center gap-3 hover:text-white transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span className="font-semibold">8600073706</span>
              </a>
              <a
                href="tel:8600073706"
                className="flex items-center gap-3 hover:text-white transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span>8600073706</span>
              </a>
              <a
                href="mailto:Dental@gmail.com"
                className="flex items-center gap-3 hover:text-white transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <span>Dental@gmail.com</span>
              </a>
            </div>
          </div>
        </Dialog.Panel>
      </Dialog>
    </header>
  );
}

