import React, { useEffect, useState } from "react";
import {
  BadgeCheck,
  Clock3,
  FileUp,
  Layers3,
  MapPin,
  Printer,
  Sparkles,
 
} from "lucide-react";
import Client from "./components/Client";
import FloatingContact from "./components/FloatingContact";
import TrustSection from "./components/TrustSection";
import { phoneNumber } from "./components/contact";
import BenefitsSection from "./components/BenefitsSection/BenefitsSection";
import GallerySection from "./components/GallerySection/GallerySection";
import HeroSection from "./components/Herosection/HeroSection";
import QuickContact from "./components/QuickContact/QuickContact";
import QuoteSection from "./components/QuoteSection/QuoteSection";
import ServiceAreaSection from "./components/ServiceAreaSection/ServiceAreaSection";
import ServicesSection from "./components/ServicesSection/ServicesSection";
import SiteFooter from "./components/SiteFooter/SiteFooter";
import SiteHeader from "./components/SiteHeader/SiteHeader";
import WorkShowcaseSection from "./components/WorkShowcaseSection/WorkShowcaseSection";

const whatsappLink = `https://wa.me/${phoneNumber}`;
const address =
  "113, Ramachandrapura Main Rd, Beside Halli Thota, Vidyaranyapura, Bengaluru, Karnataka 560097";

