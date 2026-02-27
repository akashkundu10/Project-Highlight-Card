// src/App.jsx
import { useState } from "react";
import ProjectForm from "./components/ProjectForm";
import CardPreview from "./components/CardPreview";

import "./index.css";

function App() {
  const [project, setProject] = useState({
    title: "",
    tagline: "",
    techStack: "",
    feature1: "",
    feature2: "",
    feature3: "",
    features: ["", "", "",""], 
    github: "",
    demo: "",
  });

  // minimal | dark | thumbnail (keep if you use multiple templates)
  const [template, setTemplate] = useState("minimal");

  return (
    <div className="min-h-screen">
      {/* main-shell = centered container with two columns (top-aligned) */}
      <div className="main-shell">
        {/* Left side: form column */}
        <div className="form-column">
          <div className="bg-slate-900 p-6 md:p-8">
            <ProjectForm
              project={project}
              setProject={setProject}
              template={template}
              setTemplate={setTemplate}
            />
          </div>
        </div>

        {/* Right side: preview column */}
        <div className="preview-column">
          <div className="preview-wrapper">
            <div className="preview-inner">
              <CardPreview project={project} template={template} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
