import { Keyboard, Trophy, Target, Clock, ArrowRight, Zap } from "lucide-react";
import { Button } from "./ui/button";

interface HomePageProps {
  onStartLearning: () => void;
  completedLevels: number;
  totalLevels: number;
}

const HomePage = ({ onStartLearning, completedLevels, totalLevels }: HomePageProps) => {
  const features = [
    {
      icon: Target,
      title: "Progressive Learning",
      description: "Start with home row basics and advance to full keyboard mastery"
    },
    {
      icon: Clock,
      title: "Track Progress",
      description: "Monitor your WPM, accuracy, and improvement over time"
    },
    {
      icon: Trophy,
      title: "Achievement System",
      description: "Unlock levels and earn achievements as you master each key"
    }
  ];

  const progressPercentage = totalLevels > 0 ? (completedLevels / totalLevels) * 100 : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/10">
      {/* Hero Section */}
      <div className="container mx-auto px-6 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <div className="animate-fade-in">
            <div className="flex items-center justify-center mb-8">
              <div className="relative">
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-r from-primary to-primary-glow flex items-center justify-center animate-glow">
                  <Keyboard className="w-10 h-10 text-primary-foreground" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center animate-bounce-subtle">
                  <Zap className="w-4 h-4 text-accent-foreground" />
                </div>
              </div>
            </div>

            <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-primary-glow bg-clip-text text-transparent animate-slide-up">
              Master Touch Typing
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: "0.1s" }}>
              Learn to type without looking at the keyboard. Build muscle memory, increase speed, and boost productivity with our interactive lessons.
            </p>

            {/* Progress Section */}
            {completedLevels > 0 && (
              <div className="mb-8 animate-slide-up" style={{ animationDelay: "0.2s" }}>
                <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border max-w-md mx-auto">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-muted-foreground">Your Progress</span>
                    <span className="text-sm font-bold text-primary">{completedLevels}/{totalLevels} Levels</span>
                  </div>
                  <div className="w-full bg-progress-bg rounded-full h-3 mb-2">
                    <div 
                      className="bg-gradient-to-r from-primary to-primary-glow h-3 rounded-full transition-all duration-500"
                      style={{ width: `${progressPercentage}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {Math.round(progressPercentage)}% Complete
                  </p>
                </div>
              </div>
            )}

            <Button
              onClick={onStartLearning}
              size="lg"
              className="text-lg px-8 py-6 bg-gradient-to-r from-primary to-primary-glow hover:from-primary/90 hover:to-primary-glow/90 transition-all duration-300 transform hover:scale-105 animate-slide-up group"
              style={{ animationDelay: "0.3s" }}
            >
              {completedLevels > 0 ? "Continue Learning" : "Start Learning"}
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-24 grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="text-center p-8 rounded-2xl bg-card/30 backdrop-blur-sm border hover:bg-card/50 transition-all duration-300 hover:transform hover:scale-105 animate-slide-up"
                style={{ animationDelay: `${0.4 + index * 0.1}s` }}
              >
                <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-primary/20 to-primary-glow/20 rounded-2xl flex items-center justify-center">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* Stats Preview */}
        <div className="mt-24 text-center animate-slide-up" style={{ animationDelay: "0.8s" }}>
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
            Why Touch Typing Matters
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="p-6">
              <div className="text-4xl font-bold text-primary mb-2">40+ WPM</div>
              <div className="text-muted-foreground">Average typing speed increase</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-accent mb-2">95%</div>
              <div className="text-muted-foreground">Accuracy improvement</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-primary-glow mb-2">50%</div>
              <div className="text-muted-foreground">Productivity boost</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;