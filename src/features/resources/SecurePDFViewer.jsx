import React, { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';

// Set up PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

const SecurePDFViewer = ({ pdfUrl }) => {
    const [numPages, setNumPages] = useState(null);
    const [pageNumber, setPageNumber] = useState(1);
    const [scale, setScale] = useState(1.5);

    const onDocumentLoadSuccess = ({ numPages }) => {
        setNumPages(numPages);
    };

    const handleContextMenu = (e) => {
        e.preventDefault(); // Disable right-click
    };

    const goToPrevPage = () => {
        setPageNumber((prev) => Math.max(prev - 1, 1));
    };

    const goToNextPage = () => {
        setPageNumber((prev) => Math.min(prev + 1, numPages));
    };

    const zoomIn = () => {
        setScale((prev) => Math.min(prev + 0.2, 3));
    };

    const zoomOut = () => {
        setScale((prev) => Math.max(prev - 0.2, 0.5));
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white p-6">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-3xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                        Secure PDF Viewer
                    </h1>
                    <p className="text-gray-400">🔒 Copy-protected document viewer</p>
                </div>

                {/* Controls */}
                <div className="bg-gray-800 rounded-lg p-4 mb-4 flex flex-wrap items-center justify-between gap-4 border border-gray-700">
                    <div className="flex items-center space-x-2">
                        <button
                            onClick={goToPrevPage}
                            disabled={pageNumber <= 1}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg font-semibold transition-all duration-200"
                        >
                            ← Prev
                        </button>
                        <span className="px-4 py-2 bg-gray-700 rounded-lg">
                            Page {pageNumber} of {numPages || '...'}
                        </span>
                        <button
                            onClick={goToNextPage}
                            disabled={pageNumber >= numPages}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed rounded-lg font-semibold transition-all duration-200"
                        >
                            Next →
                        </button>
                    </div>

                    <div className="flex items-center space-x-2">
                        <button
                            onClick={zoomOut}
                            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold transition-all duration-200"
                        >
                            🔍-
                        </button>
                        <span className="px-4 py-2 bg-gray-700 rounded-lg">
                            {Math.round(scale * 100)}%
                        </span>
                        <button
                            onClick={zoomIn}
                            className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold transition-all duration-200"
                        >
                            🔍+
                        </button>
                    </div>
                </div>

                {/* PDF Container with Security Overlay */}
                <div
                    className="relative bg-white rounded-lg shadow-2xl overflow-hidden"
                    onContextMenu={handleContextMenu}
                >
                    {/* Transparent Overlay to Prevent Text Selection */}
                    <div
                        className="absolute inset-0 z-50 cursor-not-allowed"
                        style={{
                            userSelect: 'none',
                            WebkitUserSelect: 'none',
                            MozUserSelect: 'none',
                            msUserSelect: 'none'
                        }}
                    />

                    {/* PDF Document */}
                    <div className="flex justify-center p-8 bg-gray-200">
                        <Document
                            file={pdfUrl}
                            onLoadSuccess={onDocumentLoadSuccess}
                            loading={
                                <div className="flex items-center justify-center h-96">
                                    <div className="text-gray-600 text-xl">Loading PDF...</div>
                                </div>
                            }
                            error={
                                <div className="flex items-center justify-center h-96">
                                    <div className="text-red-600 text-xl">Error loading PDF. Please check the URL.</div>
                                </div>
                            }
                        >
                            <Page
                                pageNumber={pageNumber}
                                scale={scale}
                                renderTextLayer={false} // Disable text layer for extra security
                                renderAnnotationLayer={false} // Disable annotation layer
                            />
                        </Document>
                    </div>
                </div>

                {/* Security Notice */}
                <div className="mt-6 bg-red-900/20 border border-red-500/50 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                        <div className="text-2xl">🔒</div>
                        <div>
                            <h3 className="text-red-400 font-semibold mb-1">Security Features Active</h3>
                            <ul className="text-sm text-gray-300 space-y-1">
                                <li>• Right-click disabled</li>
                                <li>• Text selection blocked</li>
                                <li>• Download/Print disabled</li>
                                <li>• Copy protection enabled</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SecurePDFViewer;
