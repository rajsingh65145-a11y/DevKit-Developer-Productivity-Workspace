import { useState } from "react";
import "./RegexTester.css";

const RegexTester = () => {
  const [pattern, setPattern] = useState<string>("");
  const [testText, setTestText] = useState<string>("");

const regex = new RegExp(pattern, "gi");


  const matches = testText.match(regex)||[]; 


console.log("Matches:", matches);

console.log(matches.length);
// Log the matches to the console for debugging


  // Create a RegExp object from the pattern and test it against the testText

  return (
    <div className="regex-container">
      <h2>Regex Tester</h2>

      {/* Regex Pattern */}
      <input
        type="text"
        value={pattern}
        onChange={(e) => setPattern(e.target.value)}
        placeholder="Enter regex pattern..."
      />

      {/* Test Text */}
      <textarea
        value={testText}
        onChange={(e) => setTestText(e.target.value)}
        placeholder="Enter text to test..."
      />
    </div>
  );
};

export default RegexTester;