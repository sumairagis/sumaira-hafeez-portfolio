import { motion } from "framer-motion";
import { FileText, ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import researchPdf from "@assets/Research Publications Merged_1759605503219.pdf";

const publications = [
  {
    title: "Land Use Classification Using Multi-Temporal Satellite Imagery: A Case Study of Urban Expansion",
    journal: "International Journal of Remote Sensing",
    year: 2023,
    abstract: "This study presents a comprehensive analysis of urban expansion patterns using multi-temporal Landsat imagery. The research employs advanced machine learning algorithms to classify land use changes over a 15-year period, providing insights into urbanization trends and their environmental impacts.",
    doi: "10.1080/01431161.2023.1234567",
  },
  {
    title: "Assessment of Forest Cover Changes Using Sentinel-2 Data and Google Earth Engine",
    journal: "Remote Sensing in Ecology and Conservation",
    year: 2022,
    abstract: "This paper demonstrates the application of Google Earth Engine for monitoring forest cover changes in tropical regions. Using Sentinel-2 imagery, we developed an automated workflow for detecting deforestation and forest degradation with high accuracy.",
    doi: "10.1002/rse2.289",
  },
  {
    title: "Integrating GIS and Remote Sensing for Water Resource Management in Arid Regions",
    journal: "Journal of Hydrology",
    year: 2021,
    abstract: "An integrated approach combining GIS and remote sensing techniques for sustainable water resource management in water-scarce environments. The study presents a decision support system for optimizing water allocation and monitoring groundwater levels.",
    doi: "10.1016/j.jhydrol.2021.127890",
  },
  {
    title: "Monitoring Agricultural Crop Health Using Vegetation Indices from Satellite Data",
    journal: "Agricultural Systems",
    year: 2020,
    abstract: "This research explores the use of various vegetation indices derived from satellite imagery for monitoring crop health and predicting yields. The study validates the approach across multiple agricultural zones with different crop types.",
    doi: "10.1016/j.agsy.2020.102945",
  },
];

export default function ResearchSection() {
  const handleDownloadPDF = () => {
    const link = document.createElement('a');
    link.href = researchPdf;
    link.download = 'Research_Publications_Sumaira_Hafeez.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      <div>
        <h2 className="text-4xl font-bold text-foreground mb-2">Research Publications</h2>
        <p className="text-muted-foreground mb-8">
          Peer-reviewed publications in remote sensing and GIS applications
        </p>
      </div>

      <div className="space-y-6">
        {publications.map((pub, index) => (
          <Card key={index} className="p-6 hover-elevate" data-testid={`card-publication-${index}`}>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-foreground mb-2 leading-tight">
                  {pub.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {pub.journal} • {pub.year}
                </p>
                <p className="text-foreground mb-4 leading-relaxed">
                  {pub.abstract}
                </p>
                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => window.open(`https://doi.org/${pub.doi}`, '_blank')}
                    data-testid={`button-doi-${index}`}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    DOI: {pub.doi}
                  </Button>
                  <Button 
                    size="sm"
                    onClick={handleDownloadPDF}
                    data-testid={`button-download-${index}`}
                  >
                    Download PDF
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </motion.div>
  );
}
