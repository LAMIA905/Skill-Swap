import React, { useState } from 'react';
import axios from 'axios';

const FileUpload = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [message, setMessage] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const handleFileChange = (event) => {
    setSelectedFile(event.target.files[0]);
    setMessage('');
    setUploadProgress(0);
  };
  const handleUpload = async () => {
    if (!selectedFile) {
      setMessage('⚠️ Please select a file first.');
      return;
    }

    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      setMessage('Uploading...');
      
      const response = await axios.post(
        '/api/files/upload', 
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
          onUploadProgress: (progressEvent) => {
            const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
            setUploadProgress(percentCompleted);
          },
        }
      );

      setMessage(`✅ File uploaded successfully! Sharing URL: ${response.data.sharingLink}`);
      setUploadProgress(100);
      setSelectedFile(null);

    } catch (error) {
      const errorMessage = error.response 
        ? error.response.data.message || 'Server error during upload.' 
        : 'Network error.';
      setMessage(`❌ Upload failed: ${errorMessage}`);
      setUploadProgress(0);
    }
  };

  return (
    <div style={styles.container}>
      <h2>Upload File</h2>
      <input 
        type="file" 
        onChange={handleFileChange} 
        style={styles.fileInput}
      />
      
      {/* Show the selected file name */}
      {selectedFile && <p>Selected File: <b>{selectedFile.name}</b></p>}

      {/* Upload Button */}
      <button 
        onClick={handleUpload} 
        disabled={!selectedFile || uploadProgress > 0 && uploadProgress < 100}
        style={styles.button}
      >
        {uploadProgress > 0 && uploadProgress < 100 ? `Uploading (${uploadProgress}%)` : 'Upload to Cloud'}
      </button>

      {/* Progress Bar (Optional) */}
      {uploadProgress > 0 && (
        <div style={styles.progressBarContainer}>
          <div style={{ ...styles.progressBar, width: `${uploadProgress}%` }}></div>
        </div>
      )}

      {/* Message Display */}
      {message && <p style={styles.message}>{message}</p>}
    </div>
  );
};

const styles = {
    container: {
        padding: '20px',
        border: '1px solid #ccc',
        borderRadius: '8px',
        maxWidth: '400px',
        margin: '20px auto',
        boxShadow: '2px 2px 10px rgba(0,0,0,0.1)'
    },
    fileInput: {
        marginBottom: '15px',
        padding: '10px 0',
        display: 'block'
    },
    button: {
        padding: '10px 20px',
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
    },
    progressBarContainer: {
        marginTop: '15px',
        height: '10px',
        backgroundColor: '#e0e0e0',
        borderRadius: '5px',
        overflow: 'hidden',
    },
    progressBar: {
        height: '100%',
        backgroundColor: '#28a745',
        transition: 'width 0.3s ease',
    },
    message: {
        marginTop: '15px',
        fontWeight: 'bold',
        wordBreak: 'break-all'
    }
};

export default FileUpload;