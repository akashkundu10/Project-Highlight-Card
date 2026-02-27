// src/components/CardPreview.jsx
function CardPreview({ project, template }) {
  const { title, tagline, techStack, features, github, demo } = project;

  const visibleFeatures = (features || []).filter((f) => f.trim() !== "");

  return (
    <div className="space-y-4">
      <div className="preview-pill">
        <span>Project highlight</span>
      </div>

      <div className="space-y-3">
        <h2>{title || "Your project title"}</h2>
        <p className="text-sm text-slate-600">
          {tagline || "A short, clear one-line description of your project."}
        </p>
      </div>

      {techStack && (
        <p className="text-sm text-slate-700">
          <strong>Tech:</strong> {techStack}
        </p>
      )}

      {visibleFeatures.length > 0 && (
        <div className="space-y-2">
          <h3>Key features</h3>
          <ul className="space-y-1 text-sm text-slate-700">
            {visibleFeatures.map((feat, index) => (
              <li key={index}>• {feat}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="preview-links flex flex-wrap gap-3">
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="preview-link"
          >
            GitHub
          </a>
        )}
        {demo && (
          <a
            href={demo}
            target="_blank"
            rel="noreferrer"
            className="preview-link preview-link--primary"
          >
            Live demo
          </a>
        )}
      </div>

      <p className="text-xs text-slate-500">Template: {template}</p>
    </div>
  );
}

export default CardPreview;
