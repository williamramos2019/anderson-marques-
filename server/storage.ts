import { type Service, type InsertService, type Post, type InsertPost, type Testimonial, type InsertTestimonial, type Contact, type InsertContact } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Services
  getServices(): Promise<Service[]>;
  getService(id: string): Promise<Service | undefined>;
  createService(service: InsertService): Promise<Service>;

  // Posts
  getPosts(): Promise<Post[]>;
  getPost(id: string): Promise<Post | undefined>;
  getPostBySlug(slug: string): Promise<Post | undefined>;
  createPost(post: InsertPost): Promise<Post>;

  // Testimonials
  getTestimonials(): Promise<Testimonial[]>;
  createTestimonial(testimonial: InsertTestimonial): Promise<Testimonial>;

  // Contacts
  getContacts(): Promise<Contact[]>;
  createContact(contact: InsertContact): Promise<Contact>;
}

export class MemStorage implements IStorage {
  private services: Map<string, Service>;
  private posts: Map<string, Post>;
  private testimonials: Map<string, Testimonial>;
  private contacts: Map<string, Contact>;

  constructor() {
    this.services = new Map();
    this.posts = new Map();
    this.testimonials = new Map();
    this.contacts = new Map();
    this.initializeData();
  }

  private initializeData() {
    // Initialize Services
    const services: Service[] = [
      {
        id: randomUUID(),
        title: "Consultoria em Segurança e Saúde Ocupacional",
        description: "Consultoria especializada em Engenharia de Segurança e Saúde Ocupacional, oferecendo soluções completas para conformidade regulatória e prevenção de acidentes de trabalho.",
        icon: "fas fa-hard-hat",
        category: "safety",
        details: [
          "Consultoria especializada em Engenharia de Segurança e Saúde Ocupacional",
          "Avaliação e adequação às Normas Regulamentadoras",
          "Programas de prevenção de acidentes de trabalho",
          "Análise de riscos ocupacionais",
          "Elaboração de procedimentos de segurança",
          "Acompanhamento de inspeções trabalhistas"
        ],
        imageUrl: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "Treinamentos e Capacitação",
        description: "Treinamentos de capacitação para operação segura de máquinas e equipamentos, desenvolvidos conforme as Normas Regulamentadoras vigentes.",
        icon: "fas fa-chalkboard-teacher",
        category: "training",
        details: [
          "Treinamentos de capacitação para operação de máquinas e equipamentos",
          "Cursos de segurança do trabalho certificados",
          "Capacitação em NR 11 - Transporte de materiais",
          "Capacitação em NR 12 - Segurança em máquinas",
          "Capacitação em NR 35 - Trabalho em altura",
          "Treinamentos personalizados por setor"
        ],
        imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "Perícia Trabalhista e Previdenciária",
        description: "Assistente Técnico em Perícia Trabalhista e Previdenciária, oferecendo suporte especializado em processos judiciais relacionados à segurança do trabalho.",
        icon: "fas fa-balance-scale",
        category: "legal",
        details: [
          "Assistente Técnico em Perícia Trabalhista e Previdenciária",
          "Análise de acidentes de trabalho",
          "Elaboração de pareceres técnicos",
          "Avaliação de nexo causal",
          "Suporte em processos judiciais",
          "Laudos técnicos especializados"
        ],
        imageUrl: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "Projetos de Linha de Vida e Proteção Contra Quedas",
        description: "Laudo e projeto com memorial de cálculo de Linha de vida, projetos de proteção coletiva e individual contra quedas (SPIQ).",
        icon: "fas fa-life-ring",
        category: "fall-protection",
        details: [
          "Laudo e projeto com memorial de cálculo de Linha de vida",
          "Projeto de proteção coletiva contra quedas",
          "Projeto de proteção individual contra quedas (SPIQ)",
          "Dimensionamento de sistemas de ancoragem",
          "Análise estrutural de pontos de fixação",
          "Certificação de equipamentos de proteção"
        ],
        imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "Análise de Risco em Máquinas - NR 12 e NBR 12100",
        description: "Apreciação de risco em máquinas e equipamentos NR 12 e NBR 12100 na metodologia HRN, com projetos de adequação.",
        icon: "fas fa-cogs",
        category: "risk-analysis",
        details: [
          "Apreciação de risco em máquinas e equipamentos NR 12 e NBR 12100 na metodologia HRN",
          "Projeto de adequação de máquinas e equipamentos para atendimento NR 12",
          "Análise de riscos ocupacionais",
          "Implementação de medidas de segurança",
          "Validação de sistemas de segurança",
          "Certificação de conformidade"
        ],
        imageUrl: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "Engenharia Estrutural - Aço e Madeira",
        description: "Concepção e elaboração de projeto estrutural de aço e madeira com memorial de cálculo detalhado e análise técnica especializada.",
        icon: "fas fa-drafting-compass",
        category: "structural",
        details: [
          "Concepção e elaboração de projeto estrutural de aço e madeira",
          "Memorial de cálculo estrutural detalhado",
          "Análise de cargas e dimensionamento",
          "Projetos de estruturas industriais",
          "Adequações e reforços estruturais",
          "Aprovação junto aos órgãos competentes"
        ],
        imageUrl: "https://images.unsplash.com/photo-1503387837-b154d5074bd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    ];

    services.forEach(service => this.services.set(service.id, service));

    // Initialize Posts
    const posts: Post[] = [
      {
        id: randomUUID(),
        title: "NR 12: Adequação de Máquinas e Equipamentos - Guia Completo 2025",
        content: "Entenda as principais mudanças na NR 12 e como adequar suas máquinas para total conformidade...",
        excerpt: "Entenda as principais mudanças na NR 12 e como adequar suas máquinas para total conformidade...",
        slug: "nr-12-adequacao-maquinas-equipamentos-guia-2025",
        imageUrl: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        publishedAt: new Date('2025-01-15'),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "Trabalho em Altura: Como Implementar a NR 35 na Prática",
        content: "Procedimentos essenciais e equipamentos obrigatórios para trabalhos em altura seguros...",
        excerpt: "Procedimentos essenciais e equipamentos obrigatórios para trabalhos em altura seguros...",
        slug: "trabalho-altura-implementar-nr35-pratica",
        imageUrl: "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        publishedAt: new Date('2025-01-08'),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "Projetos Estruturais em Aço: Tendências e Inovações",
        content: "As mais recentes técnicas em dimensionamento e memorial de cálculo para estruturas metálicas...",
        excerpt: "As mais recentes técnicas em dimensionamento e memorial de cálculo para estruturas metálicas...",
        slug: "projetos-estruturais-aco-tendencias-inovacoes",
        imageUrl: "https://images.unsplash.com/photo-1503387837-b154d5074bd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        publishedAt: new Date('2025-01-02'),
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    ];

    posts.forEach(post => this.posts.set(post.id, post));

    // Initialize Testimonials
    const testimonials: Testimonial[] = [
      {
        id: randomUUID(),
        clientName: "Carlos Silva",
        company: "MetalTech S.A.",
        position: "Diretor Industrial",
        comment: "A A1 Engenharia transformou nosso ambiente industrial. A adequação das máquinas conforme NR 12 foi executada com precisão técnica excepcional. Recomendo fortemente seus serviços.",
        rating: 5,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        clientName: "Ana Rodrigues",
        company: "Construtora ABC",
        position: "Gerente de Segurança",
        comment: "Os treinamentos de trabalho em altura salvaram vidas em nossa empresa. A metodologia e qualidade técnica dos projetos da A1 são impressionantes.",
        rating: 5,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        clientName: "Roberto Santos",
        company: "Indústria Forte Ltda.",
        position: "CEO",
        comment: "Projeto estrutural impecável. O memorial de cálculo foi detalhado e a execução superou nossas expectativas. Parceria de longo prazo garantida.",
        rating: 5,
        createdAt: new Date(),
      }
    ];

    testimonials.forEach(testimonial => this.testimonials.set(testimonial.id, testimonial));
  }

  // Services
  async getServices(): Promise<Service[]> {
    return Array.from(this.services.values());
  }

  async getService(id: string): Promise<Service | undefined> {
    return this.services.get(id);
  }

  async createService(insertService: InsertService): Promise<Service> {
    const id = randomUUID();
    const service: Service = {
      ...insertService,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.services.set(id, service);
    return service;
  }

  // Posts
  async getPosts(): Promise<Post[]> {
    return Array.from(this.posts.values()).sort((a, b) => 
      new Date(b.publishedAt || b.createdAt).getTime() - new Date(a.publishedAt || a.createdAt).getTime()
    );
  }

  async getPost(id: string): Promise<Post | undefined> {
    return this.posts.get(id);
  }

  async getPostBySlug(slug: string): Promise<Post | undefined> {
    return Array.from(this.posts.values()).find(post => post.slug === slug);
  }

  async createPost(insertPost: InsertPost): Promise<Post> {
    const id = randomUUID();
    const post: Post = {
      ...insertPost,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.posts.set(id, post);
    return post;
  }

  // Testimonials
  async getTestimonials(): Promise<Testimonial[]> {
    return Array.from(this.testimonials.values());
  }

  async createTestimonial(insertTestimonial: InsertTestimonial): Promise<Testimonial> {
    const id = randomUUID();
    const testimonial: Testimonial = {
      ...insertTestimonial,
      id,
      createdAt: new Date(),
    };
    this.testimonials.set(id, testimonial);
    return testimonial;
  }

  // Contacts
  async getContacts(): Promise<Contact[]> {
    return Array.from(this.contacts.values());
  }

  async createContact(insertContact: InsertContact): Promise<Contact> {
    const id = randomUUID();
    const contact: Contact = {
      ...insertContact,
      id,
      status: "new",
      createdAt: new Date(),
    };
    this.contacts.set(id, contact);
    return contact;
  }
}

export const storage = new MemStorage();
