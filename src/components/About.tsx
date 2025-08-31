import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Code, Brain, Smartphone } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: <Code className="h-8 w-8 text-primary" />,
      title: "Web Development",
      description: "MERN stack, Ruby on Rails, and modern frontend frameworks"
    },
    {
      icon: <Brain className="h-8 w-8 text-primary" />,
      title: "AI & Machine Learning",
      description: "Python, NumPy, and building intelligent applications"
    },
    {
      icon: <Smartphone className="h-8 w-8 text-primary" />,
      title: "Mobile Development",
      description: "Java, Kotlin, and cross-platform solutions"
    },
    {
      icon: <GraduationCap className="h-8 w-8 text-primary" />,
      title: "BSIT Student",
      description: "Continuously learning and growing in technology"
    }
  ];

  return (
    <section id="about" className="section-padding bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">About Me</h2>
            <div className="w-24 h-1 hero-gradient mx-auto mb-8 rounded-full"></div>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="slide-up">
              <p className="text-lg leading-relaxed mb-6 text-muted-foreground">
                I'm a BSIT student with a growing expertise in <strong className="text-primary">Web Development, Artificial Intelligence, and Mobile Applications</strong>. My journey started with frontend design and database systems, and over time, I explored MERN stack development, Ruby on Rails, AI-powered apps, and mobile projects in Java and Kotlin.
              </p>
              
              <p className="text-lg leading-relaxed mb-6 text-muted-foreground">
                Currently, I'm working on an <strong className="text-primary">AI-Powered Virtual Fashion Stylist</strong>, a project that brings together my skills in AI, Rails, and web development.
              </p>
              
              <p className="text-lg leading-relaxed text-muted-foreground">
                My vision is simple: <em className="text-primary font-semibold">to build intelligent, user-friendly digital solutions that solve real-life problems.</em>
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 slide-up">
              {highlights.map((item, index) => (
                <Card key={index} className="card-shadow hover:card-shadow-hover transition-all duration-300 scale-hover">
                  <CardContent className="p-6 text-center">
                    <div className="mb-4 flex justify-center">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-foreground">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;