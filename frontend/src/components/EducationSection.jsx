import React from 'react';
import { FileText, Download, Eye } from 'lucide-react';

const EducationSection = ({ data }) => {
  const openCertificate = (url) => {
    window.open(url, '_blank');
  };

  return (
    <section id="education" className="section-padding bg-gradient-to-br from-[#F7D9C4]/20 to-[#FAEDCB]/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title">Education & Certifications</h2>
          <p className="section-subtitle">Continuously learning and growing</p>
        </div>

        <div className="education-container">
          {/* Certificates */}
          <div className="certificates-grid">
            <h3 className="text-2xl font-bold mb-6 text-gray-800 text-center">
              Professional Certificates
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {data.certificates.map((cert, index) => (
                <div key={index} className="certificate-card glass-card p-6 rounded-2xl">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <div 
                        className="certificate-icon mr-4"
                        style={{ backgroundColor: `${['#C9E4DE', '#DBCDF0', '#F2C6DE'][index % 3]}30` }}
                      >
                        <FileText className="w-6 h-6 text-gray-700" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">{cert.name}</h4>
                        <p className="text-sm text-gray-600">PDF • {cert.size}</p>
                      </div>
                    </div>
                    <div className="certificate-actions">
                      <button 
                        className="action-btn mr-2" 
                        title="View Certificate"
                        onClick={() => openCertificate(cert.url)}
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button 
                        className="action-btn" 
                        title="Download"
                        onClick={() => openCertificate(cert.url)}
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="certificate-preview">
                    <div className="preview-placeholder">
                      <p className="text-sm text-gray-500">Click to view certificate</p>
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
                  <div className="stat-text">Professional Certificates</div>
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