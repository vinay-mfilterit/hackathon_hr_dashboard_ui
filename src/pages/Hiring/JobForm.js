import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';

const JobForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  
  const [formData, setFormData] = useState({
    title: '',
    department: '',
    location: '',
    type: 'full-time',
    salaryMin: '',
    salaryMax: '',
    currency: 'USD',
    description: '',
    requirements: '',
    benefits: '',
    experience: '',
    education: '',
    skills: [],
    posted_by: '',
    hiring_manager_id: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loaded, setLoaded] = useState(!isEdit);
  const [newSkill, setNewSkill] = useState('');

  const departments = [
    'Engineering',
    'Marketing',
    'Design',
    'Analytics',
    'HR',
    'Sales',
    'Finance',
    'Operations'
  ];

  const jobTypes = [
    { value: 'full-time', label: 'Full-time' },
    { value: 'part-time', label: 'Part-time' },
    { value: 'contract', label: 'Contract' },
    { value: 'internship', label: 'Internship' },
    { value: 'remote', label: 'Remote' }
  ];

  const currencyOptions = [
    { value: 'USD', label: 'USD - US Dollar' },
    { value: 'INR', label: 'INR - Indian Rupee' },
    { value: 'EUR', label: 'EUR - Euro' },
    { value: 'GBP', label: 'GBP - British Pound' },
  ];

  const experienceLevels = [
    'Entry Level (0-2 years)',
    'Mid Level (3-5 years)',
    'Senior Level (6-10 years)',
    'Lead/Principal (10+ years)'
  ];

  const educationLevels = [
    'High School',
    'Associate Degree',
    'Bachelor\'s Degree',
    'Master\'s Degree',
    'PhD',
    'No formal education required'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleAddSkill = () => {
    if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
      setFormData({
        ...formData,
        skills: [...formData.skills, newSkill.trim()]
      });
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter(skill => skill !== skillToRemove)
    });
  };

  // Load existing job when editing
  React.useEffect(() => {
    if (!isEdit) return;
    (async () => {
      try {
        const job = await api.get(`/hiring/job-posts/${id}`);
        setFormData({
          title: job.title || '',
          department: job.department || '',
          location: job.location || '',
          type: job.employment_type || 'full-time',
          salaryMin: job.salary_min ?? '',
          salaryMax: job.salary_max ?? '',
          currency: job.currency || 'USD',
          description: job.description || '',
          requirements: (job.requirements || []).join('\n'),
          benefits: (job.benefits || []).join('\n'),
          experience: job.experience_level || '',
          education: job.education_required || '',
          skills: job.skills_required || [],
          posted_by: String(job.posted_by ?? ''),
          hiring_manager_id: String(job.hiring_manager_id ?? ''),
        });
        setLoaded(true);
      } catch (err) {
        alert(err?.message || 'Failed to load job');
      }
    })();
  }, [id, isEdit]);

  const toList = (text) => {
    if (!text) return [];
    return text
      .split('\n')
      .map(s => s.trim())
      .filter(Boolean);
  };

  const mapExperience = (val) => {
    const v = (val || '').toLowerCase();
    if (v.includes('entry')) return 'entry';
    if (v.includes('junior')) return 'junior';
    if (v.includes('lead') || v.includes('principal')) return 'lead';
    if (v.includes('senior')) return 'senior';
    return 'mid';
  };

  const numOrNull = (v) => {
    if (v === '' || v === null || v === undefined) return null;
    const n = Number(v);
    return Number.isFinite(n) ? n : null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const postedByNum = Number(formData.posted_by);
      const hiringManagerNum = Number(formData.hiring_manager_id);
      if (!Number.isFinite(postedByNum) || !Number.isFinite(hiringManagerNum)) {
        throw new Error('Posted By and Hiring Manager ID must be numbers');
      }

      const payload = {
        title: formData.title,
        description: formData.description,
        requirements: toList(formData.requirements),
        responsibilities: [],
        department: formData.department,
        location: formData.location,
        employment_type: formData.type,
        experience_level: mapExperience(formData.experience),
        salary_min: numOrNull(formData.salaryMin),
        salary_max: numOrNull(formData.salaryMax),
        currency: formData.currency || 'USD',
        benefits: toList(formData.benefits),
        skills_required: formData.skills,
        skills_preferred: [],
        education_required: formData.education || null,
        remote_allowed: formData.type === 'remote',
        posted_by: postedByNum,
        hiring_manager_id: hiringManagerNum,
        application_deadline: null,
        status: 'pending',
      };

      if (isEdit) {
        await api.put(`/hiring/job-posts/${id}`, payload);
      } else {
        await api.post('/hiring/job-posts', payload);
      }
      navigate('/jobs');
    } catch (err) {
      alert(`Failed to create job: ${err?.message || 'Unknown error'}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          {isEdit ? 'Edit Job Posting' : 'Create New Job Posting'}
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          {isEdit ? 'Update job details and requirements' : 'Create a new job posting for your organization'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Job Details</h3>
          <div className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                Job Title
              </label>
              <input
                type="text"
                id="title"
                name="title"
                required
                className="input-field"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="e.g., Senior Frontend Developer"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="department" className="block text-sm font-medium text-gray-700">
                  Department
                </label>
                <select
                  id="department"
                  name="department"
                  required
                  className="input-field"
                  value={formData.department}
                  onChange={handleInputChange}
                >
                  <option value="">Select Department</option>
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700">
                  Location
                </label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  required
                  className="input-field"
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="e.g., San Francisco, CA"
                />
              </div>

              <div>
                <label htmlFor="type" className="block text-sm font-medium text-gray-700">
                  Job Type
                </label>
                <select
                  id="type"
                  name="type"
                  className="input-field"
                  value={formData.type}
                  onChange={handleInputChange}
                >
                  {jobTypes.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="posted_by" className="block text-sm font-medium text-gray-700">
                  Posted By (Employee ID)
                </label>
                <input
                  type="text"
                  id="posted_by"
                  name="posted_by"
                  required
                  className="input-field"
                  value={formData.posted_by}
                  onChange={handleInputChange}
                  placeholder="e.g., E1234"
                />
              </div>
              <div>
                <label htmlFor="hiring_manager_id" className="block text-sm font-medium text-gray-700">
                  Hiring Manager ID
                </label>
                <input
                  type="text"
                  id="hiring_manager_id"
                  name="hiring_manager_id"
                  required
                  className="input-field"
                  value={formData.hiring_manager_id}
                  onChange={handleInputChange}
                  placeholder="e.g., E5678"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="salaryMin" className="block text-sm font-medium text-gray-700">
                  Minimum Salary
                </label>
                <input
                  type="number"
                  id="salaryMin"
                  name="salaryMin"
                  className="input-field"
                  value={formData.salaryMin}
                  onChange={handleInputChange}
                  placeholder="e.g., 80000"
                />
              </div>

              <div>
                <label htmlFor="salaryMax" className="block text-sm font-medium text-gray-700">
                  Maximum Salary
                </label>
                <input
                  type="number"
                  id="salaryMax"
                  name="salaryMax"
                  className="input-field"
                  value={formData.salaryMax}
                  onChange={handleInputChange}
                  placeholder="e.g., 120000"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="currency" className="block text-sm font-medium text-gray-700">
                  Currency
                </label>
                <select
                  id="currency"
                  name="currency"
                  className="input-field"
                  value={formData.currency}
                  onChange={handleInputChange}
                >
                  {currencyOptions.map(c => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Job Description */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Job Description</h3>
          <div className="space-y-4">
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                Job Description
              </label>
              <textarea
                id="description"
                name="description"
                rows={6}
                required
                className="input-field"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Describe the role, responsibilities, and what the candidate will be doing..."
              />
            </div>

            <div>
              <label htmlFor="requirements" className="block text-sm font-medium text-gray-700">
                Requirements
              </label>
              <textarea
                id="requirements"
                name="requirements"
                rows={4}
                className="input-field"
                value={formData.requirements}
                onChange={handleInputChange}
                placeholder="List the required qualifications, experience, and skills..."
              />
            </div>

            <div>
              <label htmlFor="benefits" className="block text-sm font-medium text-gray-700">
                Benefits & Perks
              </label>
              <textarea
                id="benefits"
                name="benefits"
                rows={3}
                className="input-field"
                value={formData.benefits}
                onChange={handleInputChange}
                placeholder="List the benefits, perks, and what makes this role attractive..."
              />
            </div>
          </div>
        </div>

        {/* Requirements */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Requirements</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="experience" className="block text-sm font-medium text-gray-700">
                  Experience Level
                </label>
                <select
                  id="experience"
                  name="experience"
                  className="input-field"
                  value={formData.experience}
                  onChange={handleInputChange}
                >
                  <option value="">Select Experience Level</option>
                  {experienceLevels.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="education" className="block text-sm font-medium text-gray-700">
                  Education Level
                </label>
                <select
                  id="education"
                  name="education"
                  className="input-field"
                  value={formData.education}
                  onChange={handleInputChange}
                >
                  <option value="">Select Education Level</option>
                  {educationLevels.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Required Skills
              </label>
              <div className="flex space-x-2 mb-3">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
                  className="flex-1 input-field"
                  placeholder="Add a skill (e.g., React, Python, Project Management)"
                />
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="btn-secondary"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary-100 text-primary-800"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill)}
                      className="ml-2 text-primary-600 hover:text-primary-800"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Status selection removed; new jobs are always created as pending */}

        {/* Actions */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate('/jobs')}
            className="btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary"
          >
            {isSubmitting ? 'Saving...' : (isEdit ? 'Update Job' : 'Create Job')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default JobForm;
