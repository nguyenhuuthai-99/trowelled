import { site } from "@/config/site";
import { services } from "@/content/content";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { Partners } from "@/components/Partners";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Testimonials } from "@/components/Testimonials";
import { Brands } from "@/components/Brands";
import { Gallery } from "@/components/Gallery";
import { Contact } from "@/components/Contact";
import { CalculatorTeaser } from "@/components/CalculatorTeaser";

function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: site.phone.e164,
    email: site.email,
    image: `${site.url}/images/placeholder/hero-stone-bath.jpg`,
    areaServed: site.serviceAreas,
    ...(site.address && {
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.suburb,
        addressRegion: site.address.region,
        postalCode: site.address.postcode,
        addressCountry: site.address.country,
      },
    }),
    ...(site.googleReviews.rating &&
      site.googleReviews.count && {
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: site.googleReviews.rating,
          reviewCount: site.googleReviews.count,
        },
      }),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Tiling services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.summary },
      })),
    },
    sameAs: Object.values(site.social).filter(Boolean),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export default function Home() {
  return (
    <>
      <StructuredData />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Process />
        {/* <Partners /> */}
        <WhyChooseUs />
        {/* <Testimonials /> */}
        {/* <Brands /> */}
        <Gallery />
        <CalculatorTeaser />
        <Contact />
      </main>
    </>
  );
}
