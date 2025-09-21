import React from 'react';
import { FileText, Download, Eye, Award, Calendar, Building } from 'lucide-react';

const EducationSection = ({ data }) => {
  const openCertificate = (url) => {
    window.open(url, '_blank');
  };

  const colors = ['#C9E4DE', '#DBCDF0', '#F2C6DE'];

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
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {data.certificates.map((cert, index) => (
                <div key={index} className="certificate-card glass-card p-6 rounded-2xl hover:transform hover:scale-105 transition-all duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <div 
                        className="certificate-icon mr-3"
                        style={{ backgroundColor: `${colors[index % 3]}30` }}
                      >
                        <Award className="w-6 h-6 text-gray-700" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-800 text-sm leading-tight">{cert.name}</h4>
                        <p className="text-xs text-gray-600 mt-1">{cert.type}</p>
                      </div>
                    </div>
                    <div className="certificate-actions flex gap-1">
                      <button 
                        className="action-btn" 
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
                  
                  {/* Certificate Preview */}
                  <div className="certificate-preview mb-4">
                    <div 
                      className="preview-content rounded-lg p-4 cursor-pointer"
                      style={{ backgroundColor: `${colors[index % 3]}15`, border: `1px solid ${colors[index % 3]}30` }}
                      onClick={() => openCertificate(cert.url)}
                    >
                      <div className="preview-header mb-3">
                        <div className="flex items-center justify-center mb-2">
                          <FileText className="w-8 h-8 text-gray-600" />
                        </div>
                        <div className="text-center">
                          <h5 className="font-semibold text-gray-800 text-sm mb-1">Certificate of Achievement</h5>
                          <p className="text-xs text-gray-600 italic">{cert.name}</p>
                        </div>
                      </div>
                      
                      <div className="preview-details space-y-2">
                        <div className="flex items-center text-xs text-gray-700">
                          <Building className="w-3 h-3 mr-2" />
                          <span className="truncate">{cert.organization}</span>
                        </div>
                        <div className="flex items-center text-xs text-gray-700">
                          <Calendar className="w-3 h-3 mr-2" />
                          <span>{cert.date}</span>
                        </div>
                      </div>
                      
                      <div className="preview-footer mt-3 pt-2 border-t border-gray-200">
                        <p className="text-xs text-gray-500 text-center">Click to view full certificate</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="certificate-meta">
                    <p className="text-xs text-gray-500">PDF • {cert.size}</p>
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