import "../styles/Progress.css";

export default function ProgressBar({ step }) {
  const percent = (step / 5) * 100;

  return (
    <div className="progress-container">
      <div className="progress-bar" style={{ width: percent + "%" }}></div>
    </div>
  );
}
