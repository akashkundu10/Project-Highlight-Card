// src/components/ProjectForm.jsx
function ProjectForm({ project, setProject, template, setTemplate }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    // generic handler for non-array fields
    setProject((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFeatureChange = (index, value) => {
    setProject((prev) => {
      const updated = [...prev.features];
      updated[index] = value;
      return { ...prev, features: updated };
    });
  };

  const handleAddFeature = () => {
    setProject((prev) => ({
      ...prev,
      features: [...prev.features, ""],
    }));
  };

  return (
    <form className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1>Project highlight card</h1>
        <p className="text-sm text-slate-600">
          Fill in your project details and instantly generate a clean, share-ready card.
        </p>
      </div>

      {/* Basic details */}
      <div className="space-y-3 form-section">
        <h2>Basic details</h2>

        <div className="space-y-1">
          <label htmlFor="title">Project title</label>
          <input
            id="title"
            name="title"
            placeholder="Student Task Manager"
            value={project.title}
            onChange={handleChange}
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="tagline">Tagline</label>
          <input
            id="tagline"
            name="tagline"
            placeholder="Organize tasks, deadlines, and progress in one place."
            value={project.tagline}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* Tech stack */}
      <div className="space-y-3 form-section">
        <h2>Tech stack</h2>

        <div className="space-y-1">
          <label htmlFor="techStack">Tech stack</label>
          <input
            id="techStack"
            name="techStack"
            placeholder="React, Tailwind CSS, Firebase"
            value={project.techStack}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* Key features with dynamic inputs */}
      <div className="space-y-3 form-section">
        <div className="flex items-center justify-between gap-3">
          <h2>Key features</h2>
          <button
            type="button"
            className="bg-blue-500"
            onClick={handleAddFeature}
          >
            Add features!
          </button>
        </div>

        {project.features.map((feat, index) => (
          <div className="space-y-1" key={index}>
            <label>{`Feature ${index + 1}`}</label>
            <input
              placeholder={
                index === 0
                  ? "Create, edit, and delete tasks with deadlines."
                  : index === 1
                  ? "Track progress with visual status badges."
                  : "Describe another important feature."
              }
              value={feat}
              onChange={(e) => handleFeatureChange(index, e.target.value)}
            />
          </div>
        ))}
      </div>

      {/* Links */}
      <div className="space-y-3 form-section">
        <h2>Links</h2>

        <div className="space-y-1">
          <label htmlFor="github">GitHub URL</label>
          <input
            id="github"
            name="github"
            placeholder="https://github.com/username/project"
            value={project.github}
            onChange={handleChange}
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="demo">Live demo URL</label>
          <input
            id="demo"
            name="demo"
            placeholder="https://project-demo.vercel.app"
            value={project.demo}
            onChange={handleChange}
          />
        </div>
      </div>

      {/* Template selector (optional) */}
      <div className="space-y-2">
        <h3>Template style</h3>
        <div className="flex gap-2 flex-wrap">
          <button
            type="button"
            className={`template-pill ${
              template === "minimal" ? "template-pill--active" : ""
            }`}
            onClick={() => setTemplate("minimal")}
          >
            Minimal
          </button>
          <button
            type="button"
            className={`template-pill ${
              template === "dark" ? "template-pill--active" : ""
            }`}
            onClick={() => setTemplate("dark")}
          >
            Dark
          </button>
          <button
            type="button"
            className={`template-pill ${
              template === "thumbnail" ? "template-pill--active" : ""
            }`}
            onClick={() => setTemplate("thumbnail")}
          >
            Thumbnail
          </button>
        </div>
      </div>
    </form>
  );
}

export default ProjectForm;
