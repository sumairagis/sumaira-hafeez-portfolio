import { Mail, MapPin, Phone, Download, Send } from "lucide-react";
import { SiLinkedin, SiResearchgate, SiGooglescholar } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function ProfileSidebar() {
  return (
    <aside className="w-80 bg-sidebar border-r border-sidebar-border p-8 flex flex-col items-center sticky top-0 h-screen overflow-y-auto">
      <div className="w-full flex flex-col items-center gap-6">
        <Avatar className="w-32 h-32 border-4 border-primary">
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
              href="mailto:sumaira.hafeez@example.com" 
              className="hover:text-primary transition-colors truncate"
              data-testid="link-email"
            >
              sumaira.hafeez@example.com
            </a>
          </div>

          <div className="flex items-center gap-3 text-sidebar-foreground">
            <Phone className="w-4 h-4 text-primary flex-shrink-0" />
            <span className="truncate" data-testid="text-phone">+92 300 1234567</span>
          </div>

          <div className="flex items-center gap-3 text-sidebar-foreground">
            <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
            <span className="truncate" data-testid="text-location">Islamabad, Pakistan</span>
          </div>
        </div>

        <div className="w-full flex flex-col gap-3">
          <Button 
            className="w-full"
            data-testid="button-download-cv"
            onClick={() => console.log('Download CV clicked')}
          >
            <Download className="w-4 h-4 mr-2" />
            Download CV
          </Button>

          <Button 
            variant="outline" 
            className="w-full"
            data-testid="button-email-me"
            onClick={() => window.location.href = 'mailto:sumaira.hafeez@example.com'}
          >
            <Send className="w-4 h-4 mr-2" />
            Email Me
          </Button>
        </div>

        <div className="flex gap-4 mt-4">
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sidebar-foreground hover:text-primary transition-colors"
            data-testid="link-linkedin"
          >
            <SiLinkedin className="w-6 h-6" />
          </a>
          <a 
            href="https://researchgate.net" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sidebar-foreground hover:text-primary transition-colors"
            data-testid="link-researchgate"
          >
            <SiResearchgate className="w-6 h-6" />
          </a>
          <a 
            href="https://scholar.google.com" 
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
