import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Upload, 
  FileText, 
  X, 
  CheckCircle, 
  AlertCircle, 
  Database, 
  MapPin,
  Eye,
  Download,
  Trash2,
  ArrowRight,
  Sparkles
} from 'lucide-react';

const DataUploadPage = () => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [previewData, setPreviewData] = useState([]);
  const [columns, setColumns] = useState([]);
  const [columnMapping, setColumnMapping] = useState({});
  const [mappingStep, setMappingStep] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Sample data for demo
  const sampleData = [
    { customerId: 'CUST001', serviceType: 'Cloud Storage', amount: 29.99, date: '2024-01-15', status: 'Active' },
    { customerId: 'CUST002', serviceType: 'API Calls', amount: 45.50, date: '2024-01-15', status: 'Active' },
    { customerId: 'CUST003', serviceType: 'Database', amount: 89.99, date: '2024-01-15', status: 'Suspended' },
    { customerId: 'CUST004', serviceType: 'Bandwidth', amount: 12.75, date: '2024-01-15', status: 'Active' },
    { customerId: 'CUST005', serviceType: 'Support', amount: 199.00, date: '2024-01-15', status: 'Active' },
  ];

  const sampleColumns = [
    { id: 'customerId', name: 'Customer ID', type: 'identifier', required: true },
    { id: 'serviceType', name: 'Service Type', type: 'categorical', required: true },
    { id: 'amount', name: 'Amount', type: 'numeric', required: true },
    { id: 'date', name: 'Date', type: 'date', required: true },
    { id: 'status', name: 'Status', type: 'categorical', required: false },
  ];

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  }, []);

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleFileUpload = (file) => {
    if (!file.name.match(/\.(csv|xlsx)$/)) {
      alert('Please upload a CSV or Excel file');
      return;
    }

    setUploadedFile(file);
    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          // Simulate file processing
          setTimeout(() => {
            setPreviewData(sampleData);
            setColumns(sampleColumns);
            setColumnMapping({
              customerId: 'customerId',
              serviceType: 'serviceType',
              amount: 'amount',
              date: 'date',
              status: 'status'
            });
          }, 500);
          return 100;
        }
        return prev + 10;
      });
    }, 100);
  };

  const removeFile = () => {
    setUploadedFile(null);
    setPreviewData([]);
    setColumns([]);
    setColumnMapping({});
    setMappingStep(1);
    setUploadProgress(0);
  };

  const handleColumnMappingChange = (field, columnId) => {
    setColumnMapping(prev => ({
      ...prev,
      [field]: columnId
    }));
  };

  const startAnalysis = () => {
    setIsAnalyzing(true);
    // Simulate analysis
    setTimeout(() => {
      setIsAnalyzing(false);
      // Navigate to dashboard (in real app)
      console.log('Analysis complete, navigating to dashboard...');
    }, 3000);
  };

  const getColumnTypeIcon = (type) => {
    switch (type) {
      case 'identifier':
        return <Database className="w-4 h-4 text-blue-500" />;
      case 'numeric':
        return <span className="text-green-500 font-mono">123</span>;
      case 'date':
        return <span className="text-purple-500 font-mono">📅</span>;
      case 'categorical':
        return <span className="text-orange-500 font-mono">ABC</span>;
      default:
        return <span className="text-gray-500">?</span>;
    }
  };

  const getColumnTypeColor = (type) => {
    switch (type) {
      case 'identifier': return 'bg-blue-100 text-blue-800';
      case 'numeric': return 'bg-green-100 text-green-800';
      case 'date': return 'bg-purple-100 text-purple-800';
      case 'categorical': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">Data Upload & Analysis</h1>
        <p className="text-neutral-600">Upload your revenue data to detect potential leakage patterns using GenAI</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Upload Area */}
        <div className="lg:col-span-2 space-y-6">
          {/* File Upload Zone */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-lg border-2 border-dashed border-neutral-300 p-8 text-center"
          >
            {!uploadedFile ? (
              <div
                className={`transition-all duration-200 ${
                  isDragOver ? 'border-primary-400 bg-primary-50' : ''
                }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
              >
                <Upload className={`mx-auto h-16 w-16 mb-4 transition-colors ${
                  isDragOver ? 'text-primary-600' : 'text-neutral-400'
                }`} />
                <h3 className="text-lg font-medium text-neutral-900 mb-2">
                  {isDragOver ? 'Drop your file here' : 'Upload your data file'}
                </h3>
                <p className="text-neutral-600 mb-6">
                  Drag and drop your CSV or Excel file, or click to browse
                </p>
                <label className="btn-primary cursor-pointer inline-block">
                  Choose File
                  <input
                    type="file"
                    accept=".csv,.xlsx"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </label>
                <p className="text-xs text-neutral-500 mt-3">
                  Supported formats: CSV, Excel (.xlsx)
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <FileText className="h-8 w-8 text-primary-600" />
                    <div>
                      <h3 className="font-medium text-neutral-900">{uploadedFile.name}</h3>
                      <p className="text-sm text-neutral-500">
                        {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={removeFile}
                    className="p-2 text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 rounded-lg transition-colors"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Upload Progress */}
                {isUploading && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Uploading...</span>
                      <span>{uploadProgress}%</span>
                    </div>
                    <div className="w-full bg-neutral-200 rounded-full h-2">
                      <motion.div
                        className="bg-primary-600 h-2 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${uploadProgress}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </div>
                )}

                {/* Success Message */}
                {!isUploading && uploadProgress === 100 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center justify-center space-x-2 text-success-600 bg-success-50 p-3 rounded-lg"
                  >
                    <CheckCircle className="h-5 w-5" />
                    <span>File uploaded successfully!</span>
                  </motion.div>
                )}
              </div>
            )}
          </motion.div>

          {/* Data Preview */}
          {previewData.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-neutral-900">Data Preview</h3>
                <div className="flex items-center space-x-2 text-sm text-neutral-500">
                  <Eye className="h-4 w-4" />
                  <span>{previewData.length} rows</span>
                </div>
              </div>
              
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-neutral-200">
                  <thead className="bg-neutral-50">
                    <tr>
                      {columns.map((column) => (
                        <th
                          key={column.id}
                          className="px-3 py-3 text-left text-xs font-medium text-neutral-500 uppercase tracking-wider"
                        >
                          <div className="flex items-center space-x-2">
                            {getColumnTypeIcon(column.type)}
                            <span>{column.name}</span>
                            {column.required && (
                              <span className="text-danger-500">*</span>
                            )}
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-neutral-200">
                    {previewData.map((row, index) => (
                      <tr key={index} className="hover:bg-neutral-50">
                        {columns.map((column) => (
                          <td key={column.id} className="px-3 py-2 text-sm text-neutral-900">
                            {row[column.id]}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}
        </div>

        {/* Column Mapping Sidebar */}
        {columns.length > 0 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center space-x-2 mb-4">
              <MapPin className="h-5 w-5 text-primary-600" />
              <h3 className="text-lg font-medium text-neutral-900">Column Mapping</h3>
            </div>

            <div className="space-y-4">
              {columns.map((column) => (
                <div key={column.id} className="space-y-2">
                  <label className="block text-sm font-medium text-neutral-700">
                    <div className="flex items-center space-x-2">
                      {getColumnTypeIcon(column.type)}
                      <span>{column.name}</span>
                      {column.required && (
                        <span className="text-danger-500">*</span>
                      )}
                    </div>
                  </label>
                  
                  <div className="flex items-center space-x-2">
                    <select
                      value={columnMapping[column.id] || ''}
                      onChange={(e) => handleColumnMappingChange(column.id, e.target.value)}
                      className="flex-1 px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm"
                    >
                      <option value="">Select field...</option>
                      {columns.map((col) => (
                        <option key={col.id} value={col.id}>
                          {col.name}
                        </option>
                      ))}
                    </select>
                    
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getColumnTypeColor(column.type)}`}>
                      {column.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Analysis Button */}
            <motion.button
              onClick={startAnalysis}
              disabled={isAnalyzing}
              className="w-full mt-6 btn-primary flex items-center justify-center space-x-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isAnalyzing ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  <span>Start GenAI Analysis</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </motion.button>

            {/* Analysis Progress */}
            {isAnalyzing && (
              <div className="mt-4 p-4 bg-primary-50 rounded-lg">
                <div className="flex items-center space-x-2 text-primary-700 mb-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-600"></div>
                  <span className="text-sm font-medium">GenAI Analysis in Progress</span>
                </div>
                <p className="text-xs text-primary-600">
                  Our AI is analyzing your data for revenue leakage patterns...
                </p>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default DataUploadPage;
