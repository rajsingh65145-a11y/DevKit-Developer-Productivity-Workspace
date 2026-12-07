import Navbar from "./components/Navbar";
import Header from "./components/Header";
import ToolCard from "./components/ToolCard";
import "./App.css";
import TextAnalyzer from "./components/TextAnalyzer";
import RegexTester from "./components/RegexTester";
import JSONFormatter from "./components/JSONFormatter";
import CodeSnippetsManager from "./components/CodeSnippetsManager/CodeSnippetsManager";
import { tools } from "./data/tools";

const App = () => {
  return (
    <>
      <Navbar />

      <main className="app-main">
        <section id="overview" className="overview-section">
          <Header
            title="DevKit"
            subtitle="Fast, distraction-free utilities for formatting JSON, encoding Base64, analyzing text, testing regex, and managing code snippets."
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
        </section>

        <div className="tools-workspace">
          <section id="json-formatter" className="tool-section">
            <JSONFormatter />
          </section>

          <section id="text-analyzer" className="tool-section">
            <TextAnalyzer />
          </section>

          <section id="regex-tester" className="tool-section">
            <RegexTester />
          </section>

          <section id="snippets" className="tool-section">
            <CodeSnippetsManager />
          </section>
        </div>
      </main>

      <footer className="app-footer">
        DevKit — Built for clean, everyday developer workflows.
      </footer>
    </>
  );
};

export default App;
