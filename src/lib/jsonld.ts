import { identityLinks, site, socialLinks } from './site';
import type { ZennArticle } from './zenn';

type JsonLdNode = Record<string, unknown>;

export interface JsonLdPublication {
  title: string;
  authors: string[];
  venue: string;
  year: number;
  doi?: string;
  abstract?: string;
  url: string;
  pdfUrl?: string;
}

export interface JsonLdAward {
  title: string;
  event: string;
  year: number;
}

export interface JsonLdSource {
  publications?: JsonLdPublication[];
  awards?: JsonLdAward[];
  articles?: ZennArticle[];
}

/** Stable node identifiers so nodes in the graph can reference each other. */
const ids = {
  website: `${site.url}/#website`,
  webpage: `${site.url}/#webpage`,
  person: `${site.url}/#person`,
  blog: `${site.url}/#blog`,
} as const;

const ref = (id: string) => ({ '@id': id });

const authorNode = (name: string) => (name === site.name ? ref(ids.person) : { '@type': 'Person', name });

const publicationNode = (publication: JsonLdPublication): JsonLdNode => ({
  '@type': 'ScholarlyArticle',
  '@id': `${publication.url}#article`,
  headline: publication.title,
  name: publication.title,
  url: publication.url,
  author: publication.authors.map(authorNode),
  datePublished: String(publication.year),
  isPartOf: { '@type': 'CreativeWork', name: publication.venue },
  ...(publication.abstract && { abstract: publication.abstract }),
  ...(publication.doi && {
    identifier: { '@type': 'PropertyValue', propertyID: 'DOI', value: publication.doi },
  }),
  ...(publication.pdfUrl && {
    encoding: {
      '@type': 'MediaObject',
      contentUrl: publication.pdfUrl,
      encodingFormat: 'application/pdf',
    },
  }),
  inLanguage: 'en',
});

const articleNode = (article: ZennArticle): JsonLdNode => ({
  '@type': 'BlogPosting',
  '@id': `${article.url}#post`,
  headline: article.title,
  url: article.url,
  datePublished: article.publishedAt,
  author: ref(ids.person),
  isPartOf: ref(ids.blog),
});

/**
 * Builds the page's structured data as a single `@graph`: a ProfilePage
 * about the Person, plus their publications, awards and blog posts.
 */
export function buildJsonLd({ publications = [], awards = [], articles = [] }: JsonLdSource = {}) {
  const graph: JsonLdNode[] = [
    {
      '@type': 'WebSite',
      '@id': ids.website,
      url: site.url,
      name: site.name,
      description: site.description,
      inLanguage: 'en',
      publisher: ref(ids.person),
    },
    {
      '@type': 'ProfilePage',
      '@id': ids.webpage,
      url: site.url,
      name: `${site.name} — ${site.role}`,
      description: site.description,
      isPartOf: ref(ids.website),
      mainEntity: ref(ids.person),
      about: ref(ids.person),
      primaryImageOfPage: { '@type': 'ImageObject', url: `${site.url}/og.png`, width: 1200, height: 630 },
    },
    {
      '@type': 'Person',
      '@id': ids.person,
      name: site.name,
      alternateName: site.alternateNames,
      identifier: {
        '@type': 'PropertyValue',
        propertyID: 'ORCID',
        value: `https://orcid.org/${site.orcid}`,
      },
      url: site.url,
      jobTitle: site.role,
      description: site.bio,
      image: `${site.url}/og.png`,
      sameAs: [...socialLinks.map((link) => link.href), site.zenn, ...identityLinks],
      mainEntityOfPage: ref(ids.webpage),
      ...(awards.length > 0 && { award: awards.map((award) => `${award.title}, ${award.event}`) }),
    },
    ...publications.map(publicationNode),
  ];

  if (articles.length > 0) {
    graph.push(
      {
        '@type': 'Blog',
        '@id': ids.blog,
        url: site.zenn,
        name: `${site.name} — Zenn`,
        author: ref(ids.person),
        blogPost: articles.map((article) => ref(`${article.url}#post`)),
      },
      ...articles.map(articleNode),
    );
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

/** Serializes for an inline <script>; escapes `<` so content can never close the tag. */
export const serializeJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');
