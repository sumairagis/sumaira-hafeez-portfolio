import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Mail, MapPin, Phone } from "lucide-react";
import { SiLinkedin, SiResearchgate, SiGooglescholar } from "react-icons/si";

export default function ContactSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      <div>
        <h2 className="text-4xl font-bold text-foreground mb-2">Get In Touch</h2>
        <p className="text-muted-foreground mb-8">
          Feel free to reach out for collaborations, consultations, or just to say hello!
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 max-w-3xl">
        <Card className="p-8">
          <h3 className="text-xl font-semibold text-foreground mb-6">Contact Information</h3>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <p className="font-medium text-foreground mb-1">Email</p>
                <a 
                  href="mailto:sumaira.gis@gmail.com"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  sumaira.gis@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <p className="font-medium text-foreground mb-1">Phone</p>
                <p className="text-muted-foreground">+92 321 8345092</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <p className="font-medium text-foreground mb-1">Location</p>
                <p className="text-muted-foreground">Sheikhupura, Pakistan</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-8">
          <h3 className="text-xl font-semibold text-foreground mb-6">Connect With Me</h3>
          <div className="space-y-6">
            <a 
              href="https://www.linkedin.com/in/sumaira-hafeez-1bb87478/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-4 hover-elevate p-4 rounded-md transition-all"
              data-testid="link-linkedin-contact"
            >
              <SiLinkedin className="w-6 h-6 text-primary" />
              <div>
                <p className="font-medium text-foreground">LinkedIn</p>
                <p className="text-sm text-muted-foreground">Professional Profile</p>
              </div>
            </a>

            <a 
              href="https://www.researchgate.net/profile/Sumaira-Hafeez-6" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-4 hover-elevate p-4 rounded-md transition-all"
              data-testid="link-researchgate-contact"
            >
              <SiResearchgate className="w-6 h-6 text-primary" />
              <div>
                <p className="font-medium text-foreground">ResearchGate</p>
                <p className="text-sm text-muted-foreground">Research Publications</p>
              </div>
            </a>

            <a 
              href="https://scholar.google.com/citations?user=HbF-JOIAAAAJ&hl=en" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-4 hover-elevate p-4 rounded-md transition-all"
              data-testid="link-googlescholar-contact"
            >
              <SiGooglescholar className="w-6 h-6 text-primary" />
              <div>
                <p className="font-medium text-foreground">Google Scholar</p>
                <p className="text-sm text-muted-foreground">Citations & Papers</p>
              </div>
            </a>
          </div>
        </Card>
      </div>

      <Card className="p-6 bg-primary/5 max-w-3xl">
        <h3 className="text-lg font-semibold text-foreground mb-2">Availability</h3>
        <p className="text-muted-foreground">
          I'm available for remote sensing and GIS consultations, research collaborations, 
          and project work. Feel free to reach out via email or connect with me on LinkedIn.
        </p>
      </Card>
    </motion.div>
  );
}
