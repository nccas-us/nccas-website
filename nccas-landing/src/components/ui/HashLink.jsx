import { scrollToId } from '../../utils/scroll';

// Link to a hash route, e.g. to="/events" or to="/past-events".
// Clicking a link to the current route fires no hashchange, so scroll to its target here.
const HashLink = ({ to, onClick, children, ...props }) => {
  const handleClick = (e) => {
    if ((window.location.hash || '#/') === `#${to}`) {
      e.preventDefault();
      scrollToId(to.slice(1), 'smooth');
    }
    onClick?.(e);
  };

  return (
    <a href={`#${to}`} onClick={handleClick} {...props}>
      {children}
    </a>
  );
};

export default HashLink;
