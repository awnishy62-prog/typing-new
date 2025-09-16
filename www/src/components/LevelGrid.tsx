import { CheckCircle, Lock } from "lucide-react";

interface Level {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  locked: boolean;
}

interface LevelGridProps {
  levels: Level[];
  onLevelSelect: (levelId: number) => void;
}

const LevelGrid = ({ levels, onLevelSelect }: LevelGridProps) => {
  return (
    <div className="container mx-auto px-6 py-8">
      <div className="mb-8 text-center">
        <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
          Complete Typing Course
        </h2>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Master touch typing from home row basics to full keyboard proficiency with sentences
        </p>
      </div>
      
      <div className="grid gap-4 max-w-6xl mx-auto">
        {/* Section Headers */}
        {levels.map((level, index) => {
          const showSectionHeader = 
            level.id === 1 || 
            level.id === 9 || 
            level.id === 15 || 
            level.id === 21;
          
          const sectionTitles = {
            1: "🏠 Home Row Foundation",
            9: "⬇️ Bottom Row Expansion", 
            15: "⬆️ Upper Row Mastery",
            21: "📝 Real Text Practice"
          };
          
          return (
            <div key={level.id} className="animate-slide-up" style={{ animationDelay: `${index * 0.05}s` }}>
              {showSectionHeader && (
                <div className="mb-4 mt-8 first:mt-0">
                  <h3 className="text-2xl font-bold text-center text-muted-foreground">
                    {sectionTitles[level.id as keyof typeof sectionTitles]}
                  </h3>
                </div>
              )}
              
              <div
                onClick={() => !level.locked && onLevelSelect(level.id)}
                className={`level-card flex items-center justify-between p-6 ${
                  level.completed ? "completed" : level.locked ? "locked" : ""
                }`}
              >
                <div className="flex items-center gap-6">
                  <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-primary-glow/10 text-2xl font-bold">
                    {level.id}
                  </div>
                  
                  <div className="flex-1">
                    <h4 className="text-xl font-semibold mb-2">{level.title}</h4>
                    <p className={`text-sm ${level.completed ? "text-accent-foreground/80" : "text-muted-foreground"}`}>
                      {level.description}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  {level.completed && (
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 text-accent-foreground">
                      <CheckCircle className="w-4 h-4" />
                      <span className="text-sm font-medium">Complete</span>
                    </div>
                  )}
                  
                  {level.locked && (
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-muted text-muted-foreground">
                      <Lock className="w-4 h-4" />
                      <span className="text-sm font-medium">Locked</span>
                    </div>
                  )}
                  
                  {!level.locked && !level.completed && (
                    <div className="w-8 h-8 rounded-full border-2 border-primary/30 flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-primary"></div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default LevelGrid;