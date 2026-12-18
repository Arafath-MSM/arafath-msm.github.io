import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, ChevronRight, MapPin } from "lucide-react";

const experiences = [
  {
    "id": "grand-compass",
    "company": "Grand Compass Holding",
    "role": "Full Stack Engineer",
    "period": "Nov 2025 - Present",
    "location": "Abu Dhabi, UAE",
    "stack": [
      "Next.js",
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "Python",
      "FastAPI",
      "WordPress",
      "Shopify",
      "REST APIs",
      "VPS",
      "Hostinger",
      "Bluehost",
      "Tasjeel"
    ],
    "highlights": [
      "Contributed to a multi-company ERP covering e-commerce, POS, invoicing, inventory, accounting, supply chain, HRMS, helpdesk, and property management using Next.js, Node.js, TypeScript, and PostgreSQL.",
      "Implemented ERP integrations, automated data synchronization, role-based permissions, approval workflows, activity logs, and WhatsApp-enabled ticketing.",
      "Designed and maintained an e-commerce ecosystem for 10+ internal brand websites, including UniqGold, UniqWatch, UniqBags, WHIFF, YAZ & Co, and Wadeem.",
      "Built custom themes, plugins, and PHP/Liquid modules with Tabby, Tamara, and MyFatoorah payment integrations, plus delivery partner API integrations including Al Baraka.",
      "Built and deployed a Python/FastAPI customer-support chatbot using OpenAI and RAG over company documents, with conversation logging, fallback responses, and website integration.",
      "Managed hosting environments across Hostinger, Bluehost, and Tasjeel, including VPS deployment, server maintenance, domain and DNS management, SSL certificates, and CDN configuration.",
      "Managed website and database backups, hosting administration, application updates, production troubleshooting, and performance tuning to support reliable daily operations."
    ]
  },
  {
    "id": "fydblock",
    "company": "FydBlock",
    "role": "Full Stack AI Engineer",
    "period": "Nov 2024 - Nov 2025",
    "location": "Dubai, UAE",
    "stack": [
      "Python",
      "Next.js",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "Docker",
      "React.js",
      "Java",
      "Spring Boot"
    ],
    "highlights": [
      "Developed full-stack features for a crypto trading and market intelligence platform, including backend APIs, historical market analysis, trading signals, and responsive dashboards.",
      "Integrated market data, news, and social media APIs with automated content generation, media processing, scheduling, and publishing workflows.",
      "Built a customer-facing knowledge-base chatbot and used PostgreSQL, Supabase, Redis, FastAPI, Docker, and OpenAI integrations.",
      "Contributed to Karstation’s Admin, Vendor, and Technical portals, delivering 10+ modules across vehicle services, spare parts, workshop operations, invoicing, and finance.",
      "Integrated Spring Boot microservices with React, Apache Kafka, and WebSockets, improving system response speed by 80%.",
      "Resolved 50+ frontend, backend, and API issues and supported AWS EC2/S3 deployments within Agile teams."
    ]
  },
  {
    "id": "codelantic",
    "company": "Codelantic",
    "role": "Full Stack Developer",
    "period": "Jun 2023 - Nov 2024",
    "location": "Colombo, Sri Lanka",
    "stack": [
      "Laravel",
      "Node.js",
      "October CMS",
      "MySQL",
      "MongoDB",
      "Python",
      "FastAPI",
      "OpenAI API"
    ],
    "highlights": [
      "Built frontend and Node.js backend modules for Franco Web, including responsive storefronts and product, order, and user administration.",
      "Developed Mojo Homes property listings, agent management, and lead generation with Laravel, October CMS, and MongoDB; introduced an API bridge to resolve data synchronization issues.",
      "Improved Mojo Homes SEO and loading efficiency, contributing to 35% higher traffic retention.",
      "Enhanced CHHCA UK and Ezhuna using Laravel, MySQL, and Bootstrap; reduced crashes by 30% and user errors by 40% through PHP refactoring and validation.",
      "Contributed to HireHero with a RAG support chatbot, LangChain agents, resume parsing, candidate matching, and OpenCV/MediaPipe interview analysis.",
      "Supported AI deployment pipelines with model versioning, monitoring, and distributed training techniques."
    ]
  },
  {
    id: "codelantic-intern",
    company: "Codelantic (Pvt) Ltd",
    role: "Intern Software Engineer",
    period: "Jun 2022 - Dec 2022",
    location: "Colombo, Sri Lanka",
    stack: ["PHP", "Laravel", "React", "MySQL"],
    highlights: [
      "Contributed to the Codelantic official website using Laravel and React, supporting UI integration, reusable components, and backend-driven content updates.",
      "Worked on Ilford BID with PHP, Laravel, and MySQL, helping deliver business-focused web features and stable data handling.",
      "Assisted senior engineers with debugging, testing, and feature refinements, improving reliability across internal and client-facing deliverables.",
      "Strengthened my practical foundation in full-stack development by collaborating on production tasks, database work, and day-to-day issue resolution."
    ]
  }
];

const Experience = () => {
  const [activeExperience, setActiveExperience] = useState(experiences[0].id);

  const currentExperience =
    experiences.find((item) => item.id === activeExperience) ?? experiences[0];

  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <Briefcase className="h-4 w-4" />
              Work Experience
            </div>
            <h2 className="mt-6 text-4xl md:text-5xl font-bold">
              Where I&apos;ve <span className="bg-hero-gradient bg-clip-text text-transparent">Worked</span>
            </h2>
            <p className="mt-4 text-xl text-muted-foreground max-w-2xl mx-auto">
              A snapshot of the teams, products, and platforms I&apos;ve helped build across e-commerce, ERP, and CRM systems.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
            <div className="flex flex-col gap-2 border-l border-border/60 pl-4">
              {experiences.map((experience) => {
                const isActive = experience.id === currentExperience.id;

                return (
                  <button
                    key={experience.id}
                    onClick={() => setActiveExperience(experience.id)}
                    className={`relative rounded-r-lg px-4 py-4 text-left transition-all duration-300 ${
                      isActive
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-muted/40 hover:text-foreground"
                    }`}
                  >
                    <span
                      className={`absolute left-[-17px] top-0 h-full w-1 rounded-full ${
                        isActive ? "bg-primary" : "bg-transparent"
                      }`}
                    />
                    <div className="font-semibold">{experience.company}</div>
                    <div className="mt-1 text-sm">{experience.role}</div>
                  </button>
                );
              })}
            </div>

            <Card className="p-8 bg-card-gradient backdrop-blur-sm border-border/50 shadow-medium">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="text-2xl font-semibold">
                    {currentExperience.role}{" "}
                    <span className="bg-hero-gradient bg-clip-text text-transparent">
                      @ {currentExperience.company}
                    </span>
                  </h3>
                  <p className="mt-2 text-base text-muted-foreground">{currentExperience.period}</p>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  {currentExperience.location}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {currentExperience.stack.map((item) => (
                  <Badge key={item} variant="outline" className="border-border/50 px-3 py-1">
                    {item}
                  </Badge>
                ))}
              </div>

              <div className="mt-8 space-y-4">
                {currentExperience.highlights.map((highlight) => (
                  <div key={highlight} className="flex items-start gap-3">
                    <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-primary" />
                    <p className="text-muted-foreground leading-relaxed">{highlight}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
