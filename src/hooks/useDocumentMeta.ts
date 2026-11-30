import { useEffect } from 'react';

interface DocumentMetaOptions {
  title: string;
  description: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  schema?: Record<string, unknown>;
}

function upsertMetaTag(attrName: 'name' | 'property', attrValue: string, content: string) {
  let element = document.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attrName, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export function useDocumentMeta({
  title,
  description,
  ogType = 'website',
  ogImage,
  schema,
}: DocumentMetaOptions) {
  useEffect(() => {
    document.title = title;
    upsertMetaTag('name', 'description', description);
    upsertMetaTag('property', 'og:title', title);
    upsertMetaTag('property', 'og:description', description);
    upsertMetaTag('property', 'og:type', ogType);
    upsertMetaTag('name', 'twitter:title', title);
    upsertMetaTag('name', 'twitter:description', description);

    const currentUrl = window.location.origin + window.location.pathname;
    upsertMetaTag('property', 'og:url', currentUrl);

    if (ogImage && !ogImage.startsWith('data:')) {
      const absoluteImage = ogImage.startsWith('http')
        ? ogImage
        : `${window.location.origin}${ogImage.startsWith('/') ? ogImage : `/${ogImage}`}`;
      upsertMetaTag('property', 'og:image', absoluteImage);
      upsertMetaTag('name', 'twitter:image', absoluteImage);
    }

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', currentUrl);

    const schemaId = 'dynamic-page-jsonld';
    const existingScript = document.getElementById(schemaId);
    if (existingScript) {
      existingScript.remove();
    }
    if (schema) {
      const script = document.createElement('script');
      script.id = schemaId;
      script.type = 'application/ld+json';
      script.text = JSON.stringify(schema);
      document.head.appendChild(script);
    }
  }, [title, description, ogType, ogImage, schema]);
}
