import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Eye, Bot } from "lucide-react";
import karUIImage from "@/assets/kar_ui.png";
import resturentUIImage from "@/assets/restaurant .png";
import ecommerUIImage from "@/assets/e-commerce-franco.png";
import UEMSUIImage from "@/assets/UEMS.png";
import travelUIImage from "@/assets/Travel-app.png";
import foodDUIImage from "@/assets/foodD.png";
import resturentUIUXUIImage from "@/assets/restarrent-ui-ux.png";
import textofiaUIImage from "@/assets/textofia.png";
import bmiCalculatorUIImage from "@/assets/BMI calculator.png";
import mojoHomesUIImage from "@/assets/mojo-homes.png";
import chenaiHolisticHomeCareUIImage from "@/assets/chennai.png";
import mojoHomeUIUXUIImage from "@/assets/mojo-ui-ux.png";
import ecommasUIImgage from "@/assets/ecomaas.png";
import NemraUIImage from "@/assets/Nemra.png";
import ilfordUIImage from "@/assets/ilford.png";
import uniqgoldUIImage from "@/assets/uniqgold.png";
import gchErpUIImage from "@/assets/gch-erp.png";
import customerSupportImage from "@/assets/customer-support.jpg";
import marketIntelligenceImage from "@/assets/market-intelligence.jpg";
import recruitmentImage from "@/assets/recruitment-interview.jpg";

