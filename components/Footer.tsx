
import React from 'react';
import { FacebookIcon, InstagramIcon, TwitterIcon } from './icons/SocialIcons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-gray-900 py-8">
      <div className="container mx-auto px-6 text-center text-gray-500">
        <div className="flex justify-center space-x-6 mb-4">
          <a href="#" className="hover:text-cyan-400 transition-colors duration-300"><InstagramIcon /></a>
          <a href="#" className="hover:text-cyan-400 transition-colors duration-300"><FacebookIcon /></a>
          <a href="#" className="hover:text-cyan-400 transition-colors duration-300"><TwitterIcon /></a>
        </div>
        <p>&copy; {new Date().getFullYear()} FitLife por Alexandre Costa. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
