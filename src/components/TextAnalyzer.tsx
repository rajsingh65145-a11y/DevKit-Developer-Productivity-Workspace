import { useState } from "react"

const TextAnalyzer = () => {

const [text, setText] = useState<string>("")










  return (
    <div className="text-analyzer-container">
      <h2>Text Analyzer</h2>


      <textarea value={text} onChange={(e)=>setText(e.target.value)} placeholder="Enter Your Text Here..."></textarea>
    </div>
  )
}

export default TextAnalyzer
