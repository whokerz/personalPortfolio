import React, { useState } from 'react';
import { FileText, Upload, Download, Eye } from 'lucide-react';

const EducationSection = ({ data }) => {
  const [dragOver, setDragOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    // Future: Handle file upload
    console.log('Files dropped:', e.dataTransfer.files);
  };

  const placeholderCertificates = [
    { name: "Project Management Certificate", type: "PDF", size: "2.4 MB" },
    { name: "FlutterFlow Specialist", type: "PDF", size: "1.8 MB" },
    { name: "AI Fundamentals Course", type: "PDF", size: "3.1 MB" },
    { name: "Low-Code Development", type: "PDF", size: "2.9 MB" }
  ];

  return (
    <section id="education" className="section-padding bg-gradient-to-br from-[#F7D9C4]/20 to-[#FAEDCB]/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title">Education & Certifications</h2>
          <p className="section-subtitle">Continuously learning and growing</p>
        </div>

        <div className="education-container">
          {/* Upload Area */}
          <div className="mb-8">
            <div
              className={`upload-area ${dragOver ? 'drag-over' : ''}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <div className="upload-content">
                <Upload className="w-12 h-12 mx-auto mb-4 text-[#DBCDF0]" />
                <h3 className="text-xl font-semibold mb-2 text-gray-800">
                  Upload Your Certificates
                </h3>
                <p className="text-gray-600 mb-4">
                  {data.placeholder}
                </p>
                <button className="upload-btn">
                  Choose Files
                </button>
                <p className="text-sm text-gray-500 mt-2">
                  or drag and drop PDF files here
                </p>
              </div>
            </div>
          </div>

          {/* Placeholder Certificates */}
          <div className="certificates-grid">
            <h3 className="text-2xl font-bold mb-6 text-gray-800 text-center">
              Placeholder Certificates
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {placeholderCertificates.map((cert, index) => (
                <div key={index} className="certificate-card glass-card p-6 rounded-2xl">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <div 
                        className="certificate-icon mr-4"
                        style={{ backgroundColor: `${Object.values({
                          '#C9E4DE': 0,
                          '#DBCDF0': 1,
                          '#F2C6DE': 2,
                          '#C6DEF1': 3
                        })[index] || '#C9E4DE'}30` }}
                      >
                        <FileText className="w-6 h-6 text-gray-700" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">{cert.name}</h4>
                        <p className="text-sm text-gray-600">{cert.type} • {cert.size}</p>
                      </div>
                    </div>
                    <div className="certificate-actions">
                      <button className="action-btn mr-2" title="Preview">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="action-btn" title="Download">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="certificate-preview">
                    <div className="preview-placeholder">
                      <p className="text-sm text-gray-500">Certificate preview will appear here</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education Journey */}
          <div className="education-journey mt-12">
            <div className="glass-card p-8 rounded-2xl text-center">
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Learning Journey</h3>
              <p className="text-gray-700 mb-6">
                My education doesn't stop at formal certifications. Every project, every challenge, 
                every new technology I encounter becomes a learning opportunity.
              </p>
              <div className="journey-stats grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="stat-bubble">
                  <span className="stat-emoji">📖</span>
                  <div className="stat-text">Continuous Learning</div>
                </div>
                <div className="stat-bubble">
                  <span className="stat-emoji">🎓</span>
                  <div className="stat-text">Multiple Certifications</div>
                </div>
                <div className="stat-bubble">
                  <span className="stat-emoji">🚀</span>
                  <div className="stat-text">Always Growing</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;