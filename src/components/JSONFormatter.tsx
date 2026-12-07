import { useState } from "react";
import Base64Tool from "./Base64Tool";

const JSONFormatter = () => {


    const [copied,setCopied]=useState<boolean>(false);
  // User ka input store karega
  const [input, setInput] = useState<string>("");  // usestate bana diye input ko store karega

  // Formatted JSON store karega
  const [output, setOutput] = useState<string>("");

  // Error message store karega
  const [error, setError] = useState<string>("");

  // JSON formatting function
  const handleFormat = () => {

         if(input.trim() === "") {
      setError("Please enter some JSON data.");
      setOutput("");
      return;
    }


    


    


    try {
      // Step 1: Input ko valid JSON mein convert karo
      const parsedData = JSON.parse(input);    // input me jo bhi data hai usko json mein convert karega

      // Step 2: JSON ko readable format mein convert karo
      const formattedData = JSON.stringify(parsedData, null, 2);  // json ki value ab string mein convert karega aur wo formatteddata me store hoga

      // Step 3: Output update karo
      setOutput(formattedData);  // formatteddata ko output me store karega

      // Step 4: Purana error clear karo
      setError("");  // error ko clear karega
      setCopied(false);
    } catch {
      // Invalid JSON hone par error show karo
      setError("Invalid JSON! Please enter valid JSON data.");  // agar error aaya to error return kar do ki invalid hai

      // Purana output clear karo
      setOutput("");  // purana output clear karega
    }
  };


 const handleCopy = async () => {
  try {
    await navigator.clipboard.writeText(output);

    setCopied(true);
  } catch {
    setError("Failed to copy JSON.");
  
  
  }
 };

  const handleClear = () => {
    setInput("");
    setOutput("");
    setError("");
    setCopied(false);
  }

  return (
   <>
    <div className="json-formatter-card">
      <h2>JSON Formatter</h2>

      {/* Input section */}   
      <textarea
        value={input}
        onChange={(e) =>{

        setInput(e.target.value)
        setCopied(false);
      }}
        placeholder='Enter JSON here...'    
        rows={8}
      />
   {/* input me jo bhi data hai usko input me store karega */}
      <br />

      {/* Format button */}
{/* disable button when input is empty */} 

      <button 
      
      disabled={input.trim() === ""}
      onClick={handleFormat}>
        Format JSON
      </button>     {/* jaise hi button click karega to handleFormat function call hoga */}

      {/* Error message */}
      {error && <p>{error}</p>}  {/* agar error aaya to error show karega */}

      {/* Formatted output */}
      {output && (
  <div>
    <h3>Formatted JSON</h3>

    <pre>{output}</pre>

    <button onClick={handleCopy}>
      Copy JSON
    </button>

    
    {copied && <p>Copied successfully!</p>}
  </div>
)}
<button onClick={handleClear}>
      Clear

    </button>

    </div>



    <Base64Tool />
   
   </>
  );
};

export default JSONFormatter;