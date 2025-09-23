import React, { useState } from 'react';
import { X, Download, ExternalLink, Eye, AlertCircle } from 'lucide-react';
import { Button } from './ui/button';

const CertificateModal = ({ certificate, isOpen, onClose }) => {
  const [pdfError, setPdfError] = useState(false);

  if (!isOpen || !certificate) return null;

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = certificate.url;
    link.download = `${certificate.title}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleViewExternal = () => {
    window.open(certificate.url, '_blank');
  };

  const handlePdfError = () => {
    setPdfError(true);
  };

  const handlePdfLoad = () => {
    setPdfError(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-6xl max-h-[95vh] bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200/50 flex-shrink-0">
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-1">{certificate.title}</h3>
            <p className="text-gray-600">{certificate.issuer} • {certificate.year}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100/50 transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 overflow-hidden">
          {/* PDF Viewer */}
          <div className="h-full flex flex-col">
            <div className="flex-1 rounded-2xl overflow-hidden bg-gray-50 border-2 border-gray-200">
              {!pdfError ? (
                <iframe
                  src={`${certificate.url}#toolbar=1&navpanes=1&scrollbar=1`}
                  title={certificate.title}
                  className="w-full h-full min-h-[600px]"
                  onError={handlePdfError}
                  onLoad={handlePdfLoad}
                  style={{
                    border: 'none',
                    borderRadius: '1rem'
                  }}
                />
              ) : (
                <div className="h-full flex items-center justify-center">
                  <div className="text-center p-8">
                    <AlertCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h4 className="text-lg font-semibold text-gray-700 mb-2">PDF Preview Not Available</h4>
                    <p className="text-gray-600 mb-6">
                      The PDF cannot be displayed in this viewer. You can still download or open it in a new tab.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                      <Button
                        onClick={handleViewExternal}
                        className="flex items-center gap-2 bg-gradient-to-r from-[#DBCDF0] to-[#F2C6DE] text-white hover:scale-105 transition-transform"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Open in New Tab
                      </Button>
                      <Button
                        onClick={handleDownload}
                        variant="outline"
                        className="flex items-center gap-2 border-[#DBCDF0] text-[#DBCDF0] hover:bg-[#DBCDF0]/10"
                      >
                        <Download className="w-4 h-4" />
                        Download PDF
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-gray-200/50 flex-shrink-0">
          <div className="flex flex-wrap gap-3 justify-between items-center">
            <div className="text-sm text-gray-600">
              <span className="font-medium">{certificate.type}</span> • 
              <span className="ml-1">{certificate.category}</span> • 
              <span className="ml-1">{certificate.size}</span>
            </div>
            <div className="flex gap-3">
              <Button
                onClick={handleViewExternal}
                className="flex items-center gap-2 bg-gradient-to-r from-[#DBCDF0] to-[#F2C6DE] text-white hover:scale-105 transition-transform"
              >
                <ExternalLink className="w-4 h-4" />
                Open in New Tab
              </Button>
              <Button
                onClick={handleDownload}
                variant="outline"
                className="flex items-center gap-2 border-[#DBCDF0] text-[#DBCDF0] hover:bg-[#DBCDF0]/10"
              >
                <Download className="w-4 h-4" />
                Download
              </Button>
              <Button
                onClick={onClose}
                variant="ghost"
                className="text-gray-600 hover:bg-gray-100/50"
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertificateModal;