import React, { useState } from "react";
import axios from "axios";
import "../styles/components/_ApplyModal.scss";
import api from "../../api.config";

interface ApplyModalProps {
  user_id: number;
  job_id: number;
  onClose?: () => void;
}

const ApplyModal: React.FC<ApplyModalProps> = ({
  onClose,
  user_id,
  job_id,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const [resumeFiles, setResumeFiles] = useState<File[]>([]);

  const [motivationFiles, setMotivationFiles] = useState<File[]>([]);

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleResumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setResumeFiles(Array.from(e.target.files));
      setMessage(null);
    }
  };

  const handleMotivationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setMotivationFiles(Array.from(e.target.files));
    }
  };

  const handleRemoveResume = (index: number) => {
    setResumeFiles(resumeFiles.filter((_, i) => i !== index));
  };

  const handleRemoveMotivation = (index: number) => {
    setMotivationFiles(motivationFiles.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setMessage(null);

    try {
      const formData = new FormData();
      formData.append("user_id", String(user_id));
      formData.append("job_id", String(job_id));

      formData.append("cv", resumeFiles[0]);
      formData.append("cover_letter", motivationFiles[0]);

      await api.post("/applications", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setIsOpen(false);
      if (onClose) onClose();

      setResumeFiles([]);
      setMotivationFiles([]);
    } catch (error) {
      setMessage({
        type: "error",
        text:
          error instanceof axios.AxiosError
            ? error.message
            : "Error submitting application. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const openModal = () => setIsOpen(true);

  const closeModal = () => {
    setIsOpen(false);
    setResumeFiles([]);
    setMotivationFiles([]);
    setMessage(null);
    if (onClose) onClose();
  };

  return (
    <>
      <button onClick={openModal} className="btn-apply">
        Apply
      </button>

      {isOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              ×
            </button>

            <h2 className="modal-title">Apply to Epitech</h2>

            <div className="modal-body">
              {message && (
                <div className={`message ${message.type}`}>{message.text}</div>
              )}
              <label className="file-label">
                Resume
                <span className="file-hint">
                  Be sure to include an updated resume *
                </span>
              </label>

              <input
                type="file"
                accept=".pdf"
                multiple
                onChange={handleResumeChange}
                className="file-input"
                id="resume-upload"
                disabled={loading}
              />

              <div className="file-list">
                {resumeFiles.map((file, index) => (
                  <div key={index} className="file-item">
                    <div className="file-icon">PDF</div>
                    <span className="file-name">{file.name}</span>
                    <button
                      className="file-download"
                      onClick={() => handleRemoveResume(index)}
                      disabled={loading}
                    >
                      ×
                    </button>
                  </div>
                ))}

                {resumeFiles.length === 0 && (
                  <label
                    htmlFor="resume-upload"
                    className="file-upload-placeholder"
                  >
                    <div className="file-icon">PDF</div>
                    <span className="file-name">
                      Click to upload your resume
                    </span>
                    <img src="../public/download.png" />
                  </label>
                )}
              </div>

              <input
                type="file"
                accept=".pdf"
                multiple
                onChange={handleMotivationChange}
                className="file-input"
                id="motivation-upload"
                disabled={loading}
              />

              <div className="file-list">
                {motivationFiles.map((file, index) => (
                  <div key={index} className="file-item">
                    <div className="file-icon">PDF</div>
                    <span className="file-name">{file.name}</span>
                    <button
                      className="file-download"
                      onClick={() => handleRemoveMotivation(index)}
                      disabled={loading}
                    >
                      ×
                    </button>
                  </div>
                ))}

                {motivationFiles.length === 0 && (
                  <label
                    htmlFor="motivation-upload"
                    className="file-upload-placeholder"
                  >
                    <div className="file-icon">PDF</div>
                    <span className="file-name">
                      Click to upload your motivation letter
                    </span>
                    <img src="../public/download.png" />
                  </label>
                )}
              </div>

              <button
                onClick={handleSubmit}
                className="btn-send"
                disabled={loading || resumeFiles.length === 0}
              >
                {loading ? "Sending..." : "Send!"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ApplyModal;
