import React from 'react';
import { X, Download, ExternalLink, Eye } from 'lucide-react';
import { Button } from './ui/button';

const CertificateModal = ({ certificate, isOpen, onClose }) => {
  if (!isOpen || !certificate) return null;

  const handleDownload = () => {
    window.open(certificate.url, '_blank');
  };

  const handleViewExternal = () => {
    window.open(certificate.url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200/50">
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
        <div className="p-6">
          {/* Certificate Preview */}
          <div className="mb-6">
            <div className="aspect-[4/3] bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border-2 border-dashed border-gray-300 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#DBCDF0] to-[#F2C6DE] flex items-center justify-center">
                  <Eye className="w-10 h-10 text-white" />
                </div>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">Certificate Preview</h4>
                <p className="text-gray-600 mb-4">{certificate.description}</p>
                <p className="text-sm text-gray-500">Click "Open Certificate" to view the full PDF</p>
              </div>
            </div>
          </div>

          {/* Certificate Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="glass-card p-4 rounded-xl">
              <h5 className="font-semibold text-gray-800 mb-2">Certificate Details</h5>
              <div className="space-y-2 text-sm">
                <div><span className="font-medium">Type:</span> {certificate.type}</div>
                <div><span className="font-medium">Category:</span> {certificate.category}</div>
                <div><span className="font-medium">File Size:</span> {certificate.size}</div>
              </div>
            </div>
            <div className="glass-card p-4 rounded-xl">
              <h5 className="font-semibold text-gray-800 mb-2">Completion Info</h5>
              <div className="space-y-2 text-sm">
                <div><span className="font-medium">Completed:</span> {certificate.date}</div>
                <div><span className="font-medium">Institution:</span> {certificate.issuer}</div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3">
            <Button
              onClick={handleViewExternal}
              className="flex items-center gap-2 bg-gradient-to-r from-[#DBCDF0] to-[#F2C6DE] text-white hover:scale-105 transition-transform"
            >
              <ExternalLink className="w-4 h-4" />
              Open Certificate
            </Button>
            <Button
              onClick={handleDownload}
              variant="outline"
              className="flex items-center gap-2 border-[#DBCDF0] text-[#DBCDF0] hover:bg-[#DBCDF0]/10"
            >
              <Download className="w-4 h-4" />
              Download PDF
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
  );
};

export default CertificateModal;