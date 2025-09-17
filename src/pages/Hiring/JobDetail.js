import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../../services/api';

const Row = ({ label, value }) => (
  <div className="grid grid-cols-12 gap-4 py-3 border-b border-gray-100 dark:border-gray-700">
    <div className="col-span-4 text-sm text-gray-500 dark:text-gray-400">{label}</div>
    <div className="col-span-8 text-sm text-gray-900 dark:text-white break-words">{value ?? '-'}</div>
  </div>
);

const StatusBadge = ({ status }) => {
  const color = {
    pending: 'bg-amber-100 text-amber-800',
    approved: 'bg-indigo-100 text-indigo-800',
    open: 'bg-green-100 text-green-800',
    closed: 'bg-gray-100 text-gray-800',
    draft: 'bg-yellow-100 text-yellow-800',
    on_hold: 'bg-orange-100 text-orange-800',
    filled: 'bg-blue-100 text-blue-800',
  }[String(status || '').toLowerCase()] || 'bg-gray-100 text-gray-800';
  return <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${color}`}>{String(status).charAt(0).toUpperCase() + String(status).slice(1)}</span>;
};

const Chip = ({ children }) => (
  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-200">
    {children}
  </span>
);

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadJob = async () => {
    try {
      const data = await api.get(`/hiring/job-posts/${id}`);
      setJob(data);
    } catch (e) {
      setError(e.message || 'Failed to load job');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJob();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);


  if (loading) return (
    <div className="p-6">
      <div className="animate-pulse space-y-4">
        <div className="h-7 w-64 bg-gray-200 dark:bg-gray-700 rounded" />
        <div className="h-4 w-40 bg-gray-200 dark:bg-gray-700 rounded" />
        <div className="card h-40" />
      </div>
    </div>
  );
  if (error) return <div className="p-6 text-red-600">{error}</div>;
  if (!job) return <div className="p-6">Job not found</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{job.title}</h1>
            <StatusBadge status={job.status} />
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            <Chip>{job.department}</Chip>
            <Chip>{job.location}</Chip>
            <Chip>{job.employment_type}</Chip>
            {job.currency && <Chip>{job.currency}</Chip>}
          </div>
          <p className="mt-2 text-xs text-gray-500">ID: {job.job_id || job.id}</p>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/jobs" className="btn-secondary">Back</Link>
          <Link to={`/jobs/edit/${job.job_id || job.id}`} className="btn-primary">Edit</Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Description</h3>
            <div className="prose dark:prose-invert max-w-none text-sm whitespace-pre-wrap leading-6">{job.description}</div>
          </div>

          <div className="card">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Requirements</h3>
            {(job.requirements || []).length ? (
              <ul className="list-disc ml-6 space-y-1 text-sm text-gray-700 dark:text-gray-300">
                {(job.requirements || []).map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            ) : (
              <div className="text-sm text-gray-500">No requirements listed.</div>
            )}
          </div>

          {Array.isArray(job.benefits) && job.benefits.length > 0 && (
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Benefits</h3>
              <ul className="list-disc ml-6 space-y-1 text-sm text-gray-700 dark:text-gray-300">
                {job.benefits.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          )}

          {Array.isArray(job.skills_required) && job.skills_required.length > 0 && (
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Required Skills</h3>
              <div className="flex flex-wrap gap-2">
                {job.skills_required.map((s, i) => (
                  <span key={i} className="inline-flex items-center px-3 py-1 rounded-full text-xs bg-primary-50 text-primary-700">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="card">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Overview</h3>
            <Row label="Experience Level" value={job.experience_level} />
            <Row label="Salary" value={`${job.currency || ''} ${job.salary_min ?? ''}${job.salary_max != null ? ` - ${job.salary_max}` : ''}`} />
            <Row label="Posted By" value={job.posted_by} />
            <Row label="Hiring Manager ID" value={job.hiring_manager_id} />
            <Row label="Created" value={job.created_at ? new Date(job.created_at).toLocaleString() : '-'} />
            <Row label="Updated" value={job.updated_at ? new Date(job.updated_at).toLocaleString() : '-'} />
          </div>
        </div>
      </div>

      {/* Status Update Link for pending/approved jobs */}
      {(job.status === 'pending' || job.status === 'approved') && (
        <div className="sticky bottom-0 left-0 right-0 mt-4 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/90 dark:bg-gray-900/90 border-t border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 py-3 flex justify-center">
            <Link
              to={`/jobs/${job.job_id || job.id}/status`}
              className="inline-flex items-center px-6 py-3 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Update Job Status
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobDetail;


