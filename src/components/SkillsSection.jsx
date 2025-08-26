import { useState } from "react";
import { cn } from "@/lib/utils";

const skills = [
  // Programming
  { name: "Python", level: 95, category: "programming" },
  { name: "R", level: 75, category: "programming" },
  { name: "SQL", level: 85, category: "programming" },
  { name: "Java", level: 70, category: "programming" },

  // Data Science & ML
  { name: "Pandas / NumPy", level: 90, category: "datascience" },
  { name: "Scikit-learn", level: 85, category: "datascience" },
  { name: "TensorFlow", level: 80, category: "datascience" },
  { name: "PyTorch", level: 75, category: "datascience" },
  { name: "NLP (spaCy, Transformers)", level: 70, category: "datascience" },
  { name: "Computer Vision (OpenCV)", level: 70, category: "datascience" },

  // Visualization
  { name: "Matplotlib / Seaborn", level: 90, category: "visualization" },
  { name: "Plotly", level: 85, category: "visualization" },
  { name: "Tableau", level: 70, category: "visualization" },
  { name: "Power BI", level: 65, category: "visualization" },

  // Tools
  { name: "Git / GitHub", level: 90, category: "tools" },
  { name: "Docker", level: 70, category: "tools" },
  { name: "Linux", level: 75, category: "tools" },
  { name: "Jupyter Notebook", level: 95, category: "tools" },
  { name: "VS Code", level: 90, category: "tools" },
];

const categories = ["all", "programming", "datascience", "visualization", "tools"];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary"> Skills</span>
        </h2>

        {/* Category Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bg-secondary"
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, key) => (
            <div
              key={key}
              className="bg-card p-6 rounded-lg shadow-xs card-hover"
            >
              <div className="text-left mb-4">
                <h3 className="font-semibold text-lg">{skill.name}</h3>
              </div>
              <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
                  style={{ width: skill.level + "%" }}
                />
              </div>
              <div className="text-right mt-1">
                <span className="text-sm text-muted-foreground">
                  {skill.level}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
