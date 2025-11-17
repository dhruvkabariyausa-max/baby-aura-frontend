import { useEffect } from 'react';

export function StructuredData() {
  useEffect(() => {
    const organizationSchema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "BabyAura",
      "url": "https://babyaura.com",
      "logo": "https://babyaura.com/logo.png",
      "description": "AI-powered baby portrait generator that creates studio-quality photos in seconds",
      "contactPoint": {
        "@type": "ContactPoint",
        "email": "hello@babyaura.com",
        "contactType": "Customer Service"
      }
    };

    const productSchema = {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "BabyAura",
      "applicationCategory": "MultimediaApplication",
      "offers": {
        "@type": "AggregateOffer",
        "lowPrice": "9",
        "highPrice": "39",
        "priceCurrency": "USD"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "5",
        "ratingCount": "347"
      },
      "description": "Create studio-quality baby portraits from any photo. Fast, secure, and easy — upload a photo, pick a background, and get print-ready baby portraits in seconds."
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How does BabyAura work?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Simply upload a baby photo, choose from our beautiful background themes, and our AI will create a studio-quality portrait in seconds. The entire process takes less than a minute."
          }
        },
        {
          "@type": "Question",
          "name": "Is my baby's photo safe and private?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, absolutely. All photos are encrypted and automatically deleted after processing unless you choose to save them. We never store or share your images."
          }
        },
        {
          "@type": "Question",
          "name": "What quality are the portraits?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "All portraits are high-resolution and print-ready. They're perfect for framing, photo albums, or sharing on social media."
          }
        }
      ]
    };

    const script1 = document.createElement('script');
    script1.type = 'application/ld+json';
    script1.text = JSON.stringify(organizationSchema);
    document.head.appendChild(script1);

    const script2 = document.createElement('script');
    script2.type = 'application/ld+json';
    script2.text = JSON.stringify(productSchema);
    document.head.appendChild(script2);

    const script3 = document.createElement('script');
    script3.type = 'application/ld+json';
    script3.text = JSON.stringify(faqSchema);
    document.head.appendChild(script3);

    return () => {
      document.head.removeChild(script1);
      document.head.removeChild(script2);
      document.head.removeChild(script3);
    };
  }, []);

  return null;
}
