import React from 'react';
import './CertificateList.css';

const CertificateList = ({ certificates, fetchCertificates, setEditingCertificate }) => {
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8080/certificateservice/${id}`, { method: 'DELETE' });
      fetchCertificates();
    } catch (error) {
      console.error('Error deleting certificate:', error);
    }
  };

  return (
    <div className="certificate-list-container">
      <h2>Certificate Records</h2>
      {certificates.length === 0 ? (
        <p>No certificates available.</p>
      ) : (
        <div className="certificate-grid">
          {certificates.map((cert) => (
            <div key={cert.id} className="certificate-card">
              <h3>{cert.certificateName}</h3>
              <p><strong>Issued By:</strong> {cert.issuedBy}</p>
              <p><strong>Student:</strong> {cert.studentName}</p>
              <p><strong>Grade:</strong> {cert.grade}</p>
              <p><strong>Year:</strong> {cert.year}</p>
              <p><strong>Description:</strong> {cert.description}</p>

              <div className="card-buttons">
                <button onClick={() => setEditingCertificate(cert)}>Edit</button>
                <button onClick={() => handleDelete(cert.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CertificateList;
