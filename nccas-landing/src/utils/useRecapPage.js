import { useEffect } from 'react';

// Sets the browser tab title while a page is open (App.jsx handles scrolling)
export const useRecapPage = (pageTitle) => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = pageTitle;
    return () => {
      document.title = previousTitle;
    };
  }, [pageTitle]);
};
