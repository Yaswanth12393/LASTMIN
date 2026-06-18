import { useState } from "react";
import axios from "axios";
import { jsPDF } from "jspdf";
import "./App.css";

function App() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState("");
  const [activeTab, setActiveTab] = useState("summary");

  const generateNotes = async () => {
    if (!file) {
      alert("Please select a PDF or PPTX file");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await axios.post(
        "https://lastmin-backend.onrender.com/upload",
        formData
      );

      setContent(response.data.content);
    } catch (error) {
      console.error(error);
      alert("Backend connection failed");
    }

    setLoading(false);
  };

  const copyNotes = () => {
    navigator.clipboard.writeText(content);
    alert("Notes copied successfully!");
  };

  const downloadTxt = () => {
    const blob = new Blob([content], {
      type: "text/plain",
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "LastMin_Notes.txt";
    link.click();
  };

  const downloadPDF = () => {
    const doc = new jsPDF();

    const lines = doc.splitTextToSize(
      content,
      180
    );

    doc.text(lines, 10, 10);

    doc.save("LastMin_Notes.pdf");
  };

  const getSection = (title) => {
    if (!content) return "";

    const upperContent = content.toUpperCase();

    const start = upperContent.indexOf(title);

    if (start === -1) {
      return "Section not found.";
    }

    const remaining = content.substring(start);

    const titles = [
      "SUMMARY",
      "FORMULA SHEET",
      "IMPORTANT QUESTIONS",
      "EXAM TOMORROW SHEET",
      "VIT-AP EXPECTED QUESTIONS",
      "STUDY PLAN",
    ];

    let end = remaining.length;

    for (const t of titles) {
      if (t !== title) {
        const pos = remaining.indexOf(t);

        if (pos > 0 && pos < end) {
          end = pos;
        }
      }
    }

    return remaining
      .substring(title.length, end)
      .trim();
  };

  return (
    <div className="container">
      <div className="card">

        <h1>LastMin</h1>

        <p className="subtitle">
          Turn PPTs & PDFs into
          Exam-Ready Notes in Seconds
        </p>

        <div className="stats-grid">
  <div className="stat-card">
    <h2>1000+</h2>
    <p>Notes Generated</p>
  </div>

  <div className="stat-card">
    <h2>50+</h2>
    <p>Subjects Covered</p>
  </div>

  <div className="stat-card">
    <h2>95%</h2>
    <p>Exam Accuracy</p>
  </div>
</div>

        <div className="feature-grid">
          <div className="feature-card">
            📄 Summary
          </div>

          <div className="feature-card">
            📐 Formula Sheet
          </div>

          <div className="feature-card">
            🎯 VIT-AP Prediction
          </div>

          <div className="feature-card">
            📚 Study Plan
          </div>
        </div>

        <label className="upload-box">

          <h3>⬆️ Upload Your Notes</h3>

          <p>
            Drag & Drop PDF/PPT
            <br />
            or click to browse
          </p>

          <input
            type="file"
            accept=".pdf,.ppt,.pptx"
            hidden
            onChange={(e) =>
              setFile(e.target.files[0])
            }
          />
        </label>
                {file && (
          <div className="file-info">
            <p>
              <strong>📄 File:</strong> {file.name}
            </p>

            <p>
              <strong>📦 Size:</strong>{" "}
              {(file.size / 1024).toFixed(2)} KB
            </p>
          </div>
        )}

        <button
          className="generate-btn"
          onClick={generateNotes}
        >
          {loading
            ? "🧠 AI is analyzing your notes..."
            : "⚡ Generate Notes"}
        </button>

        {content && (
          <>
            <div className="actions">

              <button
                className="action-btn"
                onClick={copyNotes}
              >
                📋 Copy Notes
              </button>

              <button
                className="action-btn"
                onClick={downloadTxt}
              >
                📥 Download TXT
              </button>

              <button
                className="action-btn"
                onClick={downloadPDF}
              >
                📄 Download PDF
              </button>

            </div>

            <div className="tabs">

              <button
                className={
                  activeTab === "summary"
                    ? "tab-active"
                    : ""
                }
                onClick={() =>
                  setActiveTab("summary")
                }
              >
                📄 Summary
              </button>

              <button
                className={
                  activeTab === "formula"
                    ? "tab-active"
                    : ""
                }
                onClick={() =>
                  setActiveTab("formula")
                }
              >
                📐 Formula Sheet
              </button>

              <button
                className={
                  activeTab === "questions"
                    ? "tab-active"
                    : ""
                }
                onClick={() =>
                  setActiveTab("questions")
                }
              >
                ❓ Questions
              </button>

              <button
                className={
                  activeTab === "exam"
                    ? "tab-active"
                    : ""
                }
                onClick={() =>
                  setActiveTab("exam")
                }
              >
                ⚡ Exam Tomorrow
              </button>

              <button
                className={
                  activeTab === "vitap"
                    ? "tab-active"
                    : ""
                }
                onClick={() =>
                  setActiveTab("vitap")
                }
              >
                🎯 VIT-AP Prediction
              </button>

              <button
                className={
                  activeTab === "study"
                    ? "tab-active"
                    : ""
                }
                onClick={() =>
                  setActiveTab("study")
                }
              >
                📚 Study Plan
              </button>

            </div>

            <div className="summary-card">

              {activeTab === "summary" && (
                <>
                  <h2>📄 Summary</h2>

                  <div className="content-box">
                    {getSection("SUMMARY")}
                  </div>
                </>
              )}

              {activeTab === "formula" && (
                <>
                  <h2>📐 Formula Sheet</h2>

                  <div className="content-box">
                    {getSection("FORMULA SHEET")}
                  </div>
                </>
              )}

              {activeTab === "questions" && (
                <>
                  <h2>❓ Important Questions</h2>

                  <div className="content-box">
                    {getSection(
                      "IMPORTANT QUESTIONS"
                    )}
                  </div>
                </>
              )}

              {activeTab === "exam" && (
                <>
                  <h2>⚡ Exam Tomorrow Sheet</h2>

                  <div className="content-box">
                    {getSection(
                      "EXAM TOMORROW SHEET"
                    )}
                  </div>
                </>
              )}

              {activeTab === "vitap" && (
                <>
                  <h2>
                    🎯 VIT-AP Expected Questions
                  </h2>

                  <div className="content-box">
                    {getSection(
                      "VIT-AP EXPECTED QUESTIONS"
                    )}
                  </div>
                </>
              )}

              {activeTab === "study" && (
                <>
                  <h2>📚 Study Plan</h2>

                  <div className="content-box">
                    {getSection(
                      "STUDY PLAN"
                    )}
                  </div>
                </>
              )}

            </div>
          </>
        )}

        <div className="footer">
          Built for VIT-AP Students ❤️
          <br />
          Powered by Groq AI
        </div>

      </div>
    </div>
  );
}

export default App;