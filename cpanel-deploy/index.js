// server/index.ts
import express2 from "express";

// server/routes.ts
import { createServer } from "http";

// server/storage.ts
import { randomUUID } from "crypto";
var MemStorage = class {
  services;
  posts;
  testimonials;
  contacts;
  constructor() {
    this.services = /* @__PURE__ */ new Map();
    this.posts = /* @__PURE__ */ new Map();
    this.testimonials = /* @__PURE__ */ new Map();
    this.contacts = /* @__PURE__ */ new Map();
    this.initializeData();
  }
  initializeData() {
    const services2 = [
      {
        id: randomUUID(),
        title: "Consultoria em Seguran\xE7a e Sa\xFAde Ocupacional",
        description: "Consultoria especializada em Engenharia de Seguran\xE7a e Sa\xFAde Ocupacional, oferecendo solu\xE7\xF5es completas para conformidade regulat\xF3ria e preven\xE7\xE3o de acidentes de trabalho.",
        icon: "fas fa-hard-hat",
        category: "safety",
        details: [
          "Consultoria especializada em Engenharia de Seguran\xE7a e Sa\xFAde Ocupacional",
          "Avalia\xE7\xE3o e adequa\xE7\xE3o \xE0s Normas Regulamentadoras",
          "Programas de preven\xE7\xE3o de acidentes de trabalho",
          "An\xE1lise de riscos ocupacionais",
          "Elabora\xE7\xE3o de procedimentos de seguran\xE7a",
          "Acompanhamento de inspe\xE7\xF5es trabalhistas"
        ],
        imageUrl: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        createdAt: /* @__PURE__ */ new Date(),
        updatedAt: /* @__PURE__ */ new Date()
      },
      {
        id: randomUUID(),
        title: "Treinamentos e Capacita\xE7\xE3o",
        description: "Treinamentos de capacita\xE7\xE3o para opera\xE7\xE3o segura de m\xE1quinas e equipamentos, desenvolvidos conforme as Normas Regulamentadoras vigentes.",
        icon: "fas fa-chalkboard-teacher",
        category: "training",
        details: [
          "Treinamentos de capacita\xE7\xE3o para opera\xE7\xE3o de m\xE1quinas e equipamentos",
          "Cursos de seguran\xE7a do trabalho certificados",
          "Capacita\xE7\xE3o em NR 11 - Transporte de materiais",
          "Capacita\xE7\xE3o em NR 12 - Seguran\xE7a em m\xE1quinas",
          "Capacita\xE7\xE3o em NR 35 - Trabalho em altura",
          "Treinamentos personalizados por setor"
        ],
        imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        createdAt: /* @__PURE__ */ new Date(),
        updatedAt: /* @__PURE__ */ new Date()
      },
      {
        id: randomUUID(),
        title: "Per\xEDcia Trabalhista e Previdenci\xE1ria",
        description: "Assistente T\xE9cnico em Per\xEDcia Trabalhista e Previdenci\xE1ria, oferecendo suporte especializado em processos judiciais relacionados \xE0 seguran\xE7a do trabalho.",
        icon: "fas fa-balance-scale",
        category: "legal",
        details: [
          "Assistente T\xE9cnico em Per\xEDcia Trabalhista e Previdenci\xE1ria",
          "An\xE1lise de acidentes de trabalho",
          "Elabora\xE7\xE3o de pareceres t\xE9cnicos",
          "Avalia\xE7\xE3o de nexo causal",
          "Suporte em processos judiciais",
          "Laudos t\xE9cnicos especializados"
        ],
        imageUrl: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        createdAt: /* @__PURE__ */ new Date(),
        updatedAt: /* @__PURE__ */ new Date()
      },
      {
        id: randomUUID(),
        title: "Projetos de Linha de Vida e Prote\xE7\xE3o Contra Quedas",
        description: "Laudo e projeto com memorial de c\xE1lculo de Linha de vida, projetos de prote\xE7\xE3o coletiva e individual contra quedas (SPIQ).",
        icon: "fas fa-life-ring",
        category: "fall-protection",
        details: [
          "Laudo e projeto com memorial de c\xE1lculo de Linha de vida",
          "Projeto de prote\xE7\xE3o coletiva contra quedas",
          "Projeto de prote\xE7\xE3o individual contra quedas (SPIQ)",
          "Dimensionamento de sistemas de ancoragem",
          "An\xE1lise estrutural de pontos de fixa\xE7\xE3o",
          "Certifica\xE7\xE3o de equipamentos de prote\xE7\xE3o"
        ],
        imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        createdAt: /* @__PURE__ */ new Date(),
        updatedAt: /* @__PURE__ */ new Date()
      },
      {
        id: randomUUID(),
        title: "An\xE1lise de Risco em M\xE1quinas - NR 12 e NBR 12100",
        description: "Aprecia\xE7\xE3o de risco em m\xE1quinas e equipamentos NR 12 e NBR 12100 na metodologia HRN, com projetos de adequa\xE7\xE3o.",
        icon: "fas fa-cogs",
        category: "risk-analysis",
        details: [
          "Aprecia\xE7\xE3o de risco em m\xE1quinas e equipamentos NR 12 e NBR 12100 na metodologia HRN",
          "Projeto de adequa\xE7\xE3o de m\xE1quinas e equipamentos para atendimento NR 12",
          "An\xE1lise de riscos ocupacionais",
          "Implementa\xE7\xE3o de medidas de seguran\xE7a",
          "Valida\xE7\xE3o de sistemas de seguran\xE7a",
          "Certifica\xE7\xE3o de conformidade"
        ],
        imageUrl: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        createdAt: /* @__PURE__ */ new Date(),
        updatedAt: /* @__PURE__ */ new Date()
      },
      {
        id: randomUUID(),
        title: "Engenharia Estrutural - A\xE7o e Madeira",
        description: "Concep\xE7\xE3o e elabora\xE7\xE3o de projeto estrutural de a\xE7o e madeira com memorial de c\xE1lculo detalhado e an\xE1lise t\xE9cnica especializada.",
        icon: "fas fa-drafting-compass",
        category: "structural",
        details: [
          "Concep\xE7\xE3o e elabora\xE7\xE3o de projeto estrutural de a\xE7o e madeira",
          "Memorial de c\xE1lculo estrutural detalhado",
          "An\xE1lise de cargas e dimensionamento",
          "Projetos de estruturas industriais",
          "Adequa\xE7\xF5es e refor\xE7os estruturais",
          "Aprova\xE7\xE3o junto aos \xF3rg\xE3os competentes"
        ],
        imageUrl: "https://images.unsplash.com/photo-1503387837-b154d5074bd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
        createdAt: /* @__PURE__ */ new Date(),
        updatedAt: /* @__PURE__ */ new Date()
      }
    ];
    services2.forEach((service) => this.services.set(service.id, service));
    const posts2 = [
      {
        id: randomUUID(),
        title: "NR 12: Adequa\xE7\xE3o de M\xE1quinas e Equipamentos - Guia Completo 2025",
        content: "Entenda as principais mudan\xE7as na NR 12 e como adequar suas m\xE1quinas para total conformidade...",
        excerpt: "Entenda as principais mudan\xE7as na NR 12 e como adequar suas m\xE1quinas para total conformidade...",
        slug: "nr-12-adequacao-maquinas-equipamentos-guia-2025",
        imageUrl: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        publishedAt: /* @__PURE__ */ new Date("2025-01-15"),
        createdAt: /* @__PURE__ */ new Date(),
        updatedAt: /* @__PURE__ */ new Date()
      },
      {
        id: randomUUID(),
        title: "Trabalho em Altura: Como Implementar a NR 35 na Pr\xE1tica",
        content: "Procedimentos essenciais e equipamentos obrigat\xF3rios para trabalhos em altura seguros...",
        excerpt: "Procedimentos essenciais e equipamentos obrigat\xF3rios para trabalhos em altura seguros...",
        slug: "trabalho-altura-implementar-nr35-pratica",
        imageUrl: "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        publishedAt: /* @__PURE__ */ new Date("2025-01-08"),
        createdAt: /* @__PURE__ */ new Date(),
        updatedAt: /* @__PURE__ */ new Date()
      },
      {
        id: randomUUID(),
        title: "Projetos Estruturais em A\xE7o: Tend\xEAncias e Inova\xE7\xF5es",
        content: "As mais recentes t\xE9cnicas em dimensionamento e memorial de c\xE1lculo para estruturas met\xE1licas...",
        excerpt: "As mais recentes t\xE9cnicas em dimensionamento e memorial de c\xE1lculo para estruturas met\xE1licas...",
        slug: "projetos-estruturais-aco-tendencias-inovacoes",
        imageUrl: "https://images.unsplash.com/photo-1503387837-b154d5074bd2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=200",
        publishedAt: /* @__PURE__ */ new Date("2025-01-02"),
        createdAt: /* @__PURE__ */ new Date(),
        updatedAt: /* @__PURE__ */ new Date()
      }
    ];
    posts2.forEach((post) => this.posts.set(post.id, post));
    const testimonials2 = [
      {
        id: randomUUID(),
        clientName: "Carlos Silva",
        company: "MetalTech S.A.",
        position: "Diretor Industrial",
        comment: "A A1 Engenharia transformou nosso ambiente industrial. A adequa\xE7\xE3o das m\xE1quinas conforme NR 12 foi executada com precis\xE3o t\xE9cnica excepcional. Recomendo fortemente seus servi\xE7os.",
        rating: 5,
        createdAt: /* @__PURE__ */ new Date()
      },
      {
        id: randomUUID(),
        clientName: "Ana Rodrigues",
        company: "Construtora ABC",
        position: "Gerente de Seguran\xE7a",
        comment: "Os treinamentos de trabalho em altura salvaram vidas em nossa empresa. A metodologia e qualidade t\xE9cnica dos projetos da A1 s\xE3o impressionantes.",
        rating: 5,
        createdAt: /* @__PURE__ */ new Date()
      },
      {
        id: randomUUID(),
        clientName: "Roberto Santos",
        company: "Ind\xFAstria Forte Ltda.",
        position: "CEO",
        comment: "Projeto estrutural impec\xE1vel. O memorial de c\xE1lculo foi detalhado e a execu\xE7\xE3o superou nossas expectativas. Parceria de longo prazo garantida.",
        rating: 5,
        createdAt: /* @__PURE__ */ new Date()
      }
    ];
    testimonials2.forEach((testimonial) => this.testimonials.set(testimonial.id, testimonial));
  }
  // Services
  async getServices() {
    return Array.from(this.services.values());
  }
  async getService(id) {
    return this.services.get(id);
  }
  async createService(insertService) {
    const id = randomUUID();
    const service = {
      ...insertService,
      id,
      createdAt: /* @__PURE__ */ new Date(),
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.services.set(id, service);
    return service;
  }
  // Posts
  async getPosts() {
    return Array.from(this.posts.values()).sort(
      (a, b) => new Date(b.publishedAt || b.createdAt).getTime() - new Date(a.publishedAt || a.createdAt).getTime()
    );
  }
  async getPost(id) {
    return this.posts.get(id);
  }
  async getPostBySlug(slug) {
    return Array.from(this.posts.values()).find((post) => post.slug === slug);
  }
  async createPost(insertPost) {
    const id = randomUUID();
    const post = {
      ...insertPost,
      id,
      createdAt: /* @__PURE__ */ new Date(),
      updatedAt: /* @__PURE__ */ new Date()
    };
    this.posts.set(id, post);
    return post;
  }
  // Testimonials
  async getTestimonials() {
    return Array.from(this.testimonials.values());
  }
  async createTestimonial(insertTestimonial) {
    const id = randomUUID();
    const testimonial = {
      ...insertTestimonial,
      id,
      createdAt: /* @__PURE__ */ new Date()
    };
    this.testimonials.set(id, testimonial);
    return testimonial;
  }
  // Contacts
  async getContacts() {
    return Array.from(this.contacts.values());
  }
  async createContact(insertContact) {
    const id = randomUUID();
    const contact = {
      ...insertContact,
      id,
      status: "new",
      createdAt: /* @__PURE__ */ new Date()
    };
    this.contacts.set(id, contact);
    return contact;
  }
};
var storage = new MemStorage();

// shared/schema.ts
import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
var services = pgTable("services", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(),
  category: text("category").notNull(),
  details: text("details").array().notNull(),
  imageUrl: text("image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var posts = pgTable("posts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  content: text("content").notNull(),
  excerpt: text("excerpt").notNull(),
  slug: text("slug").notNull().unique(),
  imageUrl: text("image_url"),
  publishedAt: timestamp("published_at").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});
var testimonials = pgTable("testimonials", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  clientName: text("client_name").notNull(),
  company: text("company").notNull(),
  comment: text("comment").notNull(),
  rating: integer("rating").notNull(),
  position: text("position"),
  createdAt: timestamp("created_at").defaultNow()
});
var contacts = pgTable("contacts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  company: text("company"),
  message: text("message").notNull(),
  status: text("status").default("new"),
  createdAt: timestamp("created_at").defaultNow()
});
var insertServiceSchema = createInsertSchema(services).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});
var insertPostSchema = createInsertSchema(posts).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});
var insertTestimonialSchema = createInsertSchema(testimonials).omit({
  id: true,
  createdAt: true
});
var insertContactSchema = createInsertSchema(contacts).omit({
  id: true,
  status: true,
  createdAt: true
});

