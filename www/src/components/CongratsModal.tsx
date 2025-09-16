import { CheckCircle, Trophy, Target, Clock } from "lucide-react";
import { Button } from "./ui/button";

interface CongratsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onContinue: () => void;
  stats: {
    wpm: number;
    accuracy: number;
    time: number;
  };
  levelTitle: string;
}

const CongratsModal = ({ isOpen, onClose, onContinue, stats, levelTitle }: CongratsModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-3xl p-8 max-w-md w-full text-center animate-in zoom-in duration-300">
        <div className="mb-6">
          <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-accent to-accent/80 rounded-full flex items-center justify-center">
            <Trophy className="w-10 h-10 text-accent-foreground" />
          </div>
          <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-accent to-accent/80 bg-clip-text text-transparent">
            Congratulations!
          </h2>
          <p className="text-muted-foreground">
            You've completed <span className="font-semibold text-foreground">{levelTitle}</span>
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="text-center p-4 bg-gradient-to-br from-primary/10 to-primary-glow/10 rounded-xl">
            <Target className="w-6 h-6 mx-auto mb-2 text-primary" />
            <div className="text-2xl font-bold text-primary">{stats.wpm}</div>
            <div className="text-sm text-muted-foreground">WPM</div>
          </div>
          
          <div className="text-center p-4 bg-gradient-to-br from-accent/10 to-accent/20 rounded-xl">
            <CheckCircle className="w-6 h-6 mx-auto mb-2 text-accent" />
            <div className="text-2xl font-bold text-accent">{stats.accuracy}%</div>
            <div className="text-sm text-muted-foreground">Accuracy</div>
          </div>
          
          <div className="text-center p-4 bg-gradient-to-br from-foreground/10 to-foreground/20 rounded-xl">
            <Clock className="w-6 h-6 mx-auto mb-2 text-foreground" />
            <div className="text-2xl font-bold text-foreground">{stats.time}s</div>
            <div className="text-sm text-muted-foreground">Time</div>
          </div>
        </div>

        <div className="space-y-3">
          <Button
            onClick={onContinue}
            className="w-full bg-gradient-to-r from-primary to-primary-glow hover:from-primary/90 hover:to-primary-glow/90"
            size="lg"
          >
            Continue to Next Level
          </Button>
          
          <Button
            onClick={onClose}
            variant="outline"
            className="w-full"
            size="lg"
          >
            Back to Levels
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CongratsModal;