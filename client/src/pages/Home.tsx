import { useState } from "react";
import ProfileSidebar from "@/components/ProfileSidebar";
import TabNavigation from "@/components/TabNavigation";
import AboutSection from "@/components/AboutSection";
import ResumeSection from "@/components/ResumeSection";
import ResearchSection from "@/components/ResearchSection";
import ProjectsSection from "@/components/ProjectsSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  const [activeTab, setActiveTab] = useState("about");

  const renderContent = () => {
    switch (activeTab) {
      case "about":
        return <AboutSection />;
      case "resume":
        return <ResumeSection />;
      case "research":
        return <ResearchSection />;
      case "projects":
        return <ProjectsSection />;
      case "contact":
        return <ContactSection />;
      default:
        return <AboutSection />;
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <ProfileSidebar />
      <main className="flex-1">
        <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
        <div className="p-8 md:p-12 lg:p-16 max-w-5xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
