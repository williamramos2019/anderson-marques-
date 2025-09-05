import { useEffect, useState } from "react";

// Generate sample client company logos (representing major Brazilian companies that would use engineering services)
const clients = [
  {
    id: 1,
    name: "MetalTech Indústria",
    logo: "https://via.placeholder.com/200x100/1f2937/ffffff?text=METALTECH",
    category: "Indústria Metalúrgica"
  },
  {
    id: 2,
    name: "Construtora Prime",
    logo: "https://via.placeholder.com/200x100/059669/ffffff?text=PRIME",
    category: "Construção Civil"
  },
  {
    id: 3,
    name: "Petroquímica Brasil",
    logo: "https://via.placeholder.com/200x100/dc2626/ffffff?text=PETROBRASIL",
    category: "Petroquímica"
  },
  {
    id: 4,
    name: "Siderúrgica Nacional",
    logo: "https://via.placeholder.com/200x100/7c3aed/ffffff?text=SIDERURGICA",
    category: "Siderurgia"
  },
  {
    id: 5,
    name: "Industrial Solutions",
    logo: "https://via.placeholder.com/200x100/ea580c/ffffff?text=INDUSTRIAL",
    category: "Soluções Industriais"
  },
  {
    id: 6,
    name: "TechMining Corp",
    logo: "https://via.placeholder.com/200x100/0891b2/ffffff?text=TECHMINING",
    category: "Mineração"
  },
  {
    id: 7,
    name: "Energia Verde",
    logo: "https://via.placeholder.com/200x100/16a34a/ffffff?text=ENERGIA+VERDE",
    category: "Energia Renovável"
  },
  {
    id: 8,
    name: "Manufacturing Pro",
    logo: "https://via.placeholder.com/200x100/4338ca/ffffff?text=MFG+PRO",
    category: "Manufatura"
  }
];

export default function ClientsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  // Auto-scroll effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % Math.ceil(clients.length / 4));
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  // Intersection observer for fade-in animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById('clients');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  const displayedClients = clients.slice(currentIndex * 4, currentIndex * 4 + 4);
  while (displayedClients.length < 4) {
    displayedClients.push(...clients.slice(0, 4 - displayedClients.length));
  }

  return (
    <section id="clients" className="py-16 bg-white border-t border-gray-100">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Empresas que <span className="text-yellow-600">Confiam</span> em Nós
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Orgulhamos-nos de trabalhar com empresas líderes em diversos setores industriais
          </p>
        </div>

        {/* Clients Grid */}
        <div className={`transition-all duration-1000 delay-300 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            {displayedClients.map((client, index) => (
              <div
                key={`${client.id}-${index}`}
                className="group relative bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-yellow-300 transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex flex-col items-center text-center">
                  <img
                    src={client.logo}
                    alt={client.name}
                    className="w-full max-w-[160px] h-16 object-contain mb-3 filter grayscale group-hover:grayscale-0 transition-all duration-300"
                    loading="lazy"
                  />
                  <h3 className="font-semibold text-gray-800 text-sm mb-1">
                    {client.name}
                  </h3>
                  <p className="text-xs text-gray-500">
                    {client.category}
                  </p>
                </div>
                
                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-yellow-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none" />
              </div>
            ))}
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {Array.from({ length: Math.ceil(clients.length / 4) }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentIndex === index 
                    ? 'bg-yellow-600 scale-110' 
                    : 'bg-gray-300 hover:bg-yellow-400'
                }`}
                aria-label={`Ver grupo ${index + 1} de clientes`}
              />
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 transition-all duration-1000 delay-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-600 mb-2">50+</div>
            <div className="text-gray-600 font-medium">Projetos Realizados</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-600 mb-2">100%</div>
            <div className="text-gray-600 font-medium">Conformidade NR</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-600 mb-2">24/7</div>
            <div className="text-gray-600 font-medium">Suporte Técnico</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-600 mb-2">5★</div>
            <div className="text-gray-600 font-medium">Avaliação Média</div>
          </div>
        </div>
      </div>
    </section>
  );
}