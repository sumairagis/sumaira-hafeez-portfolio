import { Mail, MapPin, Phone, Download, Send } from "lucide-react";
import { SiLinkedin, SiResearchgate, SiGooglescholar } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import profilePhoto from "@assets/Pic_1759605379594.jpg";
import cvPdf from "@assets/Sumaira Hafeez CV_1759605402272.pdf";

export default function ProfileSidebar() {
  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = cvPdf;
    link.download = 'Sumaira_Hafeez_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <aside className="w-80 bg-sidebar border-r border-sidebar-border p-8 flex flex-col items-center sticky top-0 h-screen overflow-y-auto">
      <div className="w-full flex flex-col items-center gap-6">
        <Avatar className="w-32 h-32 border-4 border-primary">
          <AvatarImage 
            src={profilePhoto} 
            alt="Sumaira Hafeez" 
            className="object-cover object-center"
          />
          <AvatarFallback className="bg-gradient-to-br from-primary to-chart-2 text-primary-foreground text-4xl font-bold">
            SH
          </AvatarFallback>
        </Avatar>

        <div className="text-center">
          <h1 className="text-3xl font-bold text-sidebar-foreground mb-2">
            Sumaira Hafeez
          </h1>
          <p className="text-lg text-muted-foreground">
            Remote Sensing & GIS Specialist
          </p>
        </div>

        <div className="w-full space-y-3 text-sm">
          <div className="flex items-center gap-3 text-sidebar-foreground">
            <Mail className="w-4 h-4 text-primary flex-shrink-0" />
            <a 
              href="mailto:sumaira.gis@gmail.com" 
              className="hover:text-primary transition-colors truncate"
              data-testid="link-email"
            >
              sumaira.gis@gmail.com
            </a>
          </div>

          <div className="flex items-center gap-3 text-sidebar-foreground">
            <Phone className="w-4 h-4 text-primary flex-shrink-0" />
            <span className="truncate" data-testid="text-phone">+92 321 8345092</span>
          </div>

          <div className="flex items-center gap-3 text-sidebar-foreground">
            <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
            <span className="truncate" data-testid="text-location">Sheikhupura, Pakistan</span>
          </div>
        </div>

        <div className="w-full flex flex-col gap-3">
          <Button 
            className="w-full"
            data-testid="button-download-cv"
            onClick={handleDownloadCV}
          >
            <Download className="w-4 h-4 mr-2" />
            Download CV
          </Button>

          <Button 
            variant="outline" 
            className="w-full"
            data-testid="button-email-me"
            onClick={() => window.location.href = 'mailto:sumaira.gis@gmail.com'}
          >
            <Send className="w-4 h-4 mr-2" />
            Email Me
          </Button>
        </div>

        <div className="flex gap-4 mt-4">
          <a 
            href="https://www.linkedin.com/in/sumaira-hafeez-1bb87478/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sidebar-foreground hover:text-primary transition-colors"
            data-testid="link-linkedin"
          >
            <SiLinkedin className="w-6 h-6" />
          </a>
          <a 
            href="https://www.researchgate.net/profile/Sumaira-Hafeez-6" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sidebar-foreground hover:text-primary transition-colors"
            data-testid="link-researchgate"
          >
            <SiResearchgate className="w-6 h-6" />
          </a>
          <a 
            href="https://scholar.google.com/citations?user=HbF-JOIAAAAJ&hl=en" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sidebar-foreground hover:text-primary transition-colors"
            data-testid="link-googlescholar"
          >
            <SiGooglescholar className="w-6 h-6" />
          </a>
        </div>
      </div>
    </aside>
  );
}
