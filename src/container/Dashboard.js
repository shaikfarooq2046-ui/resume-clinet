// src/Container/Dashboard.js
import React, { useEffect, useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate, useLocation } from 'react-router-dom';
import Footer from './Footer';
import Sidebar from './Sidebar';
import { Toast, ToastContainer } from 'react-bootstrap';
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function Dashboard() {
  const [cvs, setCvs] = useState([]);
  const [previewCV, setPreviewCV] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [showLayoutModal, setShowLayoutModal] = useState(false);
  const [selectedCV, setSelectedCV] = useState(null);
  const [selectedLayout, setSelectedLayout] = useState(null);


  const navigate = useNavigate();
  const location = useLocation();


const user = JSON.parse(localStorage.getItem('user'));
const user_id = user?.id;

useEffect(() => {
  const fetchResumes = async () => {
    if (!user_id) return;
    try {
      const response = await fetch(`http://localhost:5000/api/resume/list/${user_id}`);
      const data = await response.json();

      if (response.ok) {
        setCvs(data.resumes);
      } else {
        console.error("Error fetching resumes:", data.message);
      }

      if (location.state?.newCVAdded) {
        setToastMessage('New CV Added Successfully!');
        setShowToast(true);
        navigate(location.pathname, { replace: true, state: {} });
      }
    } catch (err) {
      console.error("Fetch resumes error:", err);
    }
  };
  fetchResumes();
}, [user_id]);


  const handleCreateCV = () => navigate('/cvcreate');
  const handlePreview = (cv) => {
    setPreviewCV(cv);
    setShowModal(true);
  };
  const handleCloseModal = () => {
    setPreviewCV(null);
    setShowModal(false);
  };
  const handleEdit = (cv) => navigate(`/cvedit/${cv.id}`);

  const handleDownload = (cv) => {
    setSelectedCV(cv);
    setShowLayoutModal(true);
  };


const downloadPDF = async (cv, layout) => {
  const container = document.createElement('div');
  container.style.width = '800px';
  container.style.padding = '20px';
  container.style.background = '#fff';
  container.style.fontFamily = 'Arial, sans-serif';
  container.style.color = '#333';
  container.style.position = 'fixed';
  container.style.top = '-9999px';

  if (layout === 1) {
    container.innerHTML = `
      <div style="width:800px; padding:30px; font-family: 'Arial', sans-serif; background:#fff; color:#333;">
        <header style="text-align:center; margin-bottom:20px;">
          <h1 style="margin:0; font-size:32px; color:#0d6efd;">${cv.fullName}</h1>
          <p style="margin:0; font-size:14px; color:#555;">${cv.email} | ${cv.phone} | ${cv.address}</p>
        </header>
        <section style="margin-bottom:20px;">
          <h2 style="color:#0d6efd; border-bottom:2px solid #0d6efd;">Profile</h2>
          <p>${cv.profileSummary}</p>
        </section>
        <section style="margin-bottom:20px;">
          <h2 style="color:#0d6efd; border-bottom:2px solid #0d6efd;">Education</h2>
          ${cv.education.map(e=>`<p><strong>${e.degree}</strong>, ${e.institution} (${e.year})</p>`).join('')}
        </section>
        <section style="margin-bottom:20px;">
          <h2 style="color:#0d6efd; border-bottom:2px solid #0d6efd;">Experience</h2>
          ${cv.experience.map(ex=>`<p><strong>${ex.role}</strong> at ${ex.company} (${ex.duration})<br/>${ex.description}</p>`).join('')}
        </section>
        ${cv.skills.length>0?`<section><h2 style="color:#0d6efd; border-bottom:2px solid #0d6efd;">Skills</h2><p>${cv.skills.join(', ')}</p></section>`:``}
      </div>
    `;
  } else if (layout === 2) {
    container.innerHTML = `
      <div style="width:800px; padding:30px; font-family: 'Arial', sans-serif; background:#fff; display:flex; gap:20px;">
        <div style="flex:2;">
          <header style="margin-bottom:20px;">
            <h1 style="margin:0; font-size:32px; color:#198754;">${cv.fullName}</h1>
            <p style="margin:0; font-size:14px; color:#555;">${cv.email} | ${cv.phone}</p>
          </header>
          <section style="margin-bottom:20px;">
            <h2 style="border-bottom:2px solid #198754;">Profile</h2>
            <p>${cv.profileSummary}</p>
          </section>
          <section style="margin-bottom:20px;">
            <h2 style="border-bottom:2px solid #198754;">Experience</h2>
            ${cv.experience.map(ex=>`<p><strong>${ex.role}</strong> at ${ex.company} (${ex.duration})<br/>${ex.description}</p>`).join('')}
          </section>
        </div>
        <div style="flex:1; background:#f8f9fa; padding:15px; border-radius:8px;">
          <h2 style="border-bottom:2px solid #198754;">Education</h2>
          ${cv.education.map(e=>`<p><strong>${e.degree}</strong><br/>${e.institution} (${e.year})</p>`).join('')}
          ${cv.skills.length>0?`<h2 style="border-bottom:2px solid #198754;">Skills</h2><p>${cv.skills.join(', ')}</p>`:``}
        </div>
      </div>
    `;
  } else if (layout === 3) {
    container.innerHTML = `
      <div style="width:800px; padding:30px; font-family: 'Arial', sans-serif; background:#f5f5f5;">
        <header style="text-align:center; background:#0d6efd; color:white; padding:20px; border-radius:8px;">
          <h1 style="margin:0; font-size:32px;">${cv.fullName}</h1>
          <p style="margin:0; font-size:14px;">${cv.email} | ${cv.phone}</p>
        </header>
        <section style="margin-top:20px; padding:10px;">
          <h2 style="color:#0d6efd;">Profile</h2>
          <p>${cv.profileSummary}</p>
          <h2 style="color:#0d6efd;">Education</h2>
          ${cv.education.map(e=>`<p><strong>${e.degree}</strong> - ${e.institution} (${e.year})</p>`).join('')}
          <h2 style="color:#0d6efd;">Experience</h2>
          ${cv.experience.map(ex=>`<p><strong>${ex.role}</strong> at ${ex.company} (${ex.duration})<br/>${ex.description}</p>`).join('')}
          ${cv.skills.length>0?`<h2 style="color:#0d6efd;">Skills</h2><p>${cv.skills.join(', ')}</p>`:``}
        </section>
      </div>
    `;
  }

  // Append to body to render
  document.body.appendChild(container);

  // Generate PDF
  const canvas = await html2canvas(container, { scale: 2 });
  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF('p', 'pt', 'a4');
  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
  pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
  pdf.save(`${cv.fullName || 'CV'}.pdf`);

  // Remove temporary container
  document.body.removeChild(container);
};

  return (
    <div className="d-flex flex-column min-vh-100">
      <div className="d-flex flex-grow-1">
        <Sidebar />

        <main className="flex-grow-1 container py-5">
          <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap">
            <h1 className="h3">My CVs</h1>
            <button className="btn btn-primary btn-lg" onClick={handleCreateCV}>
              + Create New CV
            </button>
          </div>

          {cvs.length === 0 ? (
            <p>No CVs found. Click "Create New CV" to add one.</p>
          ) : (
            <div className="row g-4">
              {cvs.map((cv) => (
                <div key={cv.id} className="col-md-6 col-lg-4">
                  <div className="card shadow-sm h-100 d-flex flex-column">
                    <div className="card-body d-flex flex-column">
                      <h5 className="card-title text-primary fw-bold">{cv.fullName}</h5>
                      <p className="card-subtitle mb-2 text-muted">
                        Created: {new Date(cv.id).toLocaleDateString()}
                      </p>
                      {cv.profileSummary && (
                        <p className="card-text mt-2" style={{ flexGrow: 1 }}>
                          {cv.profileSummary.length > 100
                            ? cv.profileSummary.slice(0, 100) + '...'
                            : cv.profileSummary}
                        </p>
                      )}
                      {cv.skills && cv.skills.length > 0 && (
                        <p className="mb-2"><strong>Skills:</strong> {cv.skills.join(', ')}</p>
                      )}
                      <div className="mt-auto d-flex justify-content-between flex-wrap gap-2">
                        <button
                          className="btn btn-sm text-white"
                          style={{ background: "linear-gradient(to right, #4facfe, #00f2fe)", borderRadius: "8px" }}
                          onClick={() => handlePreview(cv)}
                        >
                          Preview
                        </button>
                        <button
                          className="btn btn-sm text-white"
                          style={{ background: "linear-gradient(to right, #ff9966, #ff5e62)", borderRadius: "8px" }}
                          onClick={() => handleEdit(cv)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-sm text-white"
                          style={{ background: "linear-gradient(to right, #38ef7d, #11998e)", borderRadius: "8px" }}
                          onClick={() => handleDownload(cv)}
                        >
                          Download
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* CV Preview Modal */}
						{showModal && previewCV && (
							<div
								className="modal show fade d-block"
								tabIndex="-1"
								style={{ backgroundColor: 'rgba(0,0,0,0.3)' }}
							>
								<div className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
									<div className="modal-content rounded shadow-sm">
										{/* Header */}
										<div className="modal-header" style={{ backgroundColor: '#e3f2fd' }}>
											<h3 className="modal-title fw-bold" style={{ color: '#0d6efd' }}>{previewCV.fullName}</h3>
											<button type="button" className="btn-close" onClick={handleCloseModal}></button>
										</div>

										<div className="modal-body p-4" style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#fefefe' }}>
											<div className="row">
												{/* Left Column */}
												<div className="col-md-4 pe-4">
													<div className="mb-4 p-3 rounded" style={{ backgroundColor: '#f8f9fa' }}>
														<h5 className="fw-bold mb-2" style={{ color: '#0d6efd', borderBottom: '2px solid #cfe2ff', paddingBottom: '4px' }}>Contact</h5>
														<p className="mb-1"><i className="bi bi-envelope-fill me-2"></i>{previewCV.email}</p>
														<p className="mb-1"><i className="bi bi-telephone-fill me-2"></i>{previewCV.phone}</p>
														<p className="mb-0"><i className="bi bi-geo-alt-fill me-2"></i>{previewCV.address}</p>
													</div>

													{previewCV.skills?.length > 0 && (
														<div className="mb-4 p-3 rounded" style={{ backgroundColor: '#f1f3f5' }}>
															<h5 className="fw-bold mb-2" style={{ color: '#0d6efd', borderBottom: '2px solid #cfe2ff', paddingBottom: '4px' }}>Skills</h5>
															<div className="d-flex flex-wrap gap-2 mt-2">
																{previewCV.skills.map((skill, idx) => (
																	<span key={idx} className="badge bg-light text-dark border">{skill}</span>
																))}
															</div>
														</div>
													)}

													{previewCV.education?.length > 0 && (
														<div className="mb-4 p-3 rounded" style={{ backgroundColor: '#f8f9fa' }}>
															<h5 className="fw-bold mb-2" style={{ color: '#0d6efd', borderBottom: '2px solid #cfe2ff', paddingBottom: '4px' }}>Education</h5>
															<ul className="list-unstyled mt-2 mb-0">
																{previewCV.education.map((edu, idx) => (
																	<li key={idx} className="mb-2">
																		<strong>{edu.degree}</strong>, {edu.institution} ({edu.year})
																	</li>
																))}
															</ul>
														</div>
													)}
												</div>

												{/* Right Column */}
												<div className="col-md-8 ps-4">
													<div className="mb-4 p-3 rounded" style={{ backgroundColor: '#f1f3f5' }}>
														<h5 className="fw-bold mb-2" style={{ color: '#0d6efd', borderBottom: '2px solid #cfe2ff', paddingBottom: '4px' }}>Profile Summary</h5>
														<p>{previewCV.profileSummary}</p>
													</div>

													{previewCV.experience?.length > 0 && (
														<div className="mb-4 p-3 rounded" style={{ backgroundColor: '#f8f9fa' }}>
															<h5 className="fw-bold mb-2" style={{ color: '#0d6efd', borderBottom: '2px solid #cfe2ff', paddingBottom: '4px' }}>Experience</h5>
															<ul className="list-unstyled mt-2 mb-0">
																{previewCV.experience.map((exp, idx) => (
																	<li key={idx} className="mb-3">
																		<strong>{exp.role}</strong> at {exp.company} ({exp.duration})
																		<p className="text-muted mb-0">{exp.description}</p>
																	</li>
																))}
															</ul>
														</div>
													)}
												</div>
											</div>
										</div>

										<div className="modal-footer">
											<button className="btn btn-secondary" onClick={handleCloseModal}>Close</button>
										</div>
									</div>
								</div>
							</div>
						)}

          {/* Layout Selection Modal */}
          {showLayoutModal && selectedCV && (
            <div
              className="modal show fade d-block"
              tabIndex="-1"
              style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
            >
              <div className="modal-dialog modal-lg modal-dialog-centered">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">Select Resume Layout</h5>
                    <button type="button" className="btn-close" onClick={() => setShowLayoutModal(false)}></button>
                  </div>
                  <div className="modal-body">
                    <div className="d-flex justify-content-around">
                      {[1, 2, 3].map((layout) => (
                        <div
                          key={layout}
                          onClick={() => setSelectedLayout(layout)}
                          style={{
                            border: selectedLayout === layout ? '3px solid #0d6efd' : '1px solid #ccc',
                            padding: '10px',
                            cursor: 'pointer',
                            width: '30%',
                            textAlign: 'center',
                          }}
                        >
                          Layout {layout}
                          <div style={{ height: '100px', background: '#f0f0f0', marginTop: '10px' }}>[Preview]</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button
                      className="btn btn-success"
                      disabled={!selectedLayout}
                      onClick={async () => {
                        await downloadPDF(selectedCV, selectedLayout);
                        setShowLayoutModal(false);
                        setSelectedLayout(null);
                      }}
                    >
                      Download PDF
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Centered Toast */}
          <ToastContainer
            style={{
              position: 'fixed',
              top: '20px',
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 9999,
            }}
          >
            <Toast
              onClose={() => setShowToast(false)}
              show={showToast}
              delay={3000}
              autohide
              bg="success"
              style={{ minWidth: '250px' }}
            >
              <Toast.Header>
                <strong className="me-auto">Notification</strong>
              </Toast.Header>
              <Toast.Body className="text-white">{toastMessage}</Toast.Body>
            </Toast>
          </ToastContainer>
        </main>
      </div>

      <Footer />
    </div>
  );
}
