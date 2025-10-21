import React, { useState, useEffect } from 'react';
import './CertificateForm.css';

const CertificateForm = ({ fetchCertificates, editingCertificate, setEditingCertificate }) => {
  const [certificateName, setCertificateName] = useState('');
  const [issuedBy, setIssuedBy] = useState('');
  const [issueDate, setIssueDate] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [studentName, setStudentName] = useState('');
  const [grade, setGrade] = useState('');
  const [year, setYear] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (editingCertificate) {
      setCertificateName(editingCertificate.certificateName);
      setIssuedBy(editingCertificate.issuedBy);
      setIssueDate(editingCertificate.issueDate);
      setExpiryDate(editingCertificate.expiryDate);
      setStudentName(editingCertificate.studentName);
      setGrade(editingCertificate.grade);
      setYear(editingCertificate.year);
      setDescription(editingCertificate.description);
    } else {
      setCertificateName('');
      setIssuedBy('');
      setIssueDate('');
      setExpiryDate('');
      setStudentName('');
      setGrade('');
      setYear('');
      setDescription('');
    }
  }, [editingCertificate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const certificate = { certificateName, issuedBy, issueDate, expiryDate, studentName, grade, year, description };

    try {
      if (editingCertificate) {
        await fetch(`http://localhost:8080/certificateservice/${editingCertificate.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(certificate),
        });
      } else {
        await fetch('http://localhost:8080/certificateservice', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(certificate),
        });
      }

      fetchCertificates();
      setEditingCertificate(null);
    } catch (error) {
      console.error('Error saving certificate:', error);
    }
  };

  return (
    <div className="form-container">
      <h2>{editingCertificate ? 'Edit Certificate' : 'Add Certificate'}</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Certificate Name" value={certificateName} onChange={(e) => setCertificateName(e.target.value)} required />
        <input type="text" placeholder="Issued By" value={issuedBy} onChange={(e) => setIssuedBy(e.target.value)} required />
        <input type="date" placeholder="Issue Date" value={issueDate} onChange={(e) => setIssueDate(e.target.value)} required />
        <input type="date" placeholder="Expiry Date" value={expiryDate} onChange={(e) => setExpiryDate(e.target.value)} />
        <input type="text" placeholder="Student Name" value={studentName} onChange={(e) => setStudentName(e.target.value)} required />
        <input type="text" placeholder="Grade" value={grade} onChange={(e) => setGrade(e.target.value)} />
        <input type="text" placeholder="Year" value={year} onChange={(e) => setYear(e.target.value)} required />
        <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)}></textarea>

        <button type="submit">{editingCertificate ? 'Update' : 'Add'}</button>
      </form>
    </div>
  );
};

export default CertificateForm;
