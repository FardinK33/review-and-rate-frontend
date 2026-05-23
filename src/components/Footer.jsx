import React from 'react';

export const Footer = () => {
  return (
    <footer className="mt-auto bg-neutral-white border-t border-neutral-border p-[2.4rem] text-center text-[1.2rem] text-neutral-light">
      © {new Date().getFullYear()} Review&RATE. All rights reserved. Made for assignment review.
    </footer>
  );
};

export default Footer;
