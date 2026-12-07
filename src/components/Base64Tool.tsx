


import { useState } from "react";

import "./Base64Tool.css";





const Base64Tool = () => {
    const [input, setInput] = useState<string>("");  // usestate bana diye input ko store karega

const [output, setOutput] = useState<string>("");

const [error, setError] = useState<string>("");

const handleEncode = () => {
   /* try {
        const encodedText = btoa(input);/*JavaScript mein btoa() text ko Base64 mein encode karta hai. Example: "Hello" → "SGVsbG8=".

                                         Base64Tool ke andar, return se pehle ye function add karo:*//*
        setOutput(encodedText);
        setError("");
    } catch (err) {
        setError("Failed to encode data.");/*btoa(input) input text ko Base64 string mein badalta hai.
                                            setOutput(encodedText) result ko output state mein rakhta hai.
                                            setError("") purana error clear karta hai.
                                            Agar encoding fail ho, catch error message set karta hai. 
        setOutput("");
    } */

const encoder = new TextEncoder();// encoder object banata hai

const bytes = encoder.encode(input);//text ko UTF-8 bytes mein convert karta hai.

const binary = Array.from(bytes, (byte) =>// bytes ko array me convert karta hai
  String.fromCharCode(byte)//har byte ko binary string ke character mein convert karta hai.
).join("");//character ko string banata hai

const encodedText = btoa(binary);//base64 output generate karta hai

setOutput(encodedText);
setError("");

};


const handleDecode = () => {
  /*try {
    const decodedText = atob(input);/*JavaScript mein iska use Base64 encoded string ko decode karke original text mein convert karne ke liye hota hai. *//*
    setOutput(decodedText);
    setError("");
  } catch {
    setError("Invalid Base64 input.");
    setOutput("");
  } */
 try{
  const binary = atob(input);  //Base64 ko binary string mein convert karega.

const bytes = Uint8Array.from(binary, (char) =>  //Uint8Array.from() → Binary string ko bytes mein convert karega.
  char.charCodeAt(0) // position show karega aur charCodeAt() → har character ka Unicode value return karega.
);

const decoder = new TextDecoder();//Decoder object banayega.
const decodedText = decoder.decode(bytes);//UTF-8 bytes ko original text mein convert karega.

setOutput(decodedText);
setError("");
 }

catch{
  setError("Invalid Base64 input.")
setOutput("")
}
};

const handleClear = () => {
  setInput("");
  setOutput("");
  setError("");
};



 return (
  <div id="base64-tool" className="base64-container">

    <h2 className="base64-title">Base64 Encoder / Decoder</h2>

    <div className="base64-card">

      <label className="base64-label">Enter Your Text</label>

      <textarea
        className="base64-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter text here..."
      />

      <div className="base64-buttons">
        <button
          disabled={!input.trim()}
          onClick={handleEncode}
          className="encode-btn"
        >
          Encode
        </button>

        <button
          disabled={!input.trim()}
          onClick={handleDecode}
          className="decode-btn"
        >
          Decode
        </button>

        <button
          disabled={!input && !output && !error}
          onClick={handleClear}
          className="clear-btn"
        >
          Clear
        </button>
      </div>

      {error && <p className="base64-error">{error}</p>}

      {output && (
        <div className="base64-output">
          <h3>Output</h3>
          <pre>{output}</pre>
        </div>
      )}

    </div>
  </div>
);

{/* agar input khali hai to truw hoga aur wo button disable */}

        {/* agar error aaya to error show karega like try aur catch mein */}
      
 


    
   
}



/*TextEncoder()	Text ko UTF-8 bytes mein convert karta hai
TextDecoder()	UTF-8 bytes ko wapas text mein convert karta hai
Uint8Array	Bytes ka array represent karta hai */
export default Base64Tool