const Portfolio = () => {
  const [filter, setFilter] = useState("all");
  const INITIAL_COUNT = 6;
  const LOAD_STEP = 6;
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);

  const isLinkAvailable = (url: string) => Boolean(url && url.trim() !== "" && url !== "#");

  const projects = [
{
  "id": 18,
  "title": "AI Customer Support & Knowledge Base",
  "description": "Company knowledge assistant built with Python, FastAPI, OpenAI, and RAG. Indexes documents, retrieves relevant information, and answers website inquiries with conversation logging, fallbacks, and prompt controls.",
  "category": "ai",
  "technologies": [
    "Python",
    "FastAPI",
    "OpenAI API",
    "RAG"
  ],
  "image": customerSupportImage,
  "imageAlt": "Customer support professional working with a headset and laptop",
  "liveUrl": "#",
  "githubUrl": "#",
  "featured": true
},
{
  "id": 19,
  "title": "Crypto Trading & Market Intelligence",
  "description": "Full-stack platform for market data analysis, automated trading signals, dashboards, and content automation. Integrates market, news, and social APIs with generation, media processing, scheduling, publishing, and a support chatbot.",
  "category": "ai",
  "technologies": [
    "Next.js",
    "Python",
    "FastAPI",
    "PostgreSQL",
    "Supabase",
    "Redis",
    "Docker",
    "OpenAI API"
  ],
  "image": marketIntelligenceImage,
  "imageAlt": "Financial market charts displayed on a trading screen",
  "liveUrl": "#",
  "githubUrl": "#",
  "featured": true
},
{
  "id": 20,
  "title": "HireHero — AI Recruitment Platform",
  "description": "Recruitment platform with a RAG support chatbot, LangChain job-search agents, transformer-based resume parsing and candidate matching, and pose and gesture analysis for AI interviews. Includes model versioning and deployment monitoring.",
  "category": "ai",
  "technologies": [
    "Python",
    "FastAPI",
    "LangChain",
    "SQLAlchemy",
    "Streamlit",
    "OpenAI API",
    "OpenCV",
    "MediaPipe"
  ],
  "image": recruitmentImage,
  "imageAlt": "Recruiters conducting an online interview with laptops",
  "liveUrl": "#",
  "githubUrl": "#",
  "featured": true
},
    
    {
      id: 1,
      title: "Karstation Web App",
      description: "Enterprise workshop platform with Admin, Vendor, and Technical portals and 10+ service, spare parts, invoicing, and finance modules. React and Spring Boot microservices use Kafka and WebSockets for real-time updates.",
      image: karUIImage,
      category: "web",
      technologies: ["React.js", "Java", "Spring Boot", "Microservices", "Kafka", "WebSockets", "MySQL", "AWS EC2/S3"],
      liveUrl: "https://qakarvendor.itaffix.com/login",
      githubUrl: "https://github.com/Arafath-MSM/kar_ui",
      featured: false
    },
    {
      id: 2,
      title: "Food Delivery App",
      description: "Cross-platform food delivery application built with Flutter, Dart, and Firebase.",
      image: foodDUIImage,
      category: "mobile",
      technologies: ["Flutter", "Dart", "Firebase"],
      liveUrl: "#",
      githubUrl: "https://github.com/Arafath-MSM/foodD_User",
      featured: true
    },
    {
      id: 3,
      title: "Restaurant-UI-UX-Light-Dark-Theme ",
      description: "Restaurant UI/UX with light and dark theme.",
      image: resturentUIUXUIImage,
      category: "design",
      technologies: ["Figma", "Adobe CC", "Brand Strategy"],
      liveUrl: "#",
      githubUrl: "https://github.com/Arafath-MSM/Restaurant-UI-UX-Light-Dark-Theme",
      featured: false
    },
    {
      id: 4,
      title: "Restaurant Website",
      description: "Elegant restaurant website with online reservations, menu management, and customer reviews.",
      image: resturentUIImage,
      category: "web",
      technologies: ["React.js", "Dot Net", "SQL Server"],
      liveUrl: "#",
      githubUrl: "https://github.com/Arafath-MSM/Yarl-Vide-ui",
      featured: false
    },
    {
      id: 5,
      title: "University Event Management System",
      description: "Secure university event management system with event creation, registration, and management features.",
      image: UEMSUIImage,
      category: "web",
      technologies: ["React", "TypeScript", "php", "MySQL"],
      liveUrl: "#",
      githubUrl: "https://github.com/Arafath-MSM/University-Event-Management-system",
      featured: true
    },
    {
      id: 6,
      title: "Travel App",
      description: "Travel app with booking and payment integration.",
      image: travelUIImage,
      category: "mobile",
      technologies: ["Flutter", "Dart", "Firebase"],
      liveUrl: "#",
      githubUrl: "https://github.com/Arafath-MSM/Travel-App",
      featured: true
    },
    {
      id: 7,
      title: "Textofia Web",
      description: "Textofia platform consists core text analytics, a digital content conversion pipeline and domain specific solutions with generative AI.",
      image: textofiaUIImage,
      category: "web",
      technologies: ["React.js", "Laravel", "MySQL"],
      liveUrl: "https://textofia.com/",
      githubUrl: "https://github.com/Arafath-MSM/textofia",
      featured: true
    },
    {
      id: 8,
      title: "BMI calculator app",
      description: "BMI calculator app with BMI calculation and BMI category.",
      image: bmiCalculatorUIImage,
      category: "mobile",
      technologies: ["Flutter", "Dart", "Firebase"],
      liveUrl: "#",
      githubUrl: "https://github.com/Arafath-MSM/BMI-Calculator",
      featured: true
    },
    {
      id: 9,
      title: "Mojo Homes ",
      description: "Real estate platform with property listings, agent management, and lead generation. A custom API bridge synchronizes Laravel and October CMS, while SEO and loading improvements contributed to 35% higher traffic retention.",
      image: mojoHomesUIImage,
      category: "web",
      technologies: ["Laravel", "October CMS", "MongoDB"],
      liveUrl: "https://dev.mojohomes.com.au/",
      githubUrl: "#",
      featured: false
    },
    {
      id: 10,
      title: "Chenai Holistic Home Care ",
      description: "Home care services website enhanced with responsive layouts, improved form validation, and refactored PHP backend workflows.",
      image: chenaiHolisticHomeCareUIImage,
      category: "web",
      technologies: ["Laravel", "PHP", "MySQL", "Bootstrap"],
      liveUrl: "https://www.chhca.co.uk/",
      githubUrl: "#",
      featured: false
    },
    {
      id: 11,
      title: "Franco Web — E-Commerce Platform",
      description: "E-commerce platform with responsive storefronts, advanced filtering, payment integration, and admin modules for product, order, and user management. Contributed frontend and Node.js backend features.",
      image: ecommerUIImage,
      category: "web",
      technologies: ["Laravel", "Node.js", "MySQL"],
      liveUrl: "https://www.franco.lk/",
      githubUrl: "#",
      featured: true
    },
    {
      id: 12,
      title: "Mojo Home UI Design",
      description: "Mojo Home UI Design is a UI design for a home care company.",
      image: mojoHomeUIUXUIImage,
      category: "design",
      technologies: ["Figma", "UI/UX", "user Experience"],
      liveUrl: "https://dev.mojohomes.com.au/",
      githubUrl: "#",
      featured: false
    },
    {
      id: 13,
      title: "Ecomaas Web",
      description: "Marketing site for a multichannel e-commerce platform",
      image: ecommasUIImgage,
      category: "web",
      technologies: ["React", "Laravel", "SCSS", "MySQL"],
      liveUrl: "https://www.ecomaas.co.uk/",
      githubUrl: "#",
      featured: false
    },
    {
      id: 14,
      title: "Nemra Properties",
      description: "FULLY FLEDGED property development and construction firm",
      image: NemraUIImage,
      category: "web",
      technologies: ["PHP", "Wordpress", "MySQL", "Elementor"],
      liveUrl: "https://www.nemra.lk/",
      githubUrl: "#",
      featured: false
    },
    {
      id: 15,
      title: "Ilford BID UK",
      description: "Ilford is a lively, vibrant town centre offering a mix of shopping, dining, entertainment, and unique independent stores",
      image: ilfordUIImage,
      category: "web",
      technologies: ["PHP", "Wordpress", "MySQL", "Custom Themes"],
      liveUrl: "https://www.ilfordbid.com/",
      githubUrl: "#",
      featured: false
    },
    {
      id: 16,
      title: "UniqGold — Multi-brand E-Commerce",
      description: "Multi-brand e-commerce ecosystem supporting 10+ WordPress, WooCommerce, and Shopify stores. Integrated third-party payment APIs including Tabby, Tamara, and MyFatoorah, alongside delivery partner APIs such as Al Baraka. Built custom PHP/Liquid modules, themes, and plugins for product filtering, SKU-based discounts, multi-currency pricing, loyalty rewards, and connected checkout and delivery workflows.",
      image: uniqgoldUIImage,
      category: "web",
      technologies: ["PHP", "Laravel", "WordPress", "WooCommerce", "Shopify", "Liquid", "MySQL", "REST APIs", "Tabby", "Tamara", "MyFatoorah", "Delivery APIs"],
      liveUrl: "https://uniqgold.ae/",
      githubUrl: "#",
      featured: false
    },
    {
      id: 17,
      title: "GCH — Multi-company ERP",
      description: "Multi-company ERP covering e-commerce, POS, accounting and finance, supply chain, HRMS, property management, and WhatsApp-integrated helpdesk workflows. Includes automated store synchronization, role-based access, approvals, and activity logs.",
      image: gchErpUIImage,
      category: "erp-crm",
      technologies: ["Next.js", "Node.js", "TypeScript", "PostgreSQL", "REST APIs", "VPS"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true
    },

  ];

  const projectOrder = [17, 16, 18, 19, 1, 20];
  projects.sort((a, b) => {
    const rank = (id: number) => { const i = projectOrder.indexOf(id); return i === -1 ? projectOrder.length : i; };
    return rank(a.id) - rank(b.id);
  });

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "web", label: "Web Development" },
    { id: "erp-crm", label: "ERP & CRM" },
    { id: "mobile", label: "Mobile Apps" },
    { id: "design", label: "UI/UX Design" },
    { id: "ai", label: "AI & Automation" }
  ];

  const filteredProjects = filter === "all" 
    ? projects 
    : projects.filter(project => project.category === filter);

  const visibleProjects = filteredProjects.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProjects.length;

  useEffect(() => {
    setVisibleCount(INITIAL_COUNT);
  }, [filter]);

  return (
    <section id="portfolio" className="py-20 bg-subtle-gradient">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              My <span className="bg-hero-gradient bg-clip-text text-transparent">Portfolio</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              A showcase of projects that demonstrate my skills and passion for creating exceptional digital experiences
            </p>

            {/* Filter Buttons */}
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={filter === category.id ? "default" : "outline"}
                  onClick={() => setFilter(category.id)}
                  className="transition-all duration-300 hover:scale-105"
                >
                  {category.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleProjects.map((project) => (
              <Card 
                key={project.id} 
                className="group overflow-hidden bg-card-gradient backdrop-blur-sm border-border/50 shadow-soft hover:shadow-strong transition-all duration-300 hover:scale-105"
              >
                <div className="relative overflow-hidden">
                  {project.image ? (
                    <img src={project.image} alt={project.imageAlt ?? project.title} className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110" loading="lazy" />
                  ) : (
                    <div className="flex h-48 items-center justify-center bg-hero-gradient" aria-hidden="true">
                      <Bot className="h-20 w-20 text-primary-foreground/80" />
                    </div>
                  )}
                  {project.featured && (
                    <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                      Featured
                    </Badge>
                  )}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex space-x-4">
                      {isLinkAvailable(project.liveUrl) ? (
                        <Button size="sm" variant="secondary" className="hover:scale-110 transition-transform duration-200" asChild>
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" title="Open live preview">
                            <Eye className="h-4 w-4 mr-2" />
                            Preview
                          </a>
                        </Button>
                      ) : (
                        <Button size="sm" variant="secondary" className="transition-transform duration-200 opacity-60" disabled title="Preview link not available">
                          <Eye className="h-4 w-4 mr-2" />
                          Preview
                        </Button>
                      )}
                      {isLinkAvailable(project.githubUrl) ? (
                        <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10 hover:scale-110 transition-all duration-200" asChild>
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" title="View source code">
                            <Github className="h-4 w-4 mr-2" />
                            Code
                          </a>
                        </Button>
                      ) : (
                        <Button size="sm" variant="outline" className="border-white/20 text-white transition-all duration-200 opacity-60" disabled title="Code link not available">
                          <Github className="h-4 w-4 mr-2" />
                          Code
                        </Button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, index) => (
                      <Badge key={index} variant="outline" className="text-xs border-border/50">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex space-x-2">
                    {isLinkAvailable(project.liveUrl) ? (
                      <Button size="sm" variant="ghost" className="p-2 hover:bg-primary/10" asChild>
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" title="Open live preview">
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    ) : (
                      <Button size="sm" variant="ghost" className="p-2 opacity-50" disabled title="Preview link not available">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    )}
                    {isLinkAvailable(project.githubUrl) ? (
                      <Button size="sm" variant="ghost" className="p-2 hover:bg-primary/10" asChild>
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" title="View source code">
                          <Github className="h-4 w-4" />
                        </a>
                      </Button>
                    ) : (
                      <Button size="sm" variant="ghost" className="p-2 opacity-50" disabled title="Code link not available">
                        <Github className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            {hasMore ? (
              <Button
                variant="outline"
                size="lg"
                className="hover:scale-105 transition-all duration-300"
                onClick={() => setVisibleCount((c) => Math.min(c + LOAD_STEP, filteredProjects.length))}
              >
                View More Projects
              </Button>
            ) : (
              filteredProjects.length > INITIAL_COUNT && (
                <Button
                  variant="outline"
                  size="lg"
                  className="hover:scale-105 transition-all duration-300"
                  onClick={() => setVisibleCount(INITIAL_COUNT)}
                >
                  Show Less
                </Button>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
