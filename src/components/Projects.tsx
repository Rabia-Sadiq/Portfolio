import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "AI-Powered Virtual Fashion Stylist",
      description: "A web app that recommends outfits based on undertone, mood, and weather. Built with Ruby on Rails, PostgreSQL, and local AI models.",
      technologies: ["Ruby on Rails", "Python", "Tailwind CSS", "PostgreSQL", "AI/ML"],
      featured: true
    },
    {
      title: "Zameen.com Clone", 
      description: "A MERN stack property listing platform with pages like Home, Area Guide, Map, Login/Signup.",
      technologies: ["MongoDB", "Express.js", "React.js", "Node.js"],
      featured: true
    },
    {
      title: "Quiz Game App",
      description: "Mobile quiz game developed in Kotlin using Jetpack Compose with modern UI/UX design.",
      technologies: ["Kotlin", "Jetpack Compose", "Android"],
      featured: false
    },
    {
      title: "EventMate",
      description: "An event management frontend built with clean HTML and CSS, featuring responsive design and modern layouts.",
      technologies: ["HTML", "CSS", "JavaScript"],
      featured: false
    },
    {
      title: "Personal Diary (Vintage Theme)",
      description: "A diary web app with a vintage paper UI, built with HTML, CSS, and JavaScript featuring local storage.",
      technologies: ["HTML", "CSS", "JavaScript", "Local Storage"],
      featured: false
    },
    {
      title: "MiniOlympic System",
      description: "A comprehensive database project to manage participants, games, and results with complex query operations.",
      technologies: ["MySQL", "Database Design", "SQL"],
      featured: false
    }
  ];

  return (
    <section id="projects" className="section-padding dark-section">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Featured Projects</h2>
            <div className="w-24 h-1 hero-gradient mx-auto mb-8 rounded-full"></div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A showcase of my development journey and technical capabilities
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card 
                key={index} 
                className={`card-shadow hover:card-shadow-hover transition-all duration-300 scale-hover slide-up ${
                  project.featured ? 'lg:col-span-2 md:col-span-2' : ''
                }`}
              >
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-xl text-foreground">{project.title}</CardTitle>
                    {project.featured && (
                      <Badge className="hero-gradient text-white border-0">Featured</Badge>
                    )}
                  </div>
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Github className="h-4 w-4 mr-2" />
                      Code
                    </Button>
                    <Button variant="default" size="sm" className="flex-1">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Live Demo
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;