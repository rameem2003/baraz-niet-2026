import { BadgeCheck, Truck } from "lucide-react";
import Container from "../common/Container";

const footerLinks = [
  {
    title: "BRANDS",
    links: ["Apple", "Sony", "Google Pixel", "Samsung", "Nothing"],
  },
  {
    title: "CATEGORIES",
    links: [
      "Flagship Phones",
      "Smartwatches",
      "Consoles & Rig",
      "Acoustics & Audio",
      "Accessories",
    ],
  },
  {
    title: "CUSTOMER SUPPORT",
    links: [
      "Warranty Claims",
      "Order Tracking",
      "Device Diagnostic",
      "Store Locations",
    ],
  },
  {
    title: "POLICIES",
    links: [
      "Return & Refund",
      "Terms of Service",
      "Privacy Protocol",
      "Security Audit",
    ],
  },
];

export default function Footer() {
  const handleSubscribe = (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email");

    console.log("Subscribed:", email);
  };

  return (
    <footer className="bg-[#0e0e10] text-[#c4c1c6] px-[38px] pt-16">
      {/* Main Footer */}
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2.15fr_1fr_1fr_1fr_1fr] gap-x-12 gap-y-10 pb-16">
          {/* Brand & Newsletter */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className=" mb-4">
              <h1 className=" text-white font-bold text-4xl">Baraz</h1>
            </div>

            <p className="text-lg leading-[1.45] mb-6 max-w-[590px]">
              High-performance technical gadgets, flagships, and avant-garde
              electronics engineered for uncompromising digital precision.
            </p>

            <form onSubmit={handleSubscribe}>
              <label
                htmlFor="footer-email"
                className="block text-sm font-bold tracking-wide text-[#d9b6b4] mb-1"
              >
                STAY SYNCED
              </label>

              <div className="flex w-full">
                <input
                  id="footer-email"
                  name="email"
                  type="email"
                  required
                  placeholder="Enter your terminal email..."
                  className="flex-1 min-w-0 h-[42px] px-3.5 bg-[#1e1e20] border border-[#414043] outline-none text-white text-base focus:border-[#ff5353]"
                />

                <button
                  type="submit"
                  className="h-[42px] px-6 bg-[#ff5353] hover:bg-[#ff7070] text-[#270d0d] font-extrabold text-sm tracking-wide transition-colors"
                >
                  SUBSCRIBE
                </button>
              </div>
            </form>
          </div>

          {/* Footer Navigation */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="text-[#dedadd] text-base font-bold mb-3.5">
                {section.title}
              </h3>

              <ul className="space-y-1.5">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-lg text-[#c4c1c6] hover:text-[#ff6868] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Footer */}
        <div className="min-h-[77px] border-t border-[#414043] flex flex-col md:flex-row items-start md:items-center justify-between gap-5 py-5">
          <p className="text-sm font-bold tracking-[1.2px]">
            © 2025 Puzzle Electronics Ltd. All rights reserved.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-7">
            <div className="flex items-center gap-2.5 text-sm font-bold tracking-wide whitespace-nowrap">
              <BadgeCheck
                size={20}
                className="text-[#f59b98]"
                strokeWidth={2.5}
              />
              <span>Official Hardware Warranty</span>
            </div>

            <div className="flex items-center gap-2.5 text-sm font-bold tracking-wide whitespace-nowrap">
              <Truck size={21} className="text-[#f59b98]" strokeWidth={2.5} />
              <span>Global Verified Transit</span>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
