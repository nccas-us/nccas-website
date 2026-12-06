import { useEffect } from 'react';

// Shared behavior for event recap pages: open at the top and set the browser tab title
export const useRecapPage = (pageTitle) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = pageTitle;
    return () => {
      document.title = previousTitle;
    };
  }, [pageTitle]);
};
