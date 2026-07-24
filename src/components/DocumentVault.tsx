import React, { useState } from 'react';
import { DocumentVaultItem } from '../types';
import { FolderCheck, Search, Plus, FileText, Download, ShieldCheck, Calendar, Lock, ExternalLink, X } from 'lucide-react';
import { downloadVaultDocument } from '../utils/downloadHelper';

interface DocumentVaultProps {
  documents: DocumentVaultItem[];
  onUploadDocument: (doc: DocumentVaultItem) => void;
}

export const DocumentVault: React.FC<DocumentVaultProps> = ({ documents, onUploadDocument }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [docName, setDocName] = useState('');
  const [docCategory, setDocCategory] = useState('Tax & Accounting');

  const [previewPdf, setPreviewPdf] = useState<{
    title: string;
    category: string;
    hash: string;
    dataUri: string;
    blobUrl: string;
    filename: string;
  } | null>(null);

  const filtered = documents.filter(d => {
    const matchesSearch = d.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'All' || d.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const handleDownloadDoc = (docItem: DocumentVaultItem) => {
    const result = downloadVaultDocument(docItem.title, docItem.category, docItem.verificationHash);
    if (result) {
      setPreviewPdf({
        title: docItem.title,
        category: docItem.category,
        hash: docItem.verificationHash,
        dataUri: result.dataUri,
        blobUrl: result.blobUrl,
        filename: result.filename,
      });
    }
  };

  const handleModalSaveFile = () => {
    if (!previewPdf) return;
    downloadVaultDocument(previewPdf.title, previewPdf.category, previewPdf.hash);
  };

  const handleCreateDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName) return;

    const newDoc: DocumentVaultItem = {
      id: 'doc-custom-' + Date.now(),
      title: docName,
      category: docCategory as any,
      fileType: 'PDF',
      uploadedDate: new Date().toISOString().split('T')[0],
      uploadDate: new Date().toISOString().split('T')[0],
      expiryDate: '2027-12-31',
      fileSize: '1.8 MB',
      status: 'Verified',
      uploadedBy: 'Compliance Manager',
      verificationHash: '0x' + Math.random().toString(16).substring(2, 10).toUpperCase()
    };

    onUploadDocument(newDoc);
    setIsModalOpen(false);
    setDocName('');
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto font-sans text-white">
      {/* Header */}
      <div className="bg-[#041B13] border border-emerald-800 rounded-3xl p-6 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-emerald-600/30 border border-emerald-500/40 text-emerald-400 rounded-2xl shadow">
              <FolderCheck className="w-6 h-6 text-emerald-400" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-white">
                Compliance Document Vault & Evidence Repository
              </h2>
              <p className="text-xs text-emerald-200">
                Encrypted storage for licenses, tax receipts, and audit verification hashes
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-emerald-600/30 flex items-center space-x-1.5 transition cursor-pointer"
          >
            <Plus className="w-4 h-4 text-amber-300" />
            <span>Upload Document to Vault</span>
          </button>
        </div>

        {/* Search */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 text-xs">
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 absolute left-3 top-3 text-emerald-400" />
            <input
              type="text"
              placeholder="AI Semantic Search in Vault..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 p-2.5 bg-[#031710] border border-emerald-800 rounded-xl text-white font-semibold placeholder:text-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-[#031710] border border-emerald-800 text-white p-2.5 rounded-xl text-xs font-bold cursor-pointer focus:outline-none focus:ring-1 focus:ring-emerald-500"
          >
            <option value="All" className="bg-[#041B13] text-white">All Categories</option>
            <option value="Tax & Accounting" className="bg-[#041B13] text-white">Tax & Accounting</option>
            <option value="HR & Labor" className="bg-[#041B13] text-white">HR & Labor</option>
            <option value="Licensing & Permits" className="bg-[#041B13] text-white">Licensing & Permits</option>
            <option value="OSHA & Workplace Safety" className="bg-[#041B13] text-white">OSHA & Safety</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(doc => (
          <div
            key={doc.id}
            className="bg-[#041B13] border border-emerald-800 rounded-2xl p-5 space-y-3 shadow-md hover:border-emerald-600/80 transition flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="bg-[#06241A] border border-emerald-600/80 text-white text-[10px] font-bold px-2.5 py-1 rounded-xl">
                  {doc.category}
                </span>
                <span className="text-[10px] font-mono text-emerald-400 font-bold flex items-center">
                  <ShieldCheck className="w-3.5 h-3.5 mr-1 text-emerald-400" /> Verified
                </span>
              </div>

              <div className="flex items-start space-x-3">
                <FileText className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-extrabold text-sm text-white line-clamp-1">
                    {doc.title}
                  </h3>
                  <p className="text-[11px] text-emerald-200 font-mono mt-0.5">
                    Size: {doc.fileSize} • Uploaded: {doc.uploadDate || doc.uploadedDate}
                  </p>
                </div>
              </div>

              <div className="bg-[#031710] p-2.5 rounded-xl text-[11px] font-mono text-emerald-100 space-y-1 border border-emerald-900/60">
                <div className="truncate"><span className="font-semibold text-emerald-300">Hash:</span> {doc.verificationHash}</div>
                <div><span className="font-semibold text-emerald-300">Expires:</span> {doc.expiryDate || 'N/A'}</div>
              </div>
            </div>

            {/* Dark Green CTA Button matching page theme */}
            <button
              onClick={() => handleDownloadDoc(doc)}
              className="w-full mt-2 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-extrabold text-xs py-2.5 rounded-xl flex items-center justify-center space-x-1.5 transition cursor-pointer shadow-lg shadow-emerald-600/20 border border-emerald-500/30"
            >
              <Download className="w-3.5 h-3.5 text-amber-300" />
              <span>Download Signed Copy</span>
            </button>
          </div>
        ))}
      </div>

      {/* Signed Copy Preview & Download Modal */}
      {previewPdf && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#041B13] border border-emerald-800 rounded-3xl p-6 max-w-2xl w-full space-y-4 shadow-2xl text-white">
            <div className="flex items-center justify-between border-b border-emerald-800 pb-3">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-xl border border-emerald-500/30">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-white">
                    Signed Copy Verified & Generated
                  </h3>
                  <p className="text-xs text-emerald-300 font-mono">
                    Verification Hash: {previewPdf.hash}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setPreviewPdf(null)}
                className="text-emerald-400 hover:text-white font-bold text-sm px-2 py-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <p className="text-xs text-emerald-100 font-medium">
                Official signed copy for <span className="font-extrabold text-white">{previewPdf.title}</span> ({previewPdf.category}) has been generated. Use the buttons below to save or view the PDF.
              </p>

              <div className="border border-emerald-800 rounded-2xl overflow-hidden h-80 bg-[#031710] flex items-center justify-center">
                {previewPdf.dataUri ? (
                  <iframe
                    src={previewPdf.dataUri}
                    title={previewPdf.title}
                    className="w-full h-full border-0"
                  />
                ) : (
                  <div className="text-center p-4 space-y-2">
                    <FileText className="w-10 h-10 text-emerald-400 mx-auto" />
                    <p className="text-xs font-bold text-white">
                      Signed PDF Document Ready
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-emerald-800">
              <button
                onClick={handleModalSaveFile}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-emerald-600/30 inline-flex items-center space-x-1.5 transition cursor-pointer"
              >
                <Download className="w-4 h-4 text-amber-300" />
                <span>Save PDF File</span>
              </button>

              <a
                href={previewPdf.blobUrl || previewPdf.dataUri}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#031710] hover:bg-emerald-950 text-white font-bold text-xs px-4 py-2.5 rounded-xl border border-emerald-700 transition cursor-pointer inline-flex items-center space-x-1.5"
              >
                <ExternalLink className="w-4 h-4 text-emerald-400" />
                <span>Open PDF in New Tab</span>
              </a>

              <button
                onClick={() => setPreviewPdf(null)}
                className="px-4 py-2.5 bg-emerald-950 text-white font-bold text-xs rounded-xl border border-emerald-800 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#041B13] border border-emerald-800 rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl text-white">
            <h3 className="text-lg font-extrabold text-white">
              Upload Document to Encrypted Vault
            </h3>

            <form onSubmit={handleCreateDoc} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-white mb-1">Document Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Annual Shop & Establishment License 2026"
                  value={docName}
                  onChange={(e) => setDocName(e.target.value)}
                  className="w-full p-2.5 bg-[#031710] border border-emerald-800 rounded-xl text-white font-medium focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block font-bold text-white mb-1">Category</label>
                <select
                  value={docCategory}
                  onChange={(e) => setDocCategory(e.target.value)}
                  className="w-full p-2.5 bg-[#031710] border border-emerald-800 rounded-xl text-white font-medium"
                >
                  <option value="Tax & Accounting" className="bg-[#041B13] text-white">Tax & Accounting</option>
                  <option value="HR & Labor" className="bg-[#041B13] text-white">HR & Labor</option>
                  <option value="Licensing & Permits" className="bg-[#041B13] text-white">Licensing & Permits</option>
                  <option value="OSHA & Workplace Safety" className="bg-[#041B13] text-white">OSHA & Safety</option>
                </select>
              </div>

              <div className="border-2 border-dashed border-emerald-800 p-6 rounded-2xl text-center space-y-1 bg-[#031710]">
                <FileText className="w-8 h-8 text-emerald-400 mx-auto" />
                <p className="font-bold text-white">Drag & drop PDF or click to select</p>
                <p className="text-[10px] text-emerald-300">Supported formats: PDF, DOCX, PNG up to 25MB</p>
              </div>

              <div className="pt-3 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-emerald-950 text-white rounded-xl font-bold border border-emerald-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow cursor-pointer"
                >
                  Upload & Hash Document
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
