
export interface ToolCardProps {
    title: string
    description: string
    icon:string
}


const ToolCard = ({ title, description, icon }: ToolCardProps) => {
  return (
    <div>
      <p>{title}</p>
      <p>{description}</p>
      <p>{icon}</p>
    </div>
  )
}

export default ToolCard






