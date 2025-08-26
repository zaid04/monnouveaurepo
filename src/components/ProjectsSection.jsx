import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "AI Sleep Detection",
    description:
      "Deep learning model that detects driver drowsiness using computer vision.",
    image: "/projects/sleep-ai.png",
    tags: ["Python", "TensorFlow", "OpenCV"],
    demoUrl: "#",
    githubUrl: "https://github.com/zaid04/sleep-detection",
  },
  {
    id: 2,
    title: "Music Popularity Analysis",
    description:
      "Data analytics project exploring trends in music popularity across countries and decades.",
    image: "/projects/music-data.png",
    tags: ["Pandas", "Matplotlib", "Data Science"],
    demoUrl: "#",
    githubUrl: "https://github.com/zaid04/music-analytics",
  },
  {
    id: 3,
    title: "Medical AI Project",
    description:
      "AI system for assisting doctors in medical image classification.",
    image: "/projects/medical-ai.png",
    tags: ["PyTorch", "Scikit-learn", "Healthcare AI"],
    demoUrl: "#",
    githubUrl: "https://github.com/zaid04/medical-ai",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of my AI and Data projects. Each one focuses on
          innovation, performance, and real-world applications.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 text-xs font-medium border rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/zaid04"
          >
            See More on GitHub <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};
