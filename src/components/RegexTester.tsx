import { useState } from "react";
import "./RegexTester.css";

const RegexTester = () => {
  const [pattern, setPattern] = useState<string>("");
  const [testText, setTestText] = useState<string>("");

  // Store error message
  const [err, setError] = useState<string>("");

  // Store matching results
  const [matches, setMatches] = useState<string[]>([]);


  // Handle Regex matching
  const [parts, setParts] = useState<string[]>([]);

const handleTest = () => {
  try {
    const regex = new RegExp(`(${pattern})`, "gi");

    const result = testText.match(new RegExp(pattern, "gi")) || [];

    // Split text while preserving matched words
    const splitParts = testText.split(regex);

    setMatches(result);
    setParts(splitParts);
    setError("");
  } catch (error) {
    setError("Invalid regex pattern.");
    setMatches([]);
    setParts([]);
  }
};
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

      {/* Test Button */}
      <button onClick={handleTest}>Test Regex</button>

      {/* Error Message */}
      {err && <p className="error">{err}</p>}

      {/* Display Matches */}
      <div className="matches">
        <h3>Total Matches: {matches.length}</h3>

        {matches.map((match, index) => (
          <p key={index}>{match}</p>
        ))}

        {!err && matches.length === 0 && (
          <p>No matches found.</p>
        )}
      </div>

      {/* Display Split Parts */}
      <div className="highlighted-text">
  <h3>Highlighted Text</h3>

  {parts.map((part, index) =>
    index % 2 === 1 ? (
      <mark key={index}>{part}</mark>
    ) : (
      <span key={index}>{part}</span>
    )
  )}
</div>
    </div>
  );
};

export default RegexTester;