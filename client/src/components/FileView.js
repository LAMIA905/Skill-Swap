import React, { useState, useEffect } from 'react';
import axios from 'axios';

const FileView = () => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const BASE_URL = window.location.origin;

  const fetchFiles = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await axios.get('/api/files'); 
      
      setFiles(response.data);
      setLoading(false);

    } catch (err) {
      setError('Failed to fetch files. Please check the backend API status.');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);
  const copyToClipboard = (token) => {
    const sharingLink = `${BASE_URL}/share/${token}`;
    navigator.clipboard.writeText(sharingLink)
      .then(() => alert(`Link copied: ${sharingLink}`))
      .catch(() => alert('Failed to copy link.'));
  };

  if (loading) {
    return <p style={styles.message}>Loading your uploaded files...</p>;
  }

  if (error) {
    return <p style={{...styles.message, color: 'red'}}>{error}</p>;
  }

  if (files.length === 0) {
    return <p style={styles.message}>You haven't uploaded any files yet. Use the uploader above!</p>;
  }

  return (
    <div style={styles.container}>
      <h2>Your Uploaded Files</h2>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>File Name</th>
            <th style={styles.th}>Size (KB)</th>
            <th style={styles.th}>Sharing Link</th>
            <th style={styles.th}>Action</th>
          </tr>
        </thead>
        <tbody>
          {files.map((file) => (
            <tr key={file._id} style={styles.tr}>
              <td style={styles.td}>{file.name}</td>
              <td style={styles.td}>{(file.size / 1024).toFixed(2)}</td>
              <td style={styles.tdLink}>
                {/* The sharing link is constructed using the sharingToken */}
                <a 
                  href={`${BASE_URL}/share/${file.sharingToken}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={styles.link}
                >
                  {/* Display only the token or a short preview */}
                  .../{file.sharingToken.substring(0, 10)}
                </a>
              </td>
              <td style={styles.td}>
                <button 
                  onClick={() => copyToClipboard(file.sharingToken)}
                  style={styles.button}
                >
                  Copy Link
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
    container: {
        padding: '20px',
        maxWidth: '800px',
        margin: '20px auto',
    },
    message: {
        textAlign: 'center',
        padding: '10px',
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
    },
    th: {
        borderBottom: '2px solid #333',
        padding: '10px',
        textAlign: 'left',
        backgroundColor: '#f4f4f4',
    },
    tr: {
        borderBottom: '1px solid #eee',
    },
    td: {
        padding: '10px',
        textAlign: 'left',
    },
    tdLink: {
        padding: '10px',
        textAlign: 'left',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        maxWidth: '200px',
    },
    link: {
        color: '#007bff',
        textDecoration: 'none',
        wordBreak: 'break-all'
    },
    button: {
        padding: '5px 10px',
        backgroundColor: '#28a745',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
    }
};

export default FileView;