// server/routes.ts
import { fromZodError } from "zod-validation-error";
async function registerRoutes(app2) {
  app2.get("/api/services", async (req, res) => {
    try {
      const services2 = await storage.getServices();
      res.json(services2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch services" });
    }
  });
  app2.get("/api/services/:id", async (req, res) => {
    try {
      const service = await storage.getService(req.params.id);
      if (!service) {
        return res.status(404).json({ message: "Service not found" });
      }
      res.json(service);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch service" });
    }
  });
  app2.get("/api/posts", async (req, res) => {
    try {
      const posts2 = await storage.getPosts();
      res.json(posts2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch posts" });
    }
  });
  app2.get("/api/posts/:id", async (req, res) => {
    try {
      const post = await storage.getPost(req.params.id);
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }
      res.json(post);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch post" });
    }
  });
  app2.get("/api/testimonials", async (req, res) => {
    try {
      const testimonials2 = await storage.getTestimonials();
      res.json(testimonials2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch testimonials" });
    }
  });
  app2.post("/api/contact", async (req, res) => {
    try {
      const validation = insertContactSchema.safeParse(req.body);
      if (!validation.success) {
        const errorMessage = fromZodError(validation.error);
        return res.status(400).json({
          message: "Validation failed",
          errors: errorMessage.toString()
        });
      }
      const contact = await storage.createContact(validation.data);
      res.status(201).json({
        message: "Contact form submitted successfully",
        id: contact.id
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to submit contact form" });
    }
  });
  app2.get("/api/contacts", async (req, res) => {
    try {
      const contacts2 = await storage.getContacts();
      res.json(contacts2);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch contacts" });
    }
  });
  const httpServer = createServer(app2);
  return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
  plugins: [
    react(),
    runtimeErrorOverlay(),
    ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
      await import("@replit/vite-plugin-cartographer").then(
        (m) => m.cartographer()
      )
    ] : []
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets")
    }
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();
function log(message, source = "express") {
  const formattedTime = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true
  });
  console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    customLogger: {
      ...viteLogger,
      error: (msg, options) => {
        viteLogger.error(msg, options);
        process.exit(1);
      }
    },
    server: serverOptions,
    appType: "custom"
  });
  app2.use(vite.middlewares);
  app2.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path2.resolve(
        import.meta.dirname,
        "..",
        "client",
        "index.html"
      );
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app2) {
  const distPath = path2.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    throw new Error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app2.use(express.static(distPath));
  app2.use("*", (_req, res) => {
    res.sendFile(path2.resolve(distPath, "index.html"));
  });
}

// server/index.ts
var app = express2();
app.use(express2.json());
app.use(express2.urlencoded({ extended: false }));
app.use((req, res, next) => {
  const start = Date.now();
  const path3 = req.path;
  let capturedJsonResponse = void 0;
  const originalResJson = res.json;
  res.json = function(bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path3.startsWith("/api")) {
      let logLine = `${req.method} ${path3} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }
      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "\u2026";
      }
      log(logLine);
    }
  });
  next();
});
(async () => {
  const server = await registerRoutes(app);
  app.use((err, _req, res, _next) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    res.status(status).json({ message });
    throw err;
  });
  if (app.get("env") === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const port = parseInt(process.env.PORT || "5000", 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true
  }, () => {
    log(`serving on port ${port}`);
  });
})();
