import { GraduationCap, Code, Database, Brain } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: <GraduationCap className="h-8 w-8 text-primary" />,
      title: "Education",
      description: "Final-year Computer Science student with Animation Creation"
    },
    {
      icon: <Code className="h-8 w-8 text-primary" />,
      title: "Development",
      description: "Proficient in Python development, building games, APIs, and automated solutions"
    },
    {
      icon: <Database className="h-8 w-8 text-primary" />,
      title: "Data Management",
      description: "Strong skills in SQL, PostgreSQL, and database design for data-driven applications"
    },
    {
      icon: <Brain className="h-8 w-8 text-primary" />,
      title: "Data Science",
      description: "Experienced with Pandas, Matplotlib, and data analysis for actionable insights"
    }
  ];

  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="text-gradient">Me</span>
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>
          </div>

          {/* Bio Section */}
          <div className="mb-16 slide-up">
            <div className="bg-card rounded-xl p-8 shadow-card border border-border">
              <p className="text-lg text-foreground leading-relaxed mb-4">
                I am a dedicated Computer Science student with a strong passion for technology, 
                software development, and problem-solving. I enjoy learning new tools and programming 
                languages to expand my technical skill set. I am motivated to apply my knowledge in real-world
                projects and contribute to innovative solutions that improve user experience and efficiency. 
                I am eager to gain industry experience and continuously grow into a skilled and reliable IT professional.
              </p>
              <p className="text-lg text-foreground leading-relaxed mb-4">
                My focus lies in <span className="text-primary font-semibold">Data Science</span> and 
                <span className="text-primary font-semibold"> Python development</span>, where I've 
                built projects ranging from interactive games to data APIs and comprehensive database systems. 
                I'm driven by the challenge of turning raw data into meaningful insights and creating 
                solutions that make a real impact.
              </p>
              <p className="text-lg text-foreground leading-relaxed">
                Currently seeking <span className="text-primary font-semibold">internship</span> or 
                <span className="text-primary font-semibold"> entry-level opportunities</span> where 
                I can apply my skills in data analysis, software development, and analytics to solve 
                real-world problems and continue growing as a developer.
              </p>
            </div>
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-6 shadow-card border border-border hover:border-primary transition-all duration-300 hover:shadow-glow slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
