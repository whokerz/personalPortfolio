import React, { useState } from 'react';
import { FileText, Download, Eye, Award, Calendar, Building, Star } from 'lucide-react';
import CertificateModal from './CertificateModal';
import { Button } from './ui/button';

const EducationSection = ({ data }) => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = (certificate) => {
    setSelectedCertificate(certificate);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedCertificate(null);
  };

  const getCertificateIcon = (category) => {
    switch (category) {
      case 'Artificial Intelligence':
        return '🤖';
      case 'Project Management':
        return '📋';
      case 'Business Administration':
        return '💼';
      case 'Financial Management':
        return '💰';
      default:
        return '📜';
    }
  };

  const colors = ['#C9E4DE', '#DBCDF0', '#F2C6DE', '#C6DEF1'];

  return (
    <section id="education" className="section-padding bg-gradient-to-br from-[#F7D9C4]/20 to-[#FAEDCB]/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="section-title">Education & Certifications</h2>
          <p className="section-subtitle">Continuously learning and growing</p>
        </div>

        {/* Professional Certificates Section */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-4 text-gray-800">Professional Certificates</h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A collection of professional certifications spanning business administration, 
              project management, financial systems, and cutting-edge AI technologies.
            </p>
          </div>

          {/* Certificates Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {data.certificates.map((cert, index) => (
              <div 
                key={cert.id} 
                className="certificate-card group cursor-pointer"
                onClick={() => openModal(cert)}
              >
                <div 
                  className="glass-card p-6 rounded-2xl h-full flex flex-col transition-all duration-300 hover:scale-105 hover:shadow-xl"
                  style={{ 
                    background: `linear-gradient(135deg, ${colors[index % 4]}15, ${colors[index % 4]}25)`,
                    borderColor: `${colors[index % 4]}40`
                  }}
                >
                  {/* Certificate Preview/Icon */}
                  <div className="mb-4">
                    <div 
                      className="aspect-[4/3] rounded-xl flex items-center justify-center relative overflow-hidden"
                      style={{ backgroundColor: `${colors[index % 4]}20` }}
                    >
                      {/* Decorative Pattern */}
                      <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-2 left-2 w-8 h-8 rounded-full" style={{ backgroundColor: colors[index % 4] }} />
                        <div className="absolute bottom-2 right-2 w-6 h-6 rounded-full" style={{ backgroundColor: colors[(index + 1) % 4] }} />
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full" style={{ backgroundColor: colors[(index + 2) % 4] }} />
                      </div>
                      
                      {/* Main Content */}
                      <div className="relative z-10 text-center">
                        <div className="text-4xl mb-2">{getCertificateIcon(cert.category)}</div>
                        <div 
                          className="w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-2"
                          style={{ backgroundColor: `${colors[index % 4]}40` }}
                        >
                          <Award className="w-6 h-6 text-gray-700" />
                        </div>
                        <div className="text-xs font-medium text-gray-600">{cert.category}</div>
                      </div>

                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <Eye className="w-8 h-8 text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Certificate Info */}
                  <div className="flex-grow">
                    <h4 className="font-bold text-gray-800 text-sm leading-tight mb-2 line-clamp-2">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-gray-600 mb-3">{cert.type}</p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-xs text-gray-700">
                        <Building className="w-3 h-3 mr-2 flex-shrink-0" />
                        <span className="truncate">{cert.issuer}</span>
                      </div>
                      <div className="flex items-center text-xs text-gray-700">
                        <Calendar className="w-3 h-3 mr-2 flex-shrink-0" />
                        <span>{cert.year}</span>
                      </div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <div className="flex gap-2">
                    <Button
                      className="flex-1 text-xs py-2"
                      style={{ 
                        background: `linear-gradient(135deg, ${colors[index % 4]}, ${colors[(index + 1) % 4]})`,
                        color: 'white'
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        openModal(cert);
                      }}
                    >
                      <Eye className="w-3 h-3 mr-1" />
                      View Details
                    </Button>
                    <Button
                      variant="outline"
                      className="px-3 py-2 border-gray-300"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(cert.url, '_blank');
                      }}
                      title="Open PDF directly"
                    >
                      <FileText className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Journey Section */}
        <div className="education-journey">
          <div className="glass-card p-8 rounded-2xl text-center">
            <div className="flex items-center justify-center mb-4">
              <Star className="w-8 h-8 text-[#DBCDF0] mr-2" />
              <h3 className="text-2xl font-bold text-gray-800">Learning Journey</h3>
              <Star className="w-8 h-8 text-[#F2C6DE] ml-2" />
            </div>
            <p className="text-gray-700 mb-8 max-w-3xl mx-auto">
              My education doesn't stop at formal certifications. Every project, every challenge, 
              every new technology I encounter becomes a learning opportunity. From business fundamentals 
              to cutting-edge AI, I'm constantly expanding my knowledge base.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="stat-bubble">
                <span className="stat-emoji">📚</span>
                <div className="stat-number">{data.certificates.length}</div>
                <div className="stat-text">Professional Certificates</div>
              </div>
              <div className="stat-bubble">
                <span className="stat-emoji">🎓</span>
                <div className="stat-number">8+</div>
                <div className="stat-text">Years Learning</div>
              </div>
              <div className="stat-bubble">
                <span className="stat-emoji">🏢</span>
                <div className="stat-number">4</div>
                <div className="stat-text">Prestigious Institutions</div>
              </div>
              <div className="stat-bubble">
                <span className="stat-emoji">🚀</span>
                <div className="stat-number">∞</div>
                <div className="stat-text">Always Growing</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Certificate Modal */}
      <CertificateModal
        certificate={selectedCertificate}
        isOpen={modalOpen}
        onClose={closeModal}
      />
    </section>
  );
};

export default EducationSection;