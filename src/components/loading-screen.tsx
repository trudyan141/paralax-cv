import { Progress } from "@/components/ui/progress";
import { Logo } from "@/components/logo";

interface LoadingScreenProps {
  progress: number;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ progress }) => {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <Logo />
        <div className="w-48 text-center">
          <Progress value={progress} className="h-1.5" />
          <p className="mt-2 text-sm font-medium text-primary">
            {Math.round(progress)}%
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
