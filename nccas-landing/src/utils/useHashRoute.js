import { useEffect, useState } from 'react';

// Minimal hash router: "#/events/pickleball-2026" → "/events/pickleball-2026".
// App.jsx maps each path to a page, or to an anchor on the home or events page.
// Hashes without a leading "/" (e.g. the "#main" skip link) are not routes and are ignored.
const readPath = () => {
  const { hash } = window.location;
  return hash.startsWith('#/') ? hash.slice(1) : '/';
};

export const useHashRoute = () => {
  const [path, setPath] = useState(readPath);

  useEffect(() => {
    const onHashChange = () => {
      const { hash } = window.location;
      if (hash === '' || hash.startsWith('#/')) {
        setPath(readPath());
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return path;
};
