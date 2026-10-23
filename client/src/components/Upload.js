import React, { useState } from 'react';
import axios from 'axios';
import './Upload.css'; // Assuming you have a CSS file for styling

const Upload = () => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');
  const [uploadPercentage, setUploadPercentage] = useState(0);

  const onChange = e => {
    setFile(e.target.files[0]);
    setMessage('');
    setUploadPercentage(0);
  };

  const onSubmit = async e => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('file', file);

    try {
      const config = {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        onUploadProgress: progressEvent => {
          setUploadPercentage(parseInt(Math.round((progressEvent.loaded * 100) / progressEvent.total)));
        }
      };

      const res = await axios.post('http://localhost:5000/api/upload', formData, config);

      setMessage('File uploaded successfully');
      setUploadPercentage(0);
    } catch (err) {
      if (err.response.status === 401) {
        setMessage('Unauthorized. Please log in.');
      } else {
        setMessage('File upload failed');
      }
      setUploadPercentage(0);
    }
  };

  return (
    <div className="upload-container">
      <form onSubmit={onSubmit}>
        <h2>Upload a File</h2>
        {message && <p className="message">{message}</p>}
        <input type="file" onChange={onChange} />
        <button type="submit">Upload</button>
        {uploadPercentage > 0 && (
          <div className="progress">
            <div className="progress-bar" style={{ width: `${uploadPercentage}%` }}></div>
          </div>
        )}
      </form>
      <div className="supported-files">
        <h3>Supported file types:</h3>
        <p>JPEG, JPG, PNG, GIF, PDF, DOC, DOCX</p>
      </div>
    </div>
  );
};

export default Upload;
