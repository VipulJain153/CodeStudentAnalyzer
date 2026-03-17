import "../css/FormComponent.css";
import { useState, useRef } from "react";

const FormComponent = () => {
  const [file, setFile] = useState(null);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const downloadRef = useRef(null);

  const sendFormData = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please select a file.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://127.0.0.1:8000/", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Upload failed");

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      setDownloadUrl(url);

    } catch (err) {
      console.error(err);
    }
  };

  const downloadFile = () => {
    if (downloadRef.current) {
      downloadRef.current.click();
    }
  };

  return (
    <div id="form-section">
      <section id="Analyze">
        <span className="analyze-heading">Upload CSV File</span>

        <form onSubmit={sendFormData}>
          <input
            type="file"
            accept=".csv"
            onChange={(e) => setFile(e.target.files[0])} name="uploader" id="uploader" className="hidden"
          />
          <label htmlFor="uploader" className="file-label">
            {file ? file.name : "Choose File"}
            </label>
          <div className="btns">
          <button type="submit">Analyze</button>
{downloadUrl && (
          <>
            <button onClick={downloadFile}>
              Download Results
            </button>

            {/* hidden link */}
            <a
              ref={downloadRef}
              href={downloadUrl}
              download="results.zip"
              style={{ display: "none" }}
            />
          </>
        )}
          </div>
        </form>
      </section>
    </div>
  );
};

export default FormComponent;