import { useState } from "react";
import "./TextAnalyzer.css";


const TextAnalyzer = () => {
  const [text, setText] = useState<string>("");

  // Calculate total words
  const wordCount = text.trim()
    ? text.trim().split(/\s+/).length
    : 0;


    const charatcerWithoutSpaces = text.replace(/\s/g, "").length  /*replace() → kisi character ko replace karta hai.
/\s/g → saare whitespace characters (spaces, tabs, newlines) find karta hai.
"" → unhe empty string se replace karta hai, yani remove karta hai.
.length → remaining characters count karta hai.*/
   const charatcerCount = text.length

   const sentenceCount = text.match(/[.!?]+/g)?.length || 0;

/*match() → text mein pattern search karta hai.
[.!?] → full stop ., exclamation ! aur question mark ? find karta hai.
+ → ek ya usse zyada consecutive punctuation marks ko ek group maanta hai.
g → poore text mein search karta hai.
?.length → matches milne par unki total length deta hai.
|| 0 → match nahi mila toh 0 return karta hai. */


   const paragraphCount = text.split(/\n+/).filter((p) => p.trim() !== "").length;

/*split(/\n+/)
- split() → text ko multiple parts mein divide karta hai.
- \n → new line ko represent karta hai.
- + → ek ya zyada consecutive newlines ko separator maanta hai.
Step 2: filter()
.filter((p) => p.trim() !== "")

- filter() → condition ke according items select karta hai.
- p → har individual line.
- trim() → starting aur ending spaces remove karta hai.
- !== "" → empty lines ko remove karta hai. */



   
  return (
    <div className="text-analyzer-container">
      <h2>Text Analyzer</h2>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter your text here..."
      />

            <button onClick={()=>setText("")  }  disabled={!text.trim()}>Clear Text</button>


      <div>
        <h3>Word Count</h3>
        <p>{wordCount}</p>
        <h3>Character  without space</h3>
        <p>{charatcerWithoutSpaces}</p>

        <h3>Character Count</h3>
        <p>{charatcerCount}</p>
        <h3>Sentence Count</h3>
        <p>{sentenceCount}</p>
        <h3>Paragraph Count</h3>
        <p>{paragraphCount}</p>
      </div>
    </div>
  );
};

export default TextAnalyzer;