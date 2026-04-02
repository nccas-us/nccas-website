const Section = ({
  id,
  children,
  className = '',
  background = 'white',
  size = 'medium'
}) => {
  const bgColors = {
    white: '#FFFFFF',
    light: '#F5F5F5',
    primary: '#C8102E',
    secondary: '#002868',
  };

  const sizeClasses = {
    small: 'section-sm',
    medium: 'section',
    large: 'section-lg'
  };

  return (
    <section
      id={id}
      className={`${sizeClasses[size]} ${className}`}
      style={{ backgroundColor: bgColors[background] }}
    >
      <div className="container">
        {children}
      </div>
    </section>
  );
};

export default Section;
