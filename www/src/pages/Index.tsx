import { useState } from "react";
import { toast } from "sonner";
import Header from "@/components/Header";
import HomePage from "@/components/HomePage";
import LevelGrid from "@/components/LevelGrid";
import TypingGame from "@/components/TypingGame";
import CongratsModal from "@/components/CongratsModal";

const LEVELS = [
  // Home Row Levels
  { id: 1, title: "Keys f & j", description: "Learn the foundation keys - index finger placement", completed: false, locked: false },
  { id: 2, title: "Space Bar Practice", description: "Master the space bar with f and j combinations", completed: false, locked: true },
  { id: 3, title: "Keys d & k", description: "Add middle finger keys to your repertoire", completed: false, locked: true },
  { id: 4, title: "Review: f j d k", description: "Practice all four keys together", completed: false, locked: true },
  { id: 5, title: "Keys s & l", description: "Ring finger placement and control", completed: false, locked: true },
  { id: 6, title: "Practice: Home Row Center", description: "Combine f j d k s l keys", completed: false, locked: true },
  { id: 7, title: "Keys a & ;", description: "Complete the home row with pinky fingers", completed: false, locked: true },
  { id: 8, title: "Master Home Row", description: "Practice all home row keys together", completed: false, locked: true },
  
  // Bottom Row Levels
  { id: 9, title: "Keys v & n", description: "Learn bottom row index finger keys", completed: false, locked: true },
  { id: 10, title: "Keys c & m", description: "Add bottom row middle finger keys", completed: false, locked: true },
  { id: 11, title: "Keys x & , (comma)", description: "Master bottom row ring finger keys", completed: false, locked: true },
  { id: 12, title: "Keys z & . (period)", description: "Complete bottom row with pinky keys", completed: false, locked: true },
  { id: 13, title: "Key b", description: "Learn the bottom row thumb crossing key", completed: false, locked: true },
  { id: 14, title: "Bottom Row Mastery", description: "Practice all bottom row keys together", completed: false, locked: true },
  
  // Upper Row Levels  
  { id: 15, title: "Keys r & u", description: "Learn upper row index finger keys", completed: false, locked: true },
  { id: 16, title: "Keys e & i", description: "Add upper row middle finger keys", completed: false, locked: true },
  { id: 17, title: "Keys w & o", description: "Master upper row ring finger keys", completed: false, locked: true },
  { id: 18, title: "Keys q & p", description: "Complete upper row with pinky keys", completed: false, locked: true },
  { id: 19, title: "Keys t & y", description: "Learn the upper row crossing keys", completed: false, locked: true },
  { id: 20, title: "Upper Row Mastery", description: "Practice all upper row keys together", completed: false, locked: true },
  
  // Sentence Levels
  { id: 21, title: "Simple Words", description: "Type common three and four letter words", completed: false, locked: true },
  { id: 22, title: "Basic Sentences", description: "Practice short sentences with punctuation", completed: false, locked: true },
  { id: 23, title: "Paragraph Practice", description: "Type longer texts with proper spacing", completed: false, locked: true },
  { id: 24, title: "Speed Challenge", description: "Focus on speed and accuracy with real text", completed: false, locked: true },
];

const Index = () => {
  const [currentSection, setCurrentSection] = useState("home");
  const [levels, setLevels] = useState(LEVELS);
  const [currentLevel, setCurrentLevel] = useState<number | null>(null);
  const [showCongrats, setShowCongrats] = useState(false);
  const [gameStats, setGameStats] = useState({ wpm: 0, accuracy: 100, time: 0 });

  const handleLevelSelect = (levelId: number) => {
    setCurrentLevel(levelId);
    setCurrentSection("game");
  };

  const handleLevelComplete = (finalStats: { wpm: number; accuracy: number; time: number }) => {
    if (currentLevel) {
      // Store the actual performance stats
      setGameStats(finalStats);
      
      // Update level completion
      setLevels(prev => prev.map(level => {
        if (level.id === currentLevel) {
          return { ...level, completed: true };
        }
        if (level.id === currentLevel + 1) {
          return { ...level, locked: false };
        }
        return level;
      }));

      // Show congrats modal
      setShowCongrats(true);
      
      // Show success toast
      toast.success("Level completed! Great job! 🎉");
    }
  };

  const handleBackToLevels = () => {
    setCurrentLevel(null);
    setCurrentSection("lessons");
    setShowCongrats(false); // Reset congrats modal
  };

  const handleContinueToNext = () => {
    setShowCongrats(false);
    const nextLevel = levels.find(level => level.id === (currentLevel || 0) + 1 && !level.locked);
    if (nextLevel) {
      setCurrentLevel(nextLevel.id);
    } else {
      handleBackToLevels();
      toast.success("All levels completed! You're a typing master! 🏆");
    }
  };

  const handleStartLearning = () => {
    setCurrentSection("lessons");
  };

  const completedLevelsCount = levels.filter(level => level.completed).length;

  const currentLevelData = levels.find(level => level.id === currentLevel);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-background/50">
      <Header currentSection={currentSection} onNavigate={setCurrentSection} />
      
      {currentSection === "home" && !currentLevel && (
        <HomePage 
          onStartLearning={handleStartLearning}
          completedLevels={completedLevelsCount}
          totalLevels={levels.length}
        />
      )}
      
      {currentSection === "lessons" && !currentLevel && (
        <div className="animate-fade-in">
          <LevelGrid levels={levels} onLevelSelect={handleLevelSelect} />
        </div>
      )}
      
      {currentSection === "game" && currentLevel && currentLevelData && (
        <TypingGame
          level={currentLevelData}
          onComplete={handleLevelComplete}
          onBack={handleBackToLevels}
        />
      )}
      
      {currentSection === "stats" && (
        <div className="container mx-auto px-6 py-8 text-center animate-fade-in">
          <h2 className="text-4xl font-bold mb-4">Coming Soon</h2>
          <p className="text-xl text-muted-foreground">Detailed statistics and progress tracking</p>
        </div>
      )}
      
      {currentSection === "badges" && (
        <div className="container mx-auto px-6 py-8 text-center animate-fade-in">
          <h2 className="text-4xl font-bold mb-4">Coming Soon</h2>
          <p className="text-xl text-muted-foreground">Achievement badges and rewards</p>
        </div>
      )}

      <CongratsModal
        isOpen={showCongrats}
        onClose={() => {
          setShowCongrats(false);
          handleBackToLevels();
        }}
        onContinue={handleContinueToNext}
        stats={gameStats}
        levelTitle={currentLevelData?.title || ""}
      />
    </div>
  );
};

export default Index;
