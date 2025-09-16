import { useState, useEffect, useCallback } from "react";
import { ArrowLeft } from "lucide-react";
import Keyboard from "./Keyboard";
import { Button } from "./ui/button";

interface TypingGameProps {
  level: {
    id: number;
    title: string;
    description: string;
  };
  onComplete: (stats: { wpm: number; accuracy: number; time: number }) => void;
  onBack: () => void;
}

const TypingGame = ({ level, onComplete, onBack }: TypingGameProps) => {
  const [currentText, setCurrentText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [correctChars, setCorrectChars] = useState(0);
  const [totalChars, setTotalChars] = useState(0);
  const [variation, setVariation] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  // Generate practice text based on level
  const generateText = useCallback((levelId: number, variationIndex: number) => {
    const patterns: { [key: number]: string[] } = {
      // Home Row Levels
      1: ["fjfjfj", "jfjfjf", "ffffjjjj", "jjjjffff"],
      2: ["fj fj fj", "jf jf jf", "f j f j", "j f j f"],
      3: ["dkdkdk", "kdkdkd", "dddkkkk", "kkkdddd"],
      4: ["fjdk fjdk", "jfkd jfkd", "fdkj fdkj", "kjdf kjdf"],
      5: ["slslsl", "lslsls", "sssllll", "lllssss"],
      6: ["fjdksl fjdksl", "jfkdls jfkdls", "slfjdk slfjdk"],
      7: ["a;a;a;", ";a;a;a", "aaa;;;;", ";;;aaaa"],
      8: ["fjdksl;a fjdksl;a", "jfkdls;a jfkdls;a", "aslfjdk; aslfjdk;"],
      
      // Bottom Row Levels
      9: ["vnvnvn", "nvnvnv", "vvvnnnn", "nnnnvvv"],
      10: ["cmcmcm", "mcmcmc", "cccmmmm", "mmmmccc"],
      11: ["x,x,x,", ",x,x,x", "xxx,,,,", ",,,,xxx"],
      12: ["z.z.z.", ".z.z.z", "zzz....", "....zzz"],
      13: ["bfbfbf", "fbfbfb", "bbbffff", "ffffbbb"],
      14: ["vnbcm vnbcm", "zx,. zx,.", "cvbnm cvbnm", "zxcvb zxcvb"],
      
      // Upper Row Levels
      15: ["rururu", "ururur", "rrrruuuu", "uuuurrr"],
      16: ["eieiei", "ieieie", "eeeiiii", "iiiieee"],
      17: ["wowowo", "owowow", "wwwooo", "oooowww"],
      18: ["qpqpqp", "pqpqpq", "qqqpppp", "ppppqqq"],
      19: ["tytyty", "ytytyt", "tttyyyy", "yyyyttt"],
      20: ["qwerty qwerty", "yuiop yuiop", "trewq trewq", "poiuy poiuy"],
      
      // Sentence Levels
      21: ["the", "and", "for", "are", "but", "not", "you", "all", "can", "had", "her", "was", "one", "our", "out", "day", "get", "use", "man", "new", "now", "way", "may", "say"],
      22: ["the cat sat on the mat.", "she can run fast.", "he has a red car.", "we are going home.", "they like to play games."],
      23: ["The quick brown fox jumps over the lazy dog.", "She sells seashells by the seashore.", "A journey of a thousand miles begins with a single step."],
      24: ["In a world where technology advances rapidly, the ability to type efficiently has become more important than ever.", "The art of touch typing is not just about speed, but also about accuracy and comfort."]
    };

    const levelPatterns = patterns[levelId] || patterns[1];
    
    // For sentence levels, return the patterns directly
    if (levelId >= 21) {
      if (levelId === 21) {
        // Simple words - create combinations
        const words = levelPatterns;
        let text = "";
        const wordCount = 8 + variationIndex * 2;
        for (let i = 0; i < wordCount; i++) {
          if (i > 0) text += " ";
          text += words[Math.floor(Math.random() * words.length)];
        }
        return text;
      } else {
        // Sentences - pick one and optionally repeat
        const sentences = levelPatterns;
        const selectedSentence = sentences[variationIndex % sentences.length];
        if (levelId === 24 && variationIndex > 0) {
          // For speed challenge, make it longer
          return selectedSentence + " " + sentences[(variationIndex + 1) % sentences.length];
        }
        return selectedSentence;
      }
    }
    
    // For other levels, generate pattern-based text
    const selectedPattern = levelPatterns[variationIndex % levelPatterns.length];
    let text = "";
    const length = 15 + variationIndex * 3;
    
    for (let i = 0; i < length; i++) {
      text += selectedPattern[i % selectedPattern.length];
    }
    
    return text;
  }, []);

  useEffect(() => {
    const text = generateText(level.id, variation);
    setCurrentText(text);
    setCurrentIndex(0);
    setUserInput("");
    setIsComplete(false);
  }, [level.id, variation, generateText]);

  useEffect(() => {
    const timer = setInterval(() => {
      if (startTime && !isComplete) {
        setTimeElapsed(Math.floor((Date.now() - startTime) / 1000));
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [startTime, isComplete]);

  const handleKeyPress = useCallback((key: string) => {
    if (isComplete) return;

    if (!startTime) {
      setStartTime(Date.now());
    }

    const expectedChar = currentText[currentIndex];
    const isCorrect = key === expectedChar;

    setTotalChars(prev => prev + 1);
    if (isCorrect) {
      setCorrectChars(prev => prev + 1);
      setCurrentIndex(prev => prev + 1);
      setUserInput(prev => prev + key);

      // Check if variation is complete
      if (currentIndex + 1 >= currentText.length) {
        if (variation < 2) {
          // Move to next variation
          setTimeout(() => {
            setVariation(prev => prev + 1);
            setUserInput("");
            setCurrentIndex(0);
            setCorrectChars(0);
            setTotalChars(0);
            setStartTime(null);
            setTimeElapsed(0);
          }, 1000);
        } else {
          // Level complete
          setIsComplete(true);
          const finalStats = {
            wpm: wpm,
            accuracy: accuracy,
            time: timeElapsed
          };
          setTimeout(() => onComplete(finalStats), 1500);
        }
      }
    }

    // Update stats
    const newAccuracy = totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 100;
    setAccuracy(newAccuracy);

    if (timeElapsed > 0) {
      const wordsTyped = correctChars / 5;
      const minutes = timeElapsed / 60;
      setWpm(Math.round(wordsTyped / minutes));
    }
  }, [currentText, currentIndex, startTime, isComplete, correctChars, totalChars, timeElapsed, variation, onComplete]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      e.preventDefault();
      
      if (e.key.length === 1 || e.key === " ") {
        handleKeyPress(e.key);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyPress]);

  const progress = currentText.length > 0 ? (currentIndex / currentText.length) * 100 : 0;
  const nextKey = currentIndex < currentText.length ? currentText[currentIndex] : "";

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Stats Bar */}
      <div className="bg-card/80 backdrop-blur-md border-b p-4">
        <div className="container mx-auto flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Levels
          </Button>
          
          <div className="flex items-center gap-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{wpm}</div>
              <div className="text-sm text-muted-foreground">WPM</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">{accuracy}%</div>
              <div className="text-sm text-muted-foreground">Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">{timeElapsed}s</div>
              <div className="text-sm text-muted-foreground">Time</div>
            </div>
          </div>
          
          <div className="text-right">
            <div className="font-semibold">Level {level.id}: {level.title}</div>
            <div className="text-sm text-muted-foreground">Variation {variation + 1}/3</div>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-progress-bg rounded-full h-2 mt-4">
          <div 
            className="bg-gradient-to-r from-primary to-primary-glow h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Typing Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 justify-center max-w-4xl">
            {currentText.split("").map((char, index) => (
              <div
                key={index}
                className={`typing-box ${
                  index === currentIndex ? "active pulse-glow" : 
                  index < currentIndex ? "correct" : ""
                }`}
              >
                {char === " " ? "␣" : char}
              </div>
            ))}
          </div>
        </div>

        <Keyboard highlightedKey={nextKey} />
        
        {isComplete && (
          <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
            <div className="bg-card p-8 rounded-2xl text-center animate-in zoom-in duration-300">
              <div className="text-4xl mb-4">🎉</div>
              <h3 className="text-2xl font-bold mb-2">Excellent Work!</h3>
              <p className="text-muted-foreground">
                {variation < 2 ? "Moving to next variation..." : "Level completed!"}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TypingGame;