const services = [
    {
    name: "Offset Printing",
    category: "Multicolor Printing",
    description: "High-quality offset printing for a range of products and materials.",
    image: "/services/offset%20Printing.png",
    imageAlt: "High-quality offset printing for business materials",
    icon: Printer,
  },
       {
    name: "Digital Printing",
    category: "Multicolor Printing",
    description: "High-quality digital printing for a range of products and materials.",
    image: "/services/Digital printing.png",
    imageAlt: "High-quality digital printing for business materials",
    icon: Printer,
  },
      {
    name: "Flex Printing",
    category: "Multicolor Printing",
    description: "High-quality flex printing for a range of products and materials.",
    image: "/services/flex printing.png",
    imageAlt: "High-quality flex printing for business materials",
    icon: Printer,
  },
       {
    name: "Rollup Standy",
    category: "Multicolor Printing",
    description: "High-quality rollup standy printing for a range of products and materials.",
    image: "/services/Roll up Standy.png",
    imageAlt: "High-quality rollup standy printing for business materials",
    icon: Printer,
  },

  {
    name: "ID Cards",
    category: "ID Cards",
    description: "Professional staff, student, visitor and event ID cards.",
    image: "/services/ID%20Cards.png",
    imageAlt: "Printed identity cards for staff, students and visitors",
    icon: BadgeCheck,
  },
  {
    name: "Lanyards",
    category: "ID Cards",
    description: "Branded lanyards for teams, conferences and campus events.",
    image: "/services/Lanyards.png",
    imageAlt: "Custom printed lanyards for ID cards and events",
    icon: BadgeCheck,
  },
  {
    name: "ID Badge Holders",
    category: "ID Cards",
    description: "Branded badge holders for teams, conferences and campus events.",
    image: "/services/ID%20Badge%20Holders.png",
    imageAlt: "Custom printed ID badge holders for events and conferences",
    icon: BadgeCheck,
  },
  {
    name: "Events ID Cards",
    category: "ID Cards",
    description: "Branded badge holders for events and conferences.",
    image: "/services/Events ID Badge.png",
    imageAlt: "Custom printed ID badge holders for events and conferences",
    icon: BadgeCheck,
  },
  {
    name: "Brochures",
    category: "Professional Printing",
    description: "Tell your brand story with polished folded or multi-page brochures.",
    image: "/services/Brochures.png",
    imageAlt: "Custom company brochures in a premium printed finish",
    icon: Sparkles,
  },
  {
    name: "Leaflets",
    category: "Professional Printing",
    description: "Full-color leaflets to promote products, offers and local events.",
    image: "/services/Leaflets.png",
    imageAlt: "Printed promotional leaflets for businesses",
    icon: FileUp,
  },
  {
    name: "Visiting Cards",
    category: "Professional Printing",
    description: "Make a memorable first impression with custom business cards and finishes.",
    image: "/services/Visiting%20Cards.png",
    imageAlt: "Premium printed visiting cards for a range of businesses",
    icon: Sparkles,
  },
  {
    name: "Letterheads",
    category: "Professional Printing",
    description: "Branded letterheads for consistent business communication.",
    image: "/services/Letterhead.jpg",
    imageAlt: "Custom branded company letterheads",
    icon: Printer,
  },
  {
    name: "Bill Books",
    category: "Professional Printing",
    description: "Custom invoice, receipt and order books printed with your business details.",
    image: "/services/Bill%20Books.png",
    imageAlt: "Personalized invoice, receipt and order books",
    icon: Printer,
  },
  {
    name: "Envelopes",
    category: "Professional Printing",
    description: "Custom printed envelopes with your business name and branding.",
    image: "/services/Envlops.png",
    imageAlt: "Custom branded printed envelopes",
    icon: Printer,
  },
 
  {
    name: "Invitations",
    category: "Professional Printing",
    description: "Personalized invitations for weddings, celebrations and special events.",
    image: "/services/Invitations.png",
    imageAlt: "Printed invitations for weddings and celebrations",
    icon: Sparkles,
  },
  {
    name: "Flyer Printing",
    category: "Professional Printing",
    description: "Full-color flyers to promote your business, products and offers.",
    image: "/services/Flyer%20Printing.webp",
    imageAlt: "Printed promotional flyers for businesses and events",
    icon: FileUp,
  },

  {
    name: "Pamphlets",
    category: "Professional Printing",
    description: "Easy-to-distribute pamphlets for promotions and business information.",
    image: "/services/Pamphlets.png",
    imageAlt: "Printed pamphlets for promotions and business information",
    icon: FileUp,
  },

  {
    name: "Journals",
    category: "Professional Printing",
    description: "Custom notebooks and journals with covers that represent your brand.",
    image: "/services/Journals.png",
    imageAlt: "Custom printed journals and notebooks",
    icon: Layers3,
  },
  {
    name: "Calendars",
    category: "Professional Printing",
    description: "Custom notebooks and journals with covers that represent your brand.",
    image: "/services/Desk Calendars.png",
    imageAlt: "Custom printed journals and notebooks",
    icon: Layers3,
  },
  {
    name: "Hospital File Folder PVC and Board",
    category: "Professional Printing",
    description: "Durable PVC and board file folders for hospitals and healthcare providers.",
    image: "/services/Hospital%20File%20folder%20PVC%20and%20Board.png",
    imageAlt: "Printed hospital file folders made from PVC and board",
    icon: FileUp,
  },
  {
    name: "Dangler",
    category: "Events",
    description: "Custom printed danglers for retail displays and promotions.",
    image: "/services/Dangler.png",
    imageAlt: "Custom printed danglers for retail displays",
    icon: Sparkles,
  },
  {
    name: "Hanging Dangler",
    category: "Events",
    description: "Hanging printed danglers to highlight promotions and event displays.",
    image: "/services/Hanging-Danglerr.jpg",
    imageAlt: "Printed hanging dangler for a promotional display",
  },
  {
    name: "Mug Printing",
    category: "Events",
    description: "Personalized printed mugs for gifts, events and brand merchandise.",
    image: "/services/Mug%20Printing.png",
    imageAlt: "Personalized printed mugs with colorful designs",
    icon: Sparkles,
  },
  {
    name: "Table Tent Card",
    category: "Events",
    description: "Printed table tent cards for menus, promotions and event information.",
    image: "/services/Table_Tent%20%20card.jpg",
    imageAlt: "Printed table tent card for a business or event",
  },
  
  {
    name: "Cheese Box / Burger Box",
    category: "Packing",
    description: "Custom printed Cheese Box/Burger Box boxes that make every delivery memorable.",
    image: "/services/Cheesecake Boxes.png",
    imageAlt: "Custom printed Cheese Box/Burger Box boxes for retail products",
    icon: Layers3,
  },
  {
    name: "Matafebox",
    category: "Packing",
    description: "Custom printed Matafebox boxes that make every delivery memorable.",
    image: "/services/matafebox.png",
    imageAlt: "Custom printed Matafebox boxes for retail products",
    icon: Layers3,
  },
   {
    name: "Burger Box",
    category: "Packing",
    description: "Custom printed burger boxes for takeaway and food service.",
    image: "/services/Burger%20box.png",
    imageAlt: "Printed packaging box for burgers",
    icon: Layers3,
  },
  {
    name: "Packing Boxes",
    category: "Packing",
    description: "Custom printed packaging boxes that make every delivery memorable.",
    image: "/services/Packing%20Boxes.png",
    imageAlt: "Custom printed packaging boxes for retail products",
    icon: Layers3,
  },
  {
    name: "Cake Box",
    category: "Packing",
    description: "Custom printed cake boxes for bakeries, celebrations and takeaway.",
    image: "/services/Cake%20Box.png",
    imageAlt: "Printed packaging box for cakes",
    icon: Layers3,
  },
  {
    name: "Corrugated Boxes",
    category: "Packing",
    description: "Durable corrugated boxes for product packaging and shipping.",
    image: "/services/Corrugated%20Boxes.jpg",
    imageAlt: "Corrugated cardboard boxes for packaging and shipping",
    icon: Layers3,
  },
  {
    name: "Corrugated Boxes 2",
    category: "Packing",
    description: "Corrugated packaging boxes for protecting and shipping products.",
    image: "/services/Corrugated%20Boxes%202.jpg",
    imageAlt: "Corrugated boxes for product packaging",
    icon: Layers3,
  },
  {
    name: "Corrugated Carton Box",
    category: "Packing",
    description: "Custom carton boxes made for reliable product packaging and delivery.",
    image: "/services/Corrugated%20Carton%20box.png",
    imageAlt: "Corrugated carton box for product packaging",
    icon: Layers3,
  },
    {
    name: "3D Boards",
      category: "Sign Boards",
    description: "Custom 3D boards for signage, displays and promotional use.",
    image: "/services/3D Boards.png",
    imageAlt: "3D board for signage or promotional use",
    icon: Layers3,
  },
    {
    name: "3D Company Name Boards",
      category: "Sign Boards",
    description: "Custom 3D boards for signage, displays and promotional use.",
    image: "/services/3d Company Name borad.png",
    imageAlt: "3D board for signage or promotional use",
    icon: Layers3,
  },
     {
      name: "2D Acrylic Sign Boards",
      category: "Sign Boards",
      description: "Custom 2D acrylic sign boards for businesses and promotional displays.",
    image: "/services/2d-acrylic-sign-board.jpg",
      imageAlt: "Custom 2D acrylic sign board",
    icon: Layers3,
  },
       {
    name: "Display Boards",
      category: "Sign Boards",
    description: "Custom display boards for signage, presentations and promotional use.",
    image: "/services/Display Board.png",
    imageAlt: "Display board for signage or promotional use",
    icon: Layers3,
  },
       {
    name: "Company Name Boards",
    category: "Sign Boards",
    description: "Custom company name boards for signage, presentations and promotional use.",
    image: "/services/Company Name Board.png",
    imageAlt: "Company name board for signage or promotional use",
    icon: Layers3,
  },
       {
    name: "Iron Stand (Folding Type)",
    category: "Sign Boards",
    description: "Custom iron stands for signage, presentations and promotional use.",
    image: "/services/Irons standy Fold.png",
    imageAlt: "Iron stand for signage or promotional use",
    icon: Layers3,
  },
       {
    name: "Iron Poster Stand",
    category: "Sign Boards",
    description: "Custom iron stands for signage, presentations and promotional use.",
    image: "/services/Iron Standy Banner.png",
    imageAlt: "Iron stand for signage or promotional use",
    icon: Layers3,
  },
  {
    name: "Events Rollup standy",
    category: "Sign Boards",
    description: "Printed roll up stands for weddings and functions.",
    image: "/services/Roll up standy forr Marrege and functions.png",
    imageAlt: "Printed roll up stand for a business or event",
  }
];

