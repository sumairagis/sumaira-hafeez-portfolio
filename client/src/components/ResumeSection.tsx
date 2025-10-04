import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const experiences = [
  {
    title: "Senior GIS Analyst",
    company: "Environmental Solutions Ltd.",
    period: "2021 - Present",
    description: [
      "Lead spatial analysis projects for environmental impact assessments",
      "Develop automated workflows for satellite image processing",
      "Mentor junior team members in GIS best practices",
    ],
  },
  {
    title: "Remote Sensing Specialist",
    company: "GeoSpatial Innovations",
    period: "2018 - 2021",
    description: [
      "Conducted land use and land cover classification using multi-spectral imagery",
      "Created custom GIS tools and scripts for data processing automation",
      "Collaborated with international teams on climate change research projects",
    ],
  },
  {
    title: "GIS Technician",
    company: "Urban Planning Department",
    period: "2016 - 2018",
    description: [
      "Maintained and updated municipal GIS databases",
      "Produced thematic maps for urban development projects",
      "Provided GIS support for various departmental initiatives",
    ],
  },
];

const education = [
  {
    degree: "Master of Science in Remote Sensing",
    institution: "University of Technology",
    period: "2014 - 2016",
    description: "Specialized in satellite image processing and spatial analysis",
  },
  {
    degree: "Bachelor of Science in Geography",
    institution: "National University",
    period: "2010 - 2014",
    description: "Focus on Geographic Information Systems and Cartography",
  },
];

const skills = [
  { name: "ArcGIS & QGIS", level: 95 },
  { name: "Remote Sensing (ERDAS, ENVI)", level: 90 },
  { name: "Python & R for Geospatial Analysis", level: 85 },
  { name: "Satellite Image Processing", level: 92 },
  { name: "Spatial Database Management", level: 88 },
  { name: "Cartography & Map Design", level: 90 },
];

export default function ResumeSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-12"
    >
      <div>
        <h2 className="text-4xl font-bold text-foreground mb-8">Experience</h2>
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <Card key={index} className="p-6" data-testid={`card-experience-${index}`}>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Briefcase className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground">{exp.title}</h3>
                  <p className="text-primary font-medium">{exp.company}</p>
                  <p className="text-sm text-muted-foreground mb-3">{exp.period}</p>
                  <ul className="space-y-2">
                    {exp.description.map((item, i) => (
                      <li key={i} className="text-foreground flex items-start">
                        <span className="text-primary mr-2">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-4xl font-bold text-foreground mb-8">Education</h2>
        <div className="space-y-6">
          {education.map((edu, index) => (
            <Card key={index} className="p-6" data-testid={`card-education-${index}`}>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-md bg-chart-2/10 flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-5 h-5 text-chart-2" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground">{edu.degree}</h3>
                  <p className="text-chart-2 font-medium">{edu.institution}</p>
                  <p className="text-sm text-muted-foreground mb-2">{edu.period}</p>
                  <p className="text-foreground">{edu.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-4xl font-bold text-foreground mb-8">Skills</h2>
        <Card className="p-6">
          <div className="space-y-6">
            {skills.map((skill, index) => (
              <div key={index} data-testid={`skill-${index}`}>
                <div className="flex justify-between mb-2">
                  <span className="font-medium text-foreground">{skill.name}</span>
                  <span className="text-sm text-muted-foreground">{skill.level}%</span>
                </div>
                <Progress value={skill.level} className="h-2" />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </motion.div>
  );
}
