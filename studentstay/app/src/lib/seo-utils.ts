
export interface OrganizationSchema {
  name: string;
  url: string;
  logo: string;
  sameAs?: string[];
}

export interface AccommodationSchema {
  name: string;
  description: string;
  image: string;
  address: {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  priceRange: string;
  telephone?: string;
}

export interface BlogPostingSchema {
  headline: string;
  description: string;
  image: string;
  datePublished: string;
  authorName: string;
  publisherName: string;
  publisherLogo: string;
}

export const generateOrganizationSchema = (data: OrganizationSchema) => {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Organization",
    ...data
  });
};

export const generateAccommodationSchema = (data: AccommodationSchema) => {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Accommodation",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": window.location.href
    },
    ...data
  });
};

export const generateBlogPostingSchema = (data: BlogPostingSchema) => {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": window.location.href
    },
    ...data,
    "publisher": {
      "@type": "Organization",
      "name": data.publisherName,
      "logo": {
        "@type": "ImageObject",
        "url": data.publisherLogo
      }
    }
  });
};