const usps = [
  {
    title: "Quality You Can See",
    description:
      "Get crisp prints, clear details, and professional finishes that help your business materials stand out.",
    icon: BadgeCheck,
    subtitle: "QUALITY PRINTING",
  },
  {
    title: "Express Delivery for Your Prints",
    description:
      "Plan your printing projects with clear timelines and delivery coordination based on your requirements.",
    icon: Clock3,
    subtitle: "DEPENDABLE SERVICE",

  },
  {
    title: "Customized for Your Brand",
    description:
      "Choose suitable sizes, materials, colors, and finishes for stationery, packaging, promotional products, and more.",
    icon: Layers3,
    subtitle: "FLEXIBLE PRINT SOLUTIONS",

  },
  {
    title: "Local Support",
    description:
      "Get assistance with your printing requirements from a local team serving businesses.",
    icon: MapPin,
    subtitle: "LOCAL PRINTING SUPPORT",

  },
  
];

const gallery = [
  {
    image: "https://images.pexels.com/photos/5706020/pexels-photo-5706020.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Printed business cards arranged as a branded stationery set",
  },
  {
    image: "https://images.pexels.com/photos/36682054/pexels-photo-36682054/free-photo-of-sigma-lens-brochures-on-wooden-table-display.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Printed brochures displayed on a wooden table",
  },
  {
    image: "https://images.pexels.com/photos/31447457/pexels-photo-31447457/free-photo-of-elegant-laverne-packaging-with-leopard-design.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Custom-designed retail packaging with a printed brand pattern",
  },
  {
    image: "https://images.pexels.com/photos/6620972/pexels-photo-6620972.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Business card design printed on quality card stock",
  },
  {
    image: "https://images.pexels.com/photos/39903985/pexels-photo-39903985/free-photo-of-elegant-wedding-invitation-with-floral-design.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Printed wedding invitation with an elegant floral design",
  },
  {
    image: "https://images.pexels.com/photos/3525384/pexels-photo-3525384.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Printed book covers arranged for a publishing project",
  },
  {
    image: "https://images.pexels.com/photos/33714876/pexels-photo-33714876/free-photo-of-pile-of-pexels-stickers-on-wooden-surface.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Printed stickers ready for packaging and promotional use",
  },
  {
    image: "https://images.pexels.com/photos/7653090/pexels-photo-7653090.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Printed flyers prepared for a promotional campaign",
  },
  {
    image: "https://images.pexels.com/photos/8425210/pexels-photo-8425210.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Printed restaurant menu design ready for customers",
  },
  {
    image: "https://images.pexels.com/photos/3493047/pexels-photo-3493047.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Custom printed mug made for branded merchandise",
  },
  {
    image: "https://images.pexels.com/photos/36792536/pexels-photo-36792536/free-photo-of-variety-of-jam-jars-on-wooden-shelf.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Packaged products with printed labels displayed on a shelf",
  },
  {
    image: "https://images.pexels.com/photos/18132766/pexels-photo-18132766/free-photo-of-hand-holding-small-book.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Printed booklet held open to show its finished pages",
  },
  {
    image: "https://images.pexels.com/photos/9219057/pexels-photo-9219057.jpeg?auto=compress&cs=tinysrgb&w=900",
    alt: "Print shop production setup for a customer print project",
  },
  {
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=85",
    alt: "Printed notebook and illustrated stationery",
  },
  {
    image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=900&q=85",
    alt: "Printed event graphics and display materials for a celebration",
  },
  {
    image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=900&q=85",
    alt: "Printed stationery and branded paper goods",
  },
];

