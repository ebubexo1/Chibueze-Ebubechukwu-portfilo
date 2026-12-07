import { useEffect } from 'react';
import { PROFILE } from '../data';

const TAGS = [
  ['meta[name="description"]', 'content'],
  ['meta[property="og:title"]', 'content'],
  ['meta[property="og:description"]', 'content'],
  ['meta[property="og:url"]', 'content'],
  ['meta[name="twitter:title"]', 'content'],
  ['meta[name="twitter:description"]', 'content'],
  ['link[rel="canonical"]', 'href'],
];

/**
 * Per-route title, description and canonical URL. Restores the static head
 * from index.html on unmount so returning home is clean.
 */
export function usePageMeta({ title, description, path }) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    const url = `${PROFILE.site}${path}`;
    const values = [description, title, description, url, title, description, url];

    const restores = TAGS.map(([selector, attribute], index) => {
      const node = document.head.querySelector(selector);
      if (!node) return null;
      const previous = node.getAttribute(attribute);
      node.setAttribute(attribute, values[index]);
      return () => {
        if (previous === null) node.removeAttribute(attribute);
        else node.setAttribute(attribute, previous);
      };
    }).filter(Boolean);

    return () => {
      document.title = previousTitle;
      restores.forEach((restore) => restore());
    };
  }, [title, description, path]);
}
