import React from "react";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-white text-black py-10  border-t-[1px]   border-gray-200">
      <div className="mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <MapPin className="text-red-600 mt-1 flex-shrink-0" size={20} />
              <div>
                <p>Jemmel-Monastir-Tunisia</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="text-red-600 flex-shrink-0" size={20} />
              <p>55216440</p>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="text-red-600 flex-shrink-0" size={20} />
              <p>Client@Gang-Store.Tn</p>
            </div>

            {/* Social Media Icons */}
            <div className="flex space-x-3 pt-2">
              <a
                href="#"
                className="bg-white rounded-full p-2 hover:bg-gray-200 transition-colors"
              >
                <Facebook className="text-black" size={18} />
              </a>
              <a
                href="#"
                className="bg-white rounded-full p-2 hover:bg-gray-200 transition-colors"
              >
                <Instagram className="text-black" size={18} />
              </a>
              <a
                href="#"
                className="bg-white rounded-full p-2 hover:bg-gray-200 transition-colors"
              >
                <Twitter className="text-black" size={18} />
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">LIENS UTILES</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="flex items-center hover:text-gray-300">
                  <span className="mr-2">→</span> Services
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center hover:text-gray-300">
                  <span className="mr-2">→</span> Nous Contacter
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center hover:text-gray-300">
                  <span className="mr-2">→</span> Magasins Exist
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center hover:text-gray-300">
                  <span className="mr-2">→</span> Blog
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">INFORMATIONS</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="flex items-center hover:text-gray-300">
                  <span className="mr-2">→</span> Présentation
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center hover:text-gray-300">
                  <span className="mr-2">→</span> Connexion
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center hover:text-gray-300">
                  <span className="mr-2">→</span> Mon Compte
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">PRODUITS</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="flex items-center hover:text-gray-300">
                  <span className="mr-2">→</span> Promotions
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center hover:text-gray-300">
                  <span className="mr-2">→</span> Nouveaux Produits
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center hover:text-gray-300">
                  <span className="mr-2">→</span> Meilleures Ventes
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className=" mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-center items-center">
            <div className="mb-4 md:mb-0">
              <p>© 2025 - Gang Fashion All rights reserved</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