const workProjects = [
  {
    title: "Everyday business bill books",
    category: "Business stationery",
    image: "/services/Bill%20Books.png",
    alt: "Custom invoice, receipt and order bill books for businesses",
  },
  {
    title: "Brand story brochures",
    category: "Marketing print",
    image: "/services/Brochures.png",
    alt: "A collection of branded brochures for business and marketing",
  },
  {
    title: "Patient files for clinics",
    category: "Healthcare print",
    image: "/services/Doctor%20Files.png",
    alt: "Custom patient files designed for healthcare clinics",
  },
  {
    title: "Staff and event ID cards",
    category: "Identity & events",
    image: "/services/ID%20Cards.png",
    alt: "Printed identity cards for staff and events",
  },
  {
    title: "Invitations for special days",
    category: "Invitations",
    image: "/services/Invitations.png",
    alt: "Printed wedding, birthday and celebration invitations",
  },
  {
    title: "Branded journals and notebooks",
    category: "Stationery",
    image: "/services/Journals.png",
    alt: "Custom hardcover and spiral journals",
  },
  {
    title: "Lanyards for teams and events",
    category: "Identity & events",
    image: "/services/Lanyards.png",
    alt: "Branded lanyards and badge holders for events",
  },
  {
    title: "Promotional leaflets",
    category: "Marketing print",
    image: "/services/Leaflets.png",
    alt: "Full-color promotional leaflets for local businesses",
  },
  {
    title: "Corporate letterheads",
    category: "Business stationery",
    image: "/services/Letterheads.png",
    alt: "Branded letterheads for professional business communication",
  },
  {
    title: "Custom printed mugs",
    category: "Brand merchandise",
    image: "/services/Mug%20Printing.png",
    alt: "Personalized printed mugs for gifting and branded merchandise",
  },
  {
    title: "Retail packaging boxes",
    category: "Packaging",
    image: "/services/Packing%20Boxes.png",
    alt: "Custom printed boxes for retail products and deliveries",
  },
  {
    title: "Campaign-ready pamphlets",
    category: "Marketing print",
    image: "/services/Pamphlets.png",
    alt: "Printed pamphlets for promotions and campaigns",
  },
  {
    title: "Product labels and stickers",
    category: "Labels & stickers",
    image: "/services/Stickers.png",
    alt: "Custom product labels and promotional stickers",
  },
  {
    title: "Premium visiting cards",
    category: "Business stationery",
    image: "/services/Visiting%20Cards.png",
    alt: "Premium business visiting cards with custom designs",
  },
  {
    title: "College event merchandise",
    category: "Identity & events",
    image: "/hero/College%20Printing%20Merchandise%20Showcase.png",
    alt: "College event merchandise with printed ID cards and lanyards",
  },
  {
    title: "Premium print studio set",
    category: "Editorial & print",
    image: "/hero/Luxury%20Print%20Studio%20Still%20Life.png",
    alt: "A premium printed collection of books, brochures and color samples",
  },
  {
    title: "3D sign board",
    category: "Sign boards",
    image: "/services/3D%20Boards.png",
    alt: "Custom 3D sign board",
  },
  {
    title: "2D sign board",
    category: "Sign boards",
    image: "/services/2d-acrylic-sign-board.jpg",
    alt: "Custom 2D acrylic sign board",
  },
  {
    title: "Roll-up standee",
    category: "Display signage",
    image: "/services/Roll%20up%20Standy.png",
    alt: "Printed roll-up standee for events and promotions",
  },
  {
    title: "Burger box",
    category: "Packaging",
    image: "/services/Burger%20box.png",
    alt: "Custom printed burger packaging box",
  },
];

