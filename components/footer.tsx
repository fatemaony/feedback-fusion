import { Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="border-t bg-background mt-auto">
      <div className="container mx-auto px-4 py-4 sm:py-5">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 text-center sm:text-left">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
            <span>Made with</span>
            <Heart className="h-3 w-3 sm:h-4 sm:w-4 text-red-500 fill-red-500 flex-shrink-0" />
            <span>by Fatema</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
            <span>© {currentYear} Feedback Fusion. All rights reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}