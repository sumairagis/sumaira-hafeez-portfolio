import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

export default function AboutSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      <div>
        <h2 className="text-4xl font-bold text-foreground mb-6">About Me</h2>
        <div className="space-y-4 text-foreground leading-relaxed">
          <p>
            I am a dedicated Remote Sensing and GIS Specialist with extensive experience in geospatial analysis, 
            satellite image processing, and environmental monitoring. My work focuses on leveraging cutting-edge 
            technology to address complex spatial challenges and contribute to sustainable development.
          </p>
          <p>
            With a strong foundation in Geographic Information Systems and Remote Sensing technologies, I have 
            successfully completed numerous projects involving land use classification, environmental impact 
            assessment, and spatial data analysis. My expertise spans across various GIS software platforms 
            including ArcGIS, QGIS, and ERDAS Imagine.
          </p>
          <p>
            I am passionate about using geospatial technology to solve real-world problems and contribute to 
            evidence-based decision-making in environmental management and urban planning.
          </p>
        </div>
      </div>

      <div>
        <h3 className="text-2xl font-semibold text-foreground mb-4">What I Do</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6 hover-elevate" data-testid="card-service-1">
            <h4 className="text-xl font-semibold text-foreground mb-2">Remote Sensing Analysis</h4>
            <p className="text-muted-foreground">
              Advanced satellite image processing and interpretation for environmental monitoring and land cover analysis.
            </p>
          </Card>

          <Card className="p-6 hover-elevate" data-testid="card-service-2">
            <h4 className="text-xl font-semibold text-foreground mb-2">GIS Mapping</h4>
            <p className="text-muted-foreground">
              Creating detailed spatial maps and geodatabases for various applications including urban planning and resource management.
            </p>
          </Card>

          <Card className="p-6 hover-elevate" data-testid="card-service-3">
            <h4 className="text-xl font-semibold text-foreground mb-2">Spatial Data Analysis</h4>
            <p className="text-muted-foreground">
              Performing complex spatial analyses to extract meaningful insights from geospatial datasets.
            </p>
          </Card>

          <Card className="p-6 hover-elevate" data-testid="card-service-4">
            <h4 className="text-xl font-semibold text-foreground mb-2">Environmental Monitoring</h4>
            <p className="text-muted-foreground">
              Utilizing geospatial tools to monitor environmental changes and assess ecological impacts.
            </p>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
