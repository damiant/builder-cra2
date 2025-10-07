import React from 'react';

const HeroContainer = ({ children, className = '', ...props }) => {
  return (
    <div className={`hero-container ${className}`} {...props}>
      {children}
    </div>
  );
};

export default HeroContainer;
