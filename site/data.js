const DISCOUNTS = [
  {
    name: "Adidas",
    category: "Footwear",
    verification: "ID.me",
    offer: "30% off full-price; 15% off outlet",
    notes: "Verify via the ID.me button in the Adidas cart."
  },
  {
    name: "ASICS",
    category: "Footwear",
    verification: "ID.me",
    offer: "25%–30% off qualifying shoes",
    notes: "ID.me login generates a single-use promo code."
  },
  {
    name: "Brooks Running",
    category: "Footwear",
    verification: "ID.me",
    offer: "25% off select styles",
    notes: "New flagship releases may be excluded for 30–60 days."
  },
  {
    name: "Clove",
    category: "Footwear",
    verification: "Badge / SheerID",
    offer: "Bundle pricing & healthcare promos",
    notes: "Wipeable, fluid-resistant shoes built for nurses."
  },
  {
    name: "Crocs",
    category: "Footwear",
    verification: "ID.me",
    offer: "15%–25% off full-price",
    notes: "Includes Crocs at Work clogs."
  },
  {
    name: "HOKA",
    category: "Footwear",
    verification: "ID.me",
    offer: "10%–20% off select styles",
    notes: "Check ID.me Shop for current eligible models."
  },
  {
    name: "New Balance",
    category: "Footwear",
    verification: "ID.me",
    offer: "15%–25% off select full-price",
    notes: "Excludes limited collaborations."
  },
  {
    name: "Nike",
    category: "Footwear",
    verification: "Badge / SheerID",
    offer: "10% off",
    notes: "Submit SheerID form for a single-use code."
  },
  {
    name: "Reebok",
    category: "Footwear",
    verification: "ID.me",
    offer: "30%–40% off full-price",
    notes: "One of the highest standing footwear discounts."
  },
  {
    name: "Saucony",
    category: "Footwear",
    verification: "ID.me",
    offer: "20% off",
    notes: "Good option for wide-toe-box shift runners."
  },
  {
    name: "FIGS",
    category: "Scrubs",
    verification: "ID.me",
    offer: "15% off full-price",
    notes: "Excludes limited drops and gift cards."
  },
  {
    name: "Jaanuu",
    category: "Scrubs",
    verification: "ID.me",
    offer: "15%–20% off",
    notes: "Applies to scrubs and lab coats."
  },
  {
    name: "Carhartt",
    category: "Scrubs",
    verification: "ID.me",
    offer: "15%–25% off",
    notes: "Covers Carhartt scrubs and heavy-duty outerwear."
  },
  {
    name: "Lululemon",
    category: "Scrubs",
    verification: "Badge / SheerID",
    offer: "15%–25% off",
    notes: "Verify in-store with badge or online via SheerID."
  },
  {
    name: "Under Armour",
    category: "Scrubs",
    verification: "ID.me",
    offer: "20% off",
    notes: "Applies to base layers, socks, and athletic wear."
  },
  {
    name: "Uniform Advantage",
    category: "Scrubs",
    verification: "Badge / SheerID",
    offer: "10%–20% off",
    notes: "Show physical hospital badge at in-store register."
  },
  {
    name: "Avis / Budget",
    category: "Travel",
    verification: "ID.me",
    offer: "Up to 25%–35% off base rates",
    notes: "Book via healthcare portal; carry badge at pickup."
  },
  {
    name: "Caesar's Rewards",
    category: "Travel",
    verification: "ID.me",
    offer: "Salute tier perks & room discounts",
    notes: "Link ID.me to your Caesar's Rewards account."
  },
  {
    name: "Hotels.com / Expedia",
    category: "Travel",
    verification: "ID.me",
    offer: "8%–10% off select hotels",
    notes: "Look for Healthcare Worker member pricing."
  },
  {
    name: "AT&T",
    category: "Travel",
    verification: "ID.me",
    offer: "25% off eligible unlimited plans",
    notes: "Nurses qualify for FirstNet/healthcare wireless tiers."
  },
  {
    name: "Verizon",
    category: "Travel",
    verification: "ID.me",
    offer: "$10/line/mo (up to $25/mo)",
    notes: "Re-verify periodically if you change employers."
  },
  {
    name: "Samsung",
    category: "Software",
    verification: "ID.me",
    offer: "Up to 30% off phones & tablets",
    notes: "Healthcare Workers Offers Program."
  },
  {
    name: "Apple Education",
    category: "Software",
    verification: ".edu / .org Email",
    offer: "$100–$150 off Macs & iPads",
    notes: "Available to nursing students and faculty with .edu."
  },
  {
    name: "Microsoft 365",
    category: "Software",
    verification: ".edu / .org Email",
    offer: "Free or heavily discounted",
    notes: "Includes Word, Excel, PowerPoint, and OneDrive."
  },
  {
    name: "Adobe Creative Cloud",
    category: "Software",
    verification: ".edu / .org Email",
    offer: "60%+ off",
    notes: "Requires active .edu email address."
  },
  {
    name: "GitHub Student Pack",
    category: "Software",
    verification: ".edu / .org Email",
    offer: "Free dev tools & cloud credits",
    notes: "Great for nurses learning coding or AI tools."
  },
  {
    name: "Notion",
    category: "Software",
    verification: ".edu / .org Email",
    offer: "Free Plus plan",
    notes: "Useful for shift schedules, study notes, and life admin."
  },
  {
    name: "Headspace / Calm",
    category: "Software",
    verification: "Badge / SheerID",
    offer: "Free or discounted subscription",
    notes: "Check the dedicated healthcare worker landing page."
  },
  {
    name: "CDC TRAIN",
    category: "CEUs",
    verification: ".edu / .org Email",
    offer: "100% free accredited CEUs",
    notes: "Free account; infection control & public health courses."
  },
  {
    name: "FEMA Independent Study",
    category: "CEUs",
    verification: ".edu / .org Email",
    offer: "100% free CEUs & certs",
    notes: "Incident Command System (ICS) courses."
  },
  {
    name: "UpToDate / Lexicomp",
    category: "CEUs",
    verification: ".edu / .org Email",
    offer: "Free institutional access",
    notes: "Log in on-site with .org email to link mobile app."
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { DISCOUNTS };
}
