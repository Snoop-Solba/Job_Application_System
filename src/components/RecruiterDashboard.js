import React, { useState, useEffect } from 'react';
import axios from 'axios';

const RecruiterDashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [showJobForm, setShowJobForm] = useState(false);
  const [newJob, setNewJob] = useState({
    title: '',
    job_description: '',
    requirements: []
  });
  const [newRequirement, setNewRequirement] = useState({
    skill: '',
    education: '',
    experience: ''
  });
  const [recruiterInfo, setRecruiterInfo] = useState({
    hr_id: 1,
    name: 'John',
    surname: 'Doe',
    company: 'Tech Corp'
  });

  // Fetch existing jobs
  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/jobs');
      setJobs(response.data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    }
  };

  const handleJobInputChange = (e) => {
    const { name, value } = e.target;
    setNewJob({
      ...newJob,
      [name]: value
    });
  };

  const handleRequirementInputChange = (e) => {
    const { name, value } = e.target;
    setNewRequirement({
      ...newRequirement,
      [name]: value
    });
  };

  const addRequirement = () => {
    if (newRequirement.skill || newRequirement.education || newRequirement.experience) {
      setNewJob({
        ...newJob,
        requirements: [...newJob.requirements, { ...newRequirement }]
      });
      setNewRequirement({
        skill: '',
        education: '',
        experience: ''
      });
    }
  };

  const removeRequirement = (index) => {
    const updatedRequirements = [...newJob.requirements];
    updatedRequirements.splice(index, 1);
    setNewJob({
      ...newJob,
      requirements: updatedRequirements
    });
  };

  const submitJob = async (e) => {
    e.preventDefault();
    try {
      const jobData = {
        ...newJob,
        hr_id: recruiterInfo.hr_id
      };
      
      await axios.post('http://localhost:5000/api/jobs', jobData);
      setNewJob({
        title: '',
        job_description: '',
        requirements: []
      });
      setShowJobForm(false);
      fetchJobs();
      alert('Job posted successfully!');
    } catch (error) {
      console.error('Error posting job:', error);
      alert('Failed to post job. Please try again.');
    }
  };

  const deleteJob = async (jobId) => {
    if (window.confirm('Are you sure you want to delete this job?')) {
      try {
        await axios.delete(`http://localhost:5000/api/jobs/${jobId}`);
        fetchJobs();
        alert('Job deleted successfully!');
      } catch (error) {
        console.error('Error deleting job:', error);
        alert('Failed to delete job. Please try again.');
      }
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-info">
          <h1>Recruiter Dashboard</h1>
          <p>Welcome, {recruiterInfo.name} {recruiterInfo.surname} from {recruiterInfo.company}</p>
        </div>
        <button 
          className="btn-primary"
          onClick={() => setShowJobForm(!showJobForm)}
        >
          {showJobForm ? 'Cancel' : 'Post New Job'}
        </button>
      </header>

      {showJobForm && (
        <div className="job-form-container">
          <h2>Create New Job Posting</h2>
          <form onSubmit={submitJob} className="job-form">
            <div className="form-group">
              <label htmlFor="title">Job Title *</label>
              <input
                type="text"
                id="title"
                name="title"
                value={newJob.title}
                onChange={handleJobInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="job_description">Job Description *</label>
              <textarea
                id="job_description"
                name="job_description"
                value={newJob.job_description}
                onChange={handleJobInputChange}
                required
                rows="5"
              />
            </div>

            <div className="requirements-section">
              <h3>Job Requirements (Add at least one)</h3>
              
              <div className="requirement-inputs">
                <div className="form-group">
                  <label htmlFor="skill">Skill</label>
                  <input
                    type="text"
                    id="skill"
                    name="skill"
                    value={newRequirement.skill}
                    onChange={handleRequirementInputChange}
                    placeholder="e.g., JavaScript, Python"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="education">Education</label>
                  <input
                    type="text"
                    id="education"
                    name="education"
                    value={newRequirement.education}
                    onChange={handleRequirementInputChange}
                    placeholder="e.g., Bachelor's in Computer Science"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="experience">Experience</label>
                  <input
                    type="text"
                    id="experience"
                    name="experience"
                    value={newRequirement.experience}
                    onChange={handleRequirementInputChange}
                    placeholder="e.g., 3+ years"
                  />
                </div>

                <button 
                  type="button" 
                  className="btn-secondary"
                  onClick={addRequirement}
                >
                  Add Requirement
                </button>
              </div>

              {newJob.requirements.length > 0 && (
                <div className="requirements-list">
                  <h4>Added Requirements:</h4>
                  <ul>
                    {newJob.requirements.map((req, index) => (
                      <li key={index}>
                        <span>
                          {req.skill && `Skill: ${req.skill} | `}
                          {req.education && `Education: ${req.education} | `}
                          {req.experience && `Experience: ${req.experience}`}
                        </span>
                        <button 
                          type="button"
                          className="btn-remove"
                          onClick={() => removeRequirement(index)}
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <button 
              type="submit" 
              className="btn-primary"
              disabled={newJob.requirements.length === 0}
            >
              Post Job
            </button>
          </form>
        </div>
      )}

      <div className="jobs-list">
        <h2>Your Job Postings ({jobs.length})</h2>
        {jobs.length === 0 ? (
          <div className="empty-state">
            <p>No jobs posted yet. Create your first job posting to get started!</p>
          </div>
        ) : (
          <div className="jobs-grid">
            {jobs.map(job => (
              <div key={job.job_id} className="job-card">
                <div className="job-card-header">
                  <h3>{job.title}</h3>
                  <button 
                    className="btn-remove"
                    onClick={() => deleteJob(job.job_id)}
                  >
                    Delete
                  </button>
                </div>
                <p className="job-description">{job.job_description.substring(0, 150)}...</p>
                
                {job.requirements && job.requirements.length > 0 && (
                  <div className="job-requirements">
                    <h4>Requirements:</h4>
                    <ul>
                      {job.requirements.map((req, index) => (
                        <li key={index}>
                          {req.skill && <span>Skill: {req.skill}</span>}
                          {req.education && <span>Education: {req.education}</span>}
                          {req.experience && <span>Experience: {req.experience}</span>}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                
                <div className="job-meta">
                  <span>Posted on: {new Date(job.created_at).toLocaleDateString()}</span>
                  <span>ID: {job.job_id}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RecruiterDashboard;