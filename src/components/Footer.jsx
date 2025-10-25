import React from "react";
import SocialLinks from "./SocialLinks";

const Footer = () => {
  return (
    <footer className='bg-brand-dark border-t border-brand-card'>
      <div className='container-lg section-padding !py-12'>
        <div className='flex flex-col md:flex-row justify-between items-center gap-8'>
          <div className='text-center md:text-left'>
            <h4 className='text-lg font-semibold text-brand-light'>
              Siddharth Kumar Chauhan
            </h4>
            <p className='text-sm'>B.Tech IT Student @ Galgotias</p>
          </div>
          <SocialLinks className='justify-center' />
        </div>
        <div className='mt-8 border-t border-brand-card pt-8 text-center text-sm'>
          <p>
            &copy; {new Date().getFullYear()} Siddharth Kumar Chauhan. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
