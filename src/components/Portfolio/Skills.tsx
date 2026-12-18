import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Code, Zap, Globe, Database, Cloud, ShieldCheck, Workflow } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    { icon: Code, title: "Frontend Development", description: "Building responsive applications and reusable interfaces", skills: ["React.js","Next.js","Angular.js","TypeScript","JavaScript","Tailwind CSS","HTML5","CSS3","React Hooks","Redux","Context API","Material UI","Axios"], color: "text-blue-500" },
    { icon: Database, title: "Backend & APIs", description: "Developing services, integrations, and enterprise workflows", skills: ["Python","Java","PHP","C#","Node.js","Express.js","Laravel","Spring Boot",".NET","FastAPI","REST APIs","Microservices","Hibernate"], color: "text-green-500" },
    { icon: Database, title: "Databases & ORM", description: "Managing application data, caching, and persistence", skills: ["SQL","PostgreSQL","MySQL","MongoDB","Redis","SQL Server","Prisma","SQLAlchemy","Supabase"], color: "text-purple-500" },
    { icon: Globe, title: "CMS & E-Commerce", description: "Connecting stores, payments, and business operations", skills: ["WordPress","WooCommerce","Shopify","Liquid","October CMS","Custom Themes","Plugin Development","Shopify Apps","Payment Gateways"], color: "text-cyan-500" },
    { icon: Zap, title: "AI & Automation", description: "Building knowledge assistants and intelligent workflows", skills: ["OpenAI API","RAG","LangChain","AI Agents","Transformers","OpenCV","MediaPipe","Streamlit","Prompt Design","AI Safety"], color: "text-pink-500" },
    { icon: Cloud, title: "Cloud & Delivery", description: "Deploying and maintaining reliable applications", skills: ["AWS EC2","AWS S3","AWS Bedrock","AWS SageMaker","GCP","Azure ML","Docker","Kubernetes","MLflow","CI/CD","GitHub Actions","Git","GitHub","VPS"], color: "text-orange-500" },
    { icon: ShieldCheck, title: "Testing & Security", description: "Validating features and securing application access", skills: ["Jest","JUnit","React Testing Library","Zod","Unit Testing","JWT","OAuth 2.0","RBAC","CORS","API Security","SSL/TLS"], color: "text-blue-500" },
    { icon: Workflow, title: "Integration & Collaboration", description: "Delivering connected systems with cross-functional teams", skills: ["Apache Kafka","WebSockets","Third-party APIs","Agile","Jira","Problem-solving","Analytical Thinking","Teamwork"], color: "text-green-500" }
  ];

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Skills & <span className="bg-hero-gradient bg-clip-text text-transparent">Expertise</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A comprehensive toolkit for building exceptional digital experiences
            </p>
          </div>

          {/* Skill Categories */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {skillCategories.map((category, index) => (
              <Card 
                key={index} 
                className="p-6 bg-card-gradient backdrop-blur-sm border-border/50 shadow-soft hover:shadow-medium transition-all duration-300 hover:scale-105 group"
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-lg bg-muted group-hover:scale-110 transition-transform duration-300`}>
                    <category.icon className={`h-6 w-6 ${category.color}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-2">{category.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{category.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {category.skills.map((skill, skillIndex) => (
                        <Badge 
                          key={skillIndex} 
                          variant="outline" 
                          className="text-xs border-border/50 hover:bg-primary/10 transition-colors duration-200"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>


        </div>
      </div>
    </section>
  );
};

export default Skills;