import React from 'react';

const Hero = ({ children, className = '', ...props }) => {
  return (
    <div className={`hero ${className}`} {...props}>
      {children}
    </div>
  );
};

export default Hero;
