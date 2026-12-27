// Scrolls to an element below the sticky header (see scroll-margin-top in index.css),
// or to the top of the page when there is no such element
export const scrollToId = (id, behavior = 'auto') => {
  const element = id && document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior });
  } else {
    window.scrollTo({ top: 0, behavior });
  }
};
