import { Button } from "@/components/Button";

export const HomeButton = () => {
  return (
    <a href="/" className="fixed right-4 top-4 sm:right-6 sm:top-6 z-50">
      <Button size="sm" className="glow-home-btn hover-float">
        Home
      </Button>
    </a>
  );
};
