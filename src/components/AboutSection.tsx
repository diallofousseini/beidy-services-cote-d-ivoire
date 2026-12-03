import React from 'react';

export const AboutSection: React.FC = () => {
  return (
    <section id="a-propos" className="py-10 sm:py-12 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 2 Columns: Enterprise Presentation & Cover Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#2563EB] font-serif-heading">
              Qui sommes-nous ?
            </h2>
            <p>
              Basée à Abidjan (Cocody / Abatta), <strong className="text-gray-900">BEIDY SERVICES CÔTE D'IVOIRE</strong> s'est imposée comme un partenaire technique privilégié auprès des particuliers, des entreprises privées et des collectivités locales.
            </p>
            <p>
              Sous la conduite stratégique de son Directeur Général, <strong className="text-gray-900">M. Hassane Barry</strong>, la société combine expertise d'ingénierie moderne et connaissance fine des réalités du terrain ivoirien. Nos équipes interviennent sur toute l'étendue du territoire pour réaliser des ouvrages clé en main d'une qualité certifiée.
            </p>
          </div>

          {/* Couverture Image */}
          <div className="rounded-3xl overflow-hidden border border-gray-200 shadow-lg bg-white">
            <img
              src="/images/Couverture.jpeg"
              alt="BEIDY SERVICES CÔTE D'IVOIRE - Forage, BTP, Import-Export"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
};
