import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { MapPin, FileText, Users } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-secondary/10">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center space-y-6 max-w-4xl mx-auto">
          <div className="inline-block p-3 bg-primary/10 rounded-full mb-4">
            <MapPin className="h-12 w-12 text-primary" />
          </div>
          <h1 className="text-5xl font-bold tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Smart Village Grievance System
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Empowering villages with efficient complaint management and resolution tracking
          </p>
          
          <div className="flex gap-4 justify-center mt-8">
            <Button size="lg" onClick={() => navigate("/auth")}>
              Officer Login
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate("/auth")}>
              Submit Complaint
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="p-6 bg-card rounded-lg border shadow-sm hover:shadow-lg transition-shadow">
              <FileText className="h-8 w-8 text-primary mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Track Complaints</h3>
              <p className="text-sm text-muted-foreground">
                Monitor all village complaints in real-time with detailed status updates
              </p>
            </div>
            <div className="p-6 bg-card rounded-lg border shadow-sm hover:shadow-lg transition-shadow">
              <Users className="h-8 w-8 text-primary mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Officer Management</h3>
              <p className="text-sm text-muted-foreground">
                Assign and manage officers for efficient complaint resolution
              </p>
            </div>
            <div className="p-6 bg-card rounded-lg border shadow-sm hover:shadow-lg transition-shadow">
              <MapPin className="h-8 w-8 text-primary mx-auto mb-4" />
              <h3 className="font-semibold mb-2">Village-Wide Coverage</h3>
              <p className="text-sm text-muted-foreground">
                Comprehensive coverage across all villages with location tracking
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