const neighbourhoods = [
  "Vidyaranyapura",
  "Yelahanka",
  "Hebbal",
  "Peenya",
  "Jakkur",
  "Sahakarnagar",
  "Mathikere",
];

const slides = [
  {
  eyebrow: "OFFSET PRINTING IN BANGALORE",
  title: "Quality That Makes an Impression.",
  caption:
    "From brochures to bulk print materials, experience reliable quality and professional finishing with every print run.",
  image: "/hero/Industrial Offset Press in Action.png",
  alt: "Premium printed books, brochures and color samples",
  action: "Create something special",
  },
  {
    eyebrow: "CUSTOM PRINTING & BRANDED MERCHANDISE | BENGALURU",
    title: "Make Your Brand Stand Out with Custom Printing.",
    caption:
      "From custom ID cards and lanyards to business cards and branded merchandise, bring your brand identity to life with quality printing solutions.",
    image: "/hero/Campus ID Lanyards and Branding Mockup.png",
    alt: "Custom college ID cards, lanyards and printed merchandise",
    action: "Plan your merchandise",
  },
  {
    eyebrow: "OFFSET PRINTING IN BANGALORE",
    title: "Big Prints. Bold Colours.Made to Get Noticed.",
    caption:
      "Need banners, flex prints, or eye-catching displays? We print your ideas in vibrant colours that help your brand stand out.",
    image: "/hero/Vibrant%20Industrial%20Print%20Workshop.png",
    alt: "A print workshop producing vibrant large-format graphics",
    action: "Explore print services",
  },
  {
    eyebrow: "BOOK PRINTING SERVICES IN BANGALORE",
    title: "Your Words Deserve a Beautiful Print.",
    caption:
      "Printing books, catalogues, and premium publications? We bring every page to life with quality printing, beautiful finishes, and attention to detail.",
    image: "/hero/Elegant Journal Printing Studio.png",
    alt: "Premium printed books, brochures and color samples",
    action: "Create something special",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [slide, setSlide] = useState(0);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlide((current) => (current + 1) % slides.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleQuote = (form, verificationWindow) => {
    if (form.get("website")) return;

    const message = [
      "Hello Press Bangalore, I'd like a quote.",
      `Name: ${form.get("name")}`,
      `Phone: ${form.get("phone")}`,
      `Service: ${form.get("service")}`,
      `Size: ${form.get("dimensions") || "Not specified"}`,
      `Quantity: ${form.get("quantity") || "Not specified"}`,
      `Need installation: ${form.get("installation")}`,
      `Details: ${form.get("details") || "None"}`,
    ]
      .filter(Boolean)
      .join("\n");

    const destination = `${whatsappLink}?text=${encodeURIComponent(message)}`;
    if (verificationWindow && !verificationWindow.closed) {
      verificationWindow.location.replace(destination);
    } else {
      window.location.assign(destination);
    }
    setNotice("Your enquiry is ready in WhatsApp.");
  };

  return (
    <>
      <SiteHeader
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        closeMenu={closeMenu}
      />
      <main id="top" className="relative bg-white">
        <HeroSection
          slides={slides}
          slide={slide}
          setSlide={setSlide}
        />
        <ServicesSection services={services} />
        <TrustSection />
        <WorkShowcaseSection projects={workProjects} />
        <BenefitsSection usps={usps} />
        {/* <GallerySection gallery={gallery} /> */}
        <Client />

        {/* <ServiceAreaSection neighbourhoods={neighbourhoods} address={address} /> */}
        <QuoteSection
          whatsappLink={whatsappLink}
          handleQuote={handleQuote}
          notice={notice}
          serviceItems={services}
        />
      </main>
      <SiteFooter whatsappLink={whatsappLink} />
      <QuickContact whatsappLink={whatsappLink} />
      <FloatingContact phoneNumber={phoneNumber} whatsappLink={whatsappLink} />
    </>
  );
}

export default App;
