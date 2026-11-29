
import type { ToolCardProps } from "../types/index"
import "./ToolCard.css"
const ToolCard = ({ title, description, icon }: ToolCardProps) => {
  return (
    <>
    <div className="tool-card" >
      <p>{title}</p>
      <p>{description}</p>
      <p>{icon}</p>
    </div>
    </>
  )
}

export default ToolCard






