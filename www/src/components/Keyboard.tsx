interface KeyboardProps {
  highlightedKey: string;
}

const Keyboard = ({ highlightedKey }: KeyboardProps) => {
  const keyboardLayout = [
    ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"],
    ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
    ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";"],
    ["z", "x", "c", "v", "b", "n", "m", ",", ".", "/"]
  ];

  const renderKey = (key: string, isHighlighted: boolean = false) => {
    const isSpace = key === " ";
    const displayKey = isSpace ? "Space" : key;
    const keyClass = `keyboard-key ${isHighlighted ? "highlight" : ""}`;
    
    return (
      <div
        key={key}
        className={keyClass}
        style={isSpace ? { width: "280px" } : {}}
      >
        {displayKey}
      </div>
    );
  };

  const normalizedHighlightedKey = highlightedKey === " " ? "Space" : highlightedKey.toLowerCase();

  return (
    <div className="bg-card rounded-2xl p-6 shadow-lg border">
      <div className="space-y-2">
        {keyboardLayout.map((row, rowIndex) => (
          <div key={rowIndex} className="flex justify-center gap-1">
            {row.map((key) => {
              const isHighlighted = key === normalizedHighlightedKey;
              return renderKey(key, isHighlighted);
            })}
          </div>
        ))}
        
        {/* Space bar row */}
        <div className="flex justify-center pt-2">
          {renderKey(" ", normalizedHighlightedKey === "Space")}
        </div>
      </div>
      
      {/* Finger position guide */}
      <div className="mt-6 grid grid-cols-2 gap-6 text-sm text-muted-foreground">
        <div>
          <h4 className="font-semibold mb-2">Left Hand</h4>
          <div className="space-y-1">
            <div><span className="font-mono">Pinky:</span> Q A Z</div>
            <div><span className="font-mono">Ring:</span> W S X</div>
            <div><span className="font-mono">Middle:</span> E D C</div>
            <div><span className="font-mono">Index:</span> R T F G V B</div>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Right Hand</h4>
          <div className="space-y-1">
            <div><span className="font-mono">Index:</span> Y U H J N M</div>
            <div><span className="font-mono">Middle:</span> I K ,</div>
            <div><span className="font-mono">Ring:</span> O L .</div>
            <div><span className="font-mono">Pinky:</span> P ; /</div>
          </div>
        </div>
      </div>
      
      {/* Home row emphasis */}
      <div className="mt-4 text-center">
        <p className="text-sm text-muted-foreground">
          Home Row Position: 
          <span className="font-mono font-semibold ml-2 text-primary">A S D F — J K L ;</span>
        </p>
      </div>
    </div>
  );
};

export default Keyboard;