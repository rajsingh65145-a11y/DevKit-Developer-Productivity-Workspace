import Header from "./components/Header";
import ToolCard from "./components/ToolCard";

import type { ToolCardProps } from "./components/ToolCard";  // interface Header ka wo ek type hai kahi bhi import krenge aur use karenge

const tools: ToolCardProps[] = [
  {
    title: "JSON Formatter",
    description: "Format and validate JSON data",
    icon: "📋",
  },
  {
    title: "Base64 Encoder",
    description: "Encode and decode Base64 strings",
    icon: "😂",
  },
  {
    title: "Text Analyzer",
    description: "Analyze your text",
    icon: "🤔",
  },
];

const App = () => {
  return (
    <>
      <Header
        title="DevKit"
        subtitle="React Starter Kit"
      />

      {tools.map((tool) => (
        <ToolCard
          key={tool.title}
          title={tool.title}
          description={tool.description}
          icon={tool.icon}
        />
      ))}
    </>
  );
};

export default App;