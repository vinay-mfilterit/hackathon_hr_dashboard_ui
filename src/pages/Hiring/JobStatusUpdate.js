import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../../services/api';
import JobSharingModal from '../../components/JobSharingModal';

const StatusBadge = ({ status }) => {
  const color = {
    pending: 'bg-amber-100 text-amber-800',
    approved: 'bg-indigo-100 text-indigo-800',
    open: 'bg-green-100 text-green-800',
    closed: 'bg-gray-100 text-gray-800',
    draft: 'bg-yellow-100 text-yellow-800',
    on_hold: 'bg-orange-100 text-orange-800',
    filled: 'bg-blue-100 text-blue-800',
    rejected: 'bg-red-100 text-red-800'
  }[String(status || '').toLowerCase()] || 'bg-gray-100 text-gray-800';
  return <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${color}`}>{String(status).charAt(0).toUpperCase() + String(status).slice(1)}</span>;
};

const JobStatusUpdate = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [showSharingModal, setShowSharingModal] = useState(false);
  const [formUrl, setFormUrl] = useState('');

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

  const handleAction = async (action) => {
    setActionLoading(true);
    try {
      if (action === 'approve') {
        await api.post(`/hiring/job-posts/validate/${id}?status=approved`, {});
        alert('Job approved successfully!');
      } else if (action === 'reject') {
        if (!rejectionReason.trim()) {
          alert('Please provide a rejection reason');
          return;
        }
        await api.post(`/hiring/job-posts/validate/${id}?status=rejected&rejection_reason=${encodeURIComponent(rejectionReason)}`, {});
        alert('Job rejected successfully!');
      } else if (action === 'publish') {
        const response = await api.post(`/hiring/job-posts/publish/${id}`, {});
        if (response.form_url) {
          setFormUrl(response.form_url);
          setShowSharingModal(true);
        } else {
          alert('Job published successfully!');
        }
      }
      await loadJob();
    } catch (e) {
      alert(`Failed to ${action} job: ${e?.message || 'Unknown error'}`);
    } finally {
      setActionLoading(false);
    }
  };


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

  const canApprove = job.status === 'pending';
  const canPublish = job.status === 'approved';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Job Status Update</h1>
            <StatusBadge status={job.status} />
          </div>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            Update the status for: <span className="font-medium">{job.title}</span>
          </p>
          <p className="mt-1 text-xs text-gray-500">ID: {job.job_id || job.id}</p>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/jobs" className="btn-secondary">Back to Jobs</Link>
          <Link to={`/jobs/${job.job_id || job.id}`} className="btn-primary">View Details</Link>
        </div>
      </div>

      {/* Job Summary */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Job Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Position</p>
            <p className="font-medium text-gray-900 dark:text-white">{job.title}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Department</p>
            <p className="font-medium text-gray-900 dark:text-white">{job.department}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Location</p>
            <p className="font-medium text-gray-900 dark:text-white">{job.location}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Employment Type</p>
            <p className="font-medium text-gray-900 dark:text-white">{job.employment_type}</p>
          </div>
        </div>
      </div>

      {/* Status Update Actions */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Status Update</h3>
        
        {canApprove && (
          <div className="space-y-4">
            <div className="p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg">
              <h4 className="font-medium text-amber-800 dark:text-amber-200 mb-2">Pending Approval</h4>
              <p className="text-sm text-amber-700 dark:text-amber-300">
                This job posting is waiting for approval. You can approve it to make it available for publishing, or reject it with a reason.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Approve Section */}
              <div className="p-4 border border-green-200 dark:border-green-800 rounded-lg bg-green-50 dark:bg-green-900/20">
                <h4 className="font-medium text-green-800 dark:text-green-200 mb-2">Approve Job</h4>
                <p className="text-sm text-green-700 dark:text-green-300 mb-4">
                  Approve this job posting to make it available for publishing.
                </p>
                <button
                  onClick={() => handleAction('approve')}
                  disabled={actionLoading}
                  className="w-full inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-green-700 bg-green-100 border border-green-300 rounded-md hover:bg-green-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {actionLoading ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-green-700" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Approving...
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Approve Job
                    </>
                  )}
                </button>
              </div>

              {/* Reject Section */}
              <div className="p-4 border border-red-200 dark:border-red-800 rounded-lg bg-red-50 dark:bg-red-900/20">
                <h4 className="font-medium text-red-800 dark:text-red-200 mb-2">Reject Job</h4>
                <p className="text-sm text-red-700 dark:text-red-300 mb-4">
                  Reject this job posting with a reason.
                </p>
                <div className="space-y-3">
                  <textarea
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    placeholder="Enter rejection reason..."
                    className="w-full px-3 py-2 text-sm border border-red-300 dark:border-red-700 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 dark:bg-gray-800 dark:text-white"
                    rows="3"
                  />
                  <button
                    onClick={() => handleAction('reject')}
                    disabled={actionLoading || !rejectionReason.trim()}
                    className="w-full inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-red-700 bg-red-100 border border-red-300 rounded-md hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {actionLoading ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-red-700" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Rejecting...
                      </>
                    ) : (
                      <>
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        Reject Job
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {canPublish && (
          <div className="space-y-4">
            <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg">
              <h4 className="font-medium text-indigo-800 dark:text-indigo-200 mb-2">Ready to Publish</h4>
              <p className="text-sm text-indigo-700 dark:text-indigo-300">
                This job posting has been approved and is ready to be published.
              </p>
            </div>

            <div className="p-4 border border-indigo-200 dark:border-indigo-800 rounded-lg bg-indigo-50 dark:bg-indigo-900/20">
              <h4 className="font-medium text-indigo-800 dark:text-indigo-200 mb-2">Publish Job</h4>
              <p className="text-sm text-indigo-700 dark:text-indigo-300 mb-4">
                Publish this job posting to make it live and available for candidates to apply.
              </p>
              <button
                onClick={() => handleAction('publish')}
                disabled={actionLoading}
                className="inline-flex items-center px-4 py-2 text-sm font-medium text-indigo-700 bg-indigo-100 border border-indigo-300 rounded-md hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {actionLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-indigo-700" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Publishing...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                    Publish Job
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {!canApprove && !canPublish && (
          <div className="p-4 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg">
            <h4 className="font-medium text-gray-800 dark:text-gray-200 mb-2">No Actions Available</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              This job posting is in <StatusBadge status={job.status} /> status and no further actions are available.
            </p>
          </div>
        )}
      </div>

      {/* Job Sharing Modal */}
      <JobSharingModal
        isOpen={showSharingModal}
        onClose={() => setShowSharingModal(false)}
        jobTitle={job?.title || ''}
        formUrl={formUrl}
      />
    </div>
  );
};

export default JobStatusUpdate;
