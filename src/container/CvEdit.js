// src/Container/CvEdit.js
import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate, useParams } from 'react-router-dom';
import Footer from './Footer';
import Sidebar from './Sidebar';

function CvEdit() {
  const navigate = useNavigate();
  const { cvId } = useParams();

  const [cvData, setCvData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    profileSummary: '',
    education: [],
    experience: [],
    skills: []
  });

  const [sections, setSections] = useState({
    education: false,
    experience: false,
    skills: false
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (cvId) {
      resumeView(cvId);
    }
  }, [cvId]);

  const resumeView = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/resume/list/user/view/${id}`);
      const data1 = await response.json();
      const data =data1.resumes[0];
      if (response.ok) {
        setCvData({
          fullName: data.full_name || "",
          email: data.email || "",
          phone: data.phone || "",
          address: data.address || "",
          profileSummary: data.profile_summary || "",
          education: Array.isArray(data.education) ? data.education : [],
          experience: Array.isArray(data.experience) ? data.experience : [],
          skills: Array.isArray(data.skills) ? data.skills : []
        });

        setSections({
          education: Array.isArray(data.education) && data.education.length > 0,
          experience: Array.isArray(data.experience) && data.experience.length > 0,
          skills: Array.isArray(data.skills) && data.skills.length > 0
        });

      } else {
        alert(`API Error: ${data.message}`);
      }
    } catch (error) {
      console.error("Error fetching resume:", error);
      alert("Something went wrong while fetching resume");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCvData({ ...cvData, [name]: value });
    setErrors({ ...errors, [name]: '' });
  };

  const handleArrayChange = (section, index, e) => {
    const newArray = [...cvData[section]];
    newArray[index][e.target.name] = e.target.value;
    setCvData({ ...cvData, [section]: newArray });
  };

  const handleAddItem = (section) => {
    if (section === 'education')
      setCvData({ ...cvData, education: [...cvData.education, { degree: '', institution: '', year: '' }] });
    if (section === 'experience')
      setCvData({ ...cvData, experience: [...cvData.experience, { role: '', company: '', duration: '', description: '' }] });
    if (section === 'skills')
      setCvData({ ...cvData, skills: [...cvData.skills, ''] });
    setSections({ ...sections, [section]: true });
  };

  const handleRemoveItem = (section, index) => {
    const newArray = [...cvData[section]];
    newArray.splice(index, 1);
    setCvData({ ...cvData, [section]: newArray });
    if (newArray.length === 0) {
      setSections({ ...sections, [section]: false });
    }
  };

  const handleSaveCV = async () => {
    const newErrors = {};
    if (!cvData.fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!cvData.email.trim()) newErrors.email = 'Email is required';
    if (!cvData.profileSummary.trim()) newErrors.profileSummary = 'Profile Summary is required';

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const payload = {
      full_name: cvData.fullName,
      email: cvData.email,
      phone: cvData.phone,
      address: cvData.address,
      profile_summary: cvData.profileSummary,
      education: cvData.education,
      experience: cvData.experience,
      skills: cvData.skills
    };

    try {
      const response = await fetch(`http://localhost:5000/api/resume/edit/${cvId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      if (response.ok) {
        alert("Resume updated successfully");
        navigate('/dashboard');
      } else {
        alert(`Error updating resume: ${data.message}`);
      }
    } catch (error) {
      console.error("Error updating resume:", error);
      alert("Something went wrong while updating resume");
    }
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <div className="d-flex flex-grow-1">
        <Sidebar />
        <main className="flex-grow-1 container-fluid py-5" style={{ background: '#f0f2f5' }}>
          <div className="row">
            <div className="col-lg-6 mb-4">
              <h3 className="mb-4 text-primary">Edit CV</h3>
              <form>
                <div className="mb-3">
                  <label className="form-label fw-bold">Full Name *</label>
                  <input type="text" className={`form-control ${errors.fullName ? 'is-invalid' : ''}`} name="fullName" value={cvData.fullName} onChange={handleChange} />
                  {errors.fullName && <div className="invalid-feedback">{errors.fullName}</div>}
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Email *</label>
                  <input type="email" className={`form-control ${errors.email ? 'is-invalid' : ''}`} name="email" value={cvData.email} onChange={handleChange} />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Phone</label>
                  <input type="text" className="form-control" name="phone" value={cvData.phone} onChange={handleChange} />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Address</label>
                  <input type="text" className="form-control" name="address" value={cvData.address} onChange={handleChange} />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Profile Summary *</label>
                  <textarea className={`form-control ${errors.profileSummary ? 'is-invalid' : ''}`} name="profileSummary" value={cvData.profileSummary} onChange={handleChange} rows={3}></textarea>
                  {errors.profileSummary && <div className="invalid-feedback">{errors.profileSummary}</div>}
                </div>

                <div className="mb-3">
                  {!sections.education && <button type="button" className="btn btn-outline-primary me-2 mb-2" onClick={() => handleAddItem('education')}>+ Add Education</button>}
                  {!sections.experience && <button type="button" className="btn btn-outline-primary me-2 mb-2" onClick={() => handleAddItem('experience')}>+ Add Experience</button>}
                  {!sections.skills && <button type="button" className="btn btn-outline-primary me-2 mb-2" onClick={() => handleAddItem('skills')}>+ Add Skills</button>}
                </div>

                {sections.education && cvData.education.map((edu, idx) => (
                  <div key={idx} className="border rounded p-3 mb-3">
                    <input type="text" className="form-control mb-2" placeholder="Degree" name="degree" value={edu.degree} onChange={(e) => handleArrayChange('education', idx, e)} />
                    <input type="text" className="form-control mb-2" placeholder="Institution" name="institution" value={edu.institution} onChange={(e) => handleArrayChange('education', idx, e)} />
                    <input type="text" className="form-control mb-2" placeholder="Year" name="year" value={edu.year} onChange={(e) => handleArrayChange('education', idx, e)} />
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => handleRemoveItem('education', idx)}>Remove</button>
                  </div>
                ))}

                {sections.experience && cvData.experience.map((exp, idx) => (
                  <div key={idx} className="border rounded p-3 mb-3">
                    <input type="text" className="form-control mb-2" placeholder="Role" name="role" value={exp.role} onChange={(e) => handleArrayChange('experience', idx, e)} />
                    <input type="text" className="form-control mb-2" placeholder="Company" name="company" value={exp.company} onChange={(e) => handleArrayChange('experience', idx, e)} />
                    <input type="text" className="form-control mb-2" placeholder="Duration" name="duration" value={exp.duration} onChange={(e) => handleArrayChange('experience', idx, e)} />
                    <textarea className="form-control mb-2" placeholder="Description" name="description" value={exp.description} onChange={(e) => handleArrayChange('experience', idx, e)} rows={2}></textarea>
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => handleRemoveItem('experience', idx)}>Remove</button>
                  </div>
                ))}

                {sections.skills && cvData.skills.map((skill, idx) => (
                  <div key={idx} className="border rounded p-3 mb-3 d-flex">
                    <input type="text" className="form-control" placeholder="Skill" value={skill} onChange={(e) => {
                      const newSkills = [...cvData.skills];
                      newSkills[idx] = e.target.value;
                      setCvData({ ...cvData, skills: newSkills });
                    }} />
                    <button type="button" className="btn btn-danger ms-2" onClick={() => handleRemoveItem('skills', idx)}>Remove</button>
                  </div>
                ))}

                <button type="button" className="btn btn-success btn-lg mt-3" onClick={handleSaveCV}>Save Changes</button>
              </form>
            </div>

            <div className="col-lg-6">
              <h3 className="mb-4 text-primary">CV Preview</h3>
              <div className="p-4 border rounded bg-white shadow-sm" style={{ minHeight: '80vh', fontFamily: 'Arial, sans-serif' }}>
                <h2>{cvData.fullName || "Full Name"}</h2>
                <p>{cvData.email} | {cvData.phone}</p>
                <p>{cvData.address}</p>
                <hr />
                <p><strong>Profile Summary:</strong> {cvData.profileSummary}</p>
                {cvData.education.length > 0 && (
                  <>
                    <hr />
                    <h5>Education</h5>
                    <ul>
                      {cvData.education.map((edu, idx) => (
                        <li key={idx}>{edu.degree} - {edu.institution} ({edu.year})</li>
                      ))}
                    </ul>
                  </>
                )}
                {cvData.experience.length > 0 && (
                  <>
                    <hr />
                    <h5>Experience</h5>
                    <ul>
                      {cvData.experience.map((exp, idx) => (
                        <li key={idx}><strong>{exp.role}</strong> at {exp.company} ({exp.duration})<p>{exp.description}</p></li>
                      ))}
                    </ul>
                  </>
                )}
                {cvData.skills.length > 0 && (
                  <>
                    <hr />
                    <h5>Skills</h5>
                    <p>{cvData.skills.join(', ')}</p>
                  </>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default CvEdit;
