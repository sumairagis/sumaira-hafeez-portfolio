import { motion } from "framer-motion";
import { Layers, Award } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: "Urban Heat Island Mapping Project",
    description: "Developed a comprehensive thermal mapping system using Landsat 8 thermal bands to identify and analyze urban heat islands in major metropolitan areas. The project included creating interactive web maps for public awareness.",
    technologies: ["Landsat 8", "QGIS", "Python", "Leaflet"],
    year: 2023,
  },
  {
    title: "Agricultural Monitoring System",
    description: "Designed and implemented an automated crop monitoring system using Sentinel-2 satellite data. The system provides farmers with real-time vegetation health indices and early warning alerts for crop stress.",
    technologies: ["Sentinel-2", "Google Earth Engine", "JavaScript", "Flask"],
    year: 2022,
  },
  {
    title: "Flood Risk Assessment Study",
    description: "Conducted comprehensive flood risk mapping using DEM analysis, historical flood data, and rainfall patterns. Created detailed flood hazard maps to support disaster management planning.",
    technologies: ["ArcGIS", "HEC-RAS", "Python", "PostGIS"],
    year: 2022,
  },
  {
    title: "Biodiversity Habitat Mapping",
    description: "Mapped critical wildlife habitats using high-resolution satellite imagery and field survey data. Developed suitability models for species conservation planning.",
    technologies: ["ERDAS Imagine", "MaxEnt", "R", "ArcGIS Pro"],
    year: 2021,
  },
];

const trainings = [
  {
    title: "Advanced Remote Sensing with Google Earth Engine",
    organization: "UN-SPIDER",
    year: 2023,
  },
  {
    title: "Machine Learning for Geospatial Analysis",
    organization: "Esri Training Center",
    year: 2022,
  },
  {
    title: "LiDAR Data Processing and Analysis",
    organization: "International Geospatial Society",
    year: 2021,
  },
  {
    title: "Drone Mapping and Photogrammetry",
    organization: "DroneDeploy Academy",
    year: 2021,
  },
];

export default function ProjectsSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-12"
    >
      <div>
        <h2 className="text-4xl font-bold text-foreground mb-2">Projects</h2>
        <p className="text-muted-foreground mb-8">
          Featured GIS and Remote Sensing projects
        </p>
        <div className="grid gap-6">
          {projects.map((project, index) => (
            <Card key={index} className="p-6 hover-elevate" data-testid={`card-project-${index}`}>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-md bg-chart-2/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <Layers className="w-5 h-5 text-chart-2" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-semibold text-foreground">
                      {project.title}
                    </h3>
                    <span className="text-sm text-muted-foreground">{project.year}</span>
                  </div>
                  <p className="text-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <Badge key={i} variant="secondary" data-testid={`badge-tech-${index}-${i}`}>
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-4xl font-bold text-foreground mb-2">Training & Certifications</h2>
        <p className="text-muted-foreground mb-8">
          Professional development and specialized training
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          {trainings.map((training, index) => (
            <Card key={index} className="p-6 hover-elevate" data-testid={`card-training-${index}`}>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-1">
                    {training.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{training.organization}</p>
                  <p className="text-sm text-muted-foreground">{training.year}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
