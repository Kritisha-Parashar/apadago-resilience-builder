import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home, AlertTriangle } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="glass-card p-12 rounded-3xl">
          <AlertTriangle className="h-20 w-20 text-secondary mx-auto mb-6" />
          <h1 className="mb-4 text-6xl font-bold text-primary">404</h1>
          <h2 className="mb-4 text-2xl font-semibold text-primary">Page Not Found</h2>
          <p className="mb-8 text-muted-foreground">
            Oops! The page you're looking for seems to have gone into emergency mode.
          </p>
          <Button variant="hero" size="lg" asChild>
            <a href="/">
              <Home className="mr-2 h-5 w-5" />
              Return to Safety
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
