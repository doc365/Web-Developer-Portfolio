import { Calendar, MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

export function Experience() {
  const experiences = [
    {
      title: "Senior Full-Stack Developer",
      company: "TechCorp Solutions",
      location: "San Francisco, CA",
      period: "2022 - Present",
      description: "Lead development of customer-facing web applications serving 100K+ users. Architected microservices infrastructure and mentored junior developers.",
      technologies: ["React", "Node.js", "AWS", "PostgreSQL", "Docker"]
    },
    {
      title: "Frontend Developer",
      company: "Digital Innovations",
      location: "Austin, TX",
      period: "2020 - 2022",
      description: "Built responsive web applications and improved performance by 40%. Collaborated with design teams to implement pixel-perfect UI components.",
      technologies: ["Vue.js", "TypeScript", "Sass", "Jest", "Figma"]
    },
    {
      title: "Junior Web Developer",
      company: "StartupXYZ",
      location: "Remote",
      period: "2019 - 2020",
      description: "Developed and maintained company website and internal tools. Gained experience in full-stack development and agile methodologies.",
      technologies: ["JavaScript", "Express.js", "MongoDB", "Bootstrap"]
    }
  ];

  const education = [
    {
      degree: "Bachelor of Science in Computer Science",
      school: "University of California, Berkeley",
      period: "2015 - 2019",
      description: "Graduated Magna Cum Laude. Specialized in software engineering and database systems."
    }
  ];

  const certifications = [
    "AWS Certified Solutions Architect",
    "Google Cloud Professional Developer",
    "Meta Frontend Developer Professional Certificate"
  ];

  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience & Education</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My professional journey and continuous learning path
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Work Experience */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-semibold mb-6">Work Experience</h3>
            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <Card key={index} className="relative">
                  <CardHeader>
                    <CardTitle className="text-lg">{exp.title}</CardTitle>
                    <div className="space-y-1">
                      <div className="font-semibold text-primary">{exp.company}</div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4 mr-1" />
                        {exp.location}
                        <Calendar className="h-4 w-4 ml-4 mr-1" />
                        {exp.period}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold mb-6">Education</h3>
              {education.map((edu, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <h4 className="font-semibold mb-2">{edu.degree}</h4>
                    <div className="text-primary font-medium mb-1">{edu.school}</div>
                    <div className="text-sm text-muted-foreground mb-3">{edu.period}</div>
                    <p className="text-sm">{edu.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-6">Certifications</h3>
              <Card>
                <CardContent className="p-6">
                  <div className="space-y-3">
                    {certifications.map((cert, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                        <span className="text-sm">{cert}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}