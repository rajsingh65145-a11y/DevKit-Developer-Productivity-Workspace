import Header from "./components/Header";
import ToolCard from "./components/ToolCard";
import "./App.css";

import JSONFormatter from "./components/JSONFormatter";

import { tools } from "./data/tools"
const App = () => {
  return (
    <>
      <Header
        title="DevKit"
        subtitle="React Starter Kit"
      />

      <div className="tools-grid">
  {tools.map((tool) => (
    <ToolCard
      key={tool.title}
      title={tool.title}
      description={tool.description}
      icon={tool.icon}
    />
  ))}
</div>
<div>
  <JSONFormatter />
</div>
    </>
  );
};

export default App;