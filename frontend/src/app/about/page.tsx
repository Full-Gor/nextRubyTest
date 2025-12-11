export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold mb-8 text-center">A propos d&apos;EcoShop</h1>

      {/* Mission */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-green-700">Notre Mission</h2>
        <p className="text-gray-600 leading-relaxed">
          EcoShop est ne de la volonte de rendre les produits ecologiques accessibles a tous.
          Notre mission est de proposer une alternative durable aux produits du quotidien,
          en selectionnant rigoureusement des articles respectueux de l&apos;environnement et
          des personnes qui les fabriquent.
        </p>
      </section>

      {/* Values */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-6 text-green-700">Nos Valeurs</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-green-50 p-6 rounded-lg">
            <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-semibold mb-2">Ecologie</h3>
            <p className="text-gray-600 text-sm">
              Tous nos produits sont selectionnes pour leur faible impact environnemental.
            </p>
          </div>
          <div className="bg-green-50 p-6 rounded-lg">
            <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <h3 className="font-semibold mb-2">Ethique</h3>
            <p className="text-gray-600 text-sm">
              Nous privilegions les producteurs qui respectent des conditions de travail justes.
            </p>
          </div>
          <div className="bg-green-50 p-6 rounded-lg">
            <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="font-semibold mb-2">Qualite</h3>
            <p className="text-gray-600 text-sm">
              Nous testons chaque produit pour garantir sa durabilite et son efficacite.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-green-700">Notre Histoire</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          Fonde en 2024, EcoShop est parti d&apos;un constat simple : il est souvent difficile de
          trouver des produits ecologiques de qualite a des prix accessibles. Face a ce defi,
          nous avons decide de creer une plateforme qui reunit le meilleur de l&apos;eco-responsabilite.
        </p>
        <p className="text-gray-600 leading-relaxed">
          Aujourd&apos;hui, nous proposons plus de 30 produits soigneusement selectionnes dans
          5 categories, allant de l&apos;alimentation bio aux produits zero dechet. Chaque produit
          est evalue selon notre systeme de notation ecologique, garantissant transparence et
          confiance pour nos clients.
        </p>
      </section>

      {/* Eco Rating */}
      <section className="mb-12 bg-green-50 p-8 rounded-lg">
        <h2 className="text-2xl font-semibold mb-4 text-green-700">Notre Notation Ecologique</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          Chaque produit sur EcoShop recoit une note ecologique de 1 a 5 etoiles, basee sur :
        </p>
        <ul className="list-disc list-inside text-gray-600 space-y-2">
          <li>L&apos;origine et le mode de production des matieres premieres</li>
          <li>L&apos;impact carbone du transport</li>
          <li>La durabilite et la recyclabilite du produit</li>
          <li>Les certifications obtenues (bio, commerce equitable, etc.)</li>
          <li>Les pratiques sociales de l&apos;entreprise productrice</li>
        </ul>
      </section>

      {/* Commitment */}
      <section>
        <h2 className="text-2xl font-semibold mb-4 text-green-700">Nos Engagements</h2>
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="bg-green-600 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">
              1
            </div>
            <div>
              <h3 className="font-semibold">Livraison neutre en carbone</h3>
              <p className="text-gray-600">Nous compensons 100% des emissions liees a la livraison.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="bg-green-600 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">
              2
            </div>
            <div>
              <h3 className="font-semibold">Emballages eco-responsables</h3>
              <p className="text-gray-600">Tous nos emballages sont recyclables ou compostables.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="bg-green-600 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">
              3
            </div>
            <div>
              <h3 className="font-semibold">1% pour la planete</h3>
              <p className="text-gray-600">1% de notre chiffre d&apos;affaires est reverse a des associations environnementales.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
