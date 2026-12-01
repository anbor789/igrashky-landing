import site from './site.js';
import data from './toys.json';

export default function schema(base) {
  const author = {
    '@type': 'Person',
    '@id': `${base}/#author`,
    name: site.author,
    knowsAbout: site.skills,
    sameAs: [site.instagram, site.telegram],
  };

  const store = {
    '@type': 'Organization',
    '@id': `${base}/#brand`,
    name: site.brand,
    url: `${base}/`,
    logo: `${base}/apple-touch-icon.png`,
    image: base + site.share.image,
    description: site.description,
    email: site.email.replace('mailto:', ''),
    sameAs: [site.instagram, site.telegram],
    founder: { '@id': author['@id'] },
  };

  const products = {
    '@type': 'ItemList',
    name: site.share.title,
    itemListElement: data.toys.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Product',
        name: t.name,
        description: t.text,
        image: base + t.photo,
        category: t.category,
        brand: { '@type': 'Brand', name: site.brand },
        offers: {
          '@type': 'Offer',
          price: t.price,
          priceCurrency: site.currency,
          url: `${base}/#popular`,
          seller: { '@id': store['@id'] },
        },
      },
    })),
  };

  const page = {
    '@type': 'WebSite',
    '@id': `${base}/#site`,
    name: site.brand,
    url: `${base}/`,
    inLanguage: site.lang,
    publisher: { '@id': store['@id'] },
  };

  return { '@context': 'https://schema.org', '@graph': [page, store, author, products] };
}
