import { Shield, Award, Lightbulb, Handshake } from "lucide-react";

export default function AboutSection() {
  const values = [
    {
      icon: Shield,
      title: "Segurança",
      description: "Proteção como prioridade absoluta"
    },
    {
      icon: Award,
      title: "Qualidade",
      description: "Excelência técnica comprovada"
    },
    {
      icon: Lightbulb,
      title: "Inovação",
      description: "Soluções tecnológicas avançadas"
    },
    {
      icon: Handshake,
      title: "Confiabilidade",
      description: "Parceria sólida e duradoura"
    }
  ];

  return (
    <section id="sobre" className="py-20 bg-secondary/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6" data-testid="about-title">
            Sobre a A1 Engenharia
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto" data-testid="about-subtitle">
            Unindo expertise em Segurança do Trabalho, Engenharia Mecânica e Projetos Estruturais para proteger vidas e otimizar processos industriais.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Equipe profissional de engenharia em reunião" 
              className="rounded-xl shadow-lg w-full h-auto"
              data-testid="about-image"
            />
          </div>
          
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6" data-testid="about-mission-title">
              Nossa Missão
            </h3>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed" data-testid="about-mission-text">
              A A1 Engenharia & Segurança oferece soluções completas em engenharia, unindo Segurança do Trabalho, 
              Mecânica e Projetos Estruturais. Nossa missão é proteger vidas e otimizar processos industriais com 
              qualidade e segurança excepcionais.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div 
                    key={index} 
                    className="text-center p-6 bg-card rounded-lg border"
                    data-testid={`value-card-${index}`}
                  >
                    <Icon className="w-8 h-8 text-yellow-600 mb-4 mx-auto" />
                    <h4 className="font-semibold text-gray-900 mb-2" data-testid={`value-title-${index}`}>
                      {value.title}
                    </h4>
                    <p className="text-sm text-gray-600" data-testid={`value-description-${index}`}>
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
