import { useState } from "react";

const JSONFormatter = () => {
  // User ka input store karega
  const [input, setInput] = useState<string>("");  // usestate bana diye input ko store karega

  // Formatted JSON store karega
  const [output, setOutput] = useState<string>("");

  // Error message store karega
  const [error, setError] = useState<string>("");

  // JSON formatting function
  const handleFormat = () => {
    try {
      // Step 1: Input ko valid JSON mein convert karo
      const parsedData = JSON.parse(input);    // input me jo bhi data hai usko json mein convert karega

      // Step 2: JSON ko readable format mein convert karo
      const formattedData = JSON.stringify(parsedData, null, 2);  // json ki value ab string mein convert karega aur wo formatteddata me store hoga

      // Step 3: Output update karo
      setOutput(formattedData);  // formatteddata ko output me store karega

      // Step 4: Purana error clear karo
      setError("");  // error ko clear karega

    } catch (err) {
      // Invalid JSON hone par error show karo
      setError("Invalid JSON! Please enter valid JSON data.");  // agar error aaya to error return kar do ki invalid hai

      // Purana output clear karo
      setOutput("");  // purana output clear karega
    }
  };

  return (
    <div>
      <h2>JSON Formatter</h2>

      {/* Input section */}   
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder='Enter JSON here...'    
        rows={8}
      />
   {/* input me jo bhi data hai usko input me store karega */}
      <br />

      {/* Format button */}
      <button onClick={handleFormat}>
        Format JSON
      </button>     {/* jaise hi button click karega to handleFormat function call hoga */}

      {/* Error message */}
      {error && <p>{error}</p>}  {/* agar error aaya to error show karega */}

      {/* Formatted output */}
      {output && (
        <div>
          <h3>Formatted JSON</h3>
          <pre>{output}</pre> {/* output me jo bhi data hai usko output me store karega */}
        </div>
      )}
    </div>
  );
};

export default JSONFormatter;