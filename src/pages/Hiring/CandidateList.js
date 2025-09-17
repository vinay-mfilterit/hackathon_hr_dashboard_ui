import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../services/api';

const CandidateList = () => {
  const { id } = useParams();
  const [candidates, setCandidates] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const refresh = async () => {
    setLoading(true);
    setError(null);
    try {
      // Fetch both candidates and job details
      const [candidatesData, jobData] = await Promise.all([
        api.get(`/hiring/job-posts/applications/${id}`),
        api.get(`/hiring/job-posts/${id}`)
      ]);
      
      const cand = Array.isArray(candidatesData?.candidate_details) ? candidatesData.candidate_details : [];
      const mapped = cand.map((c) => ({
        id: String(c.id || c._id || c.candidate_id || 'unknown'),
        applicationId: Array.isArray(c.applications) && c.applications[0] ? (c.applications[0].application_id || null) : null,
        name: c.name || [c.first_name, c.last_name].filter(Boolean).join(' ') || 'Unknown',
        email: c.email || '-',
        phone: c.phone || '-',
        status: (c.application_status || c.status || 'applied').toString().toLowerCase(),
        appliedDate: c.created_at || new Date().toISOString(),
        experience: c.experience != null ? `${c.experience} years` : (c.experience_years != null ? `${c.experience_years} years` : '-'),
        resume: c.resume_url || c.resume_link || '-',
        notes: c.notes || '',
        applicationResponses: c.application_responses || {},
        // Extract numeric experience for filtering
        experienceYears: parseFloat(c.experience || c.experience_years || 0),
        // Extract expected CTC for filtering
        expectedCtc: parseFloat(c.application_responses?.['Expected CTC'] || c.application_responses?.['Expected CTC (LPA)'] || 0)
      }));
      setCandidates(mapped);
      setAnalytics(candidatesData?.analytics || null);
      setJobDetails(jobData);
    } catch (e) {
      setError(e?.message || 'Failed to load candidates');
    } finally {
      setLoading(false);
    }
  };

  const [filter, setFilter] = useState('all');
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  
  // New filter states
  const [experienceFilter, setExperienceFilter] = useState('');
  const [skillsFilter, setSkillsFilter] = useState('');
  const [ctcFilter, setCtcFilter] = useState('');
  const [jobDetails, setJobDetails] = useState(null);
  

  useEffect(() => {
    let isMounted = true;
    (async () => { if (isMounted) await refresh(); })();
    return () => { isMounted = false; };
  }, [id]);

  const filteredCandidates = useMemo(() => candidates.filter(candidate => {
    // Status filter
    if (filter !== 'all' && candidate.status !== filter) return false;
    
    // Experience filter
    if (experienceFilter) {
      const expValue = parseFloat(experienceFilter);
      if (candidate.experienceYears < expValue) return false;
    }
    
    // Skills filter
    if (skillsFilter) {
      const candidateSkills = candidate.applicationResponses?.['Skills and Experience relevant to this role'] || '';
      if (!candidateSkills.toLowerCase().includes(skillsFilter.toLowerCase())) return false;
    }
    
    // CTC filter
    if (ctcFilter) {
      const ctcValue = parseFloat(ctcFilter);
      if (candidate.expectedCtc > ctcValue) return false;
    }
    
    return true;
  }), [candidates, filter, experienceFilter, skillsFilter, ctcFilter]);

  const getStatusBadge = (status) => {
    const statusClasses = {
      applied: 'bg-blue-100 text-blue-800',
      shortlisted: 'bg-yellow-100 text-yellow-800',
      interviewed: 'bg-purple-100 text-purple-800',
      hired: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800'
    };
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusClasses[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const getStatusTitleClass = (status) => {
    const titleClasses = {
      applied: 'text-blue-700',
      shortlisted: 'text-yellow-700',
      interviewed: 'text-purple-700',
      hired: 'text-green-700',
      rejected: 'text-red-700'
    };
    return titleClasses[status] || 'text-gray-700';
  };

  const updateCandidateStatus = async (applicationId, newStatus) => {
    try {
      if (!applicationId) throw new Error('Missing application id');
      
      // Update application status
      await api.post(`/hiring/applications/${applicationId}/status?status=${encodeURIComponent(newStatus)}`, {});
      
      // If scheduling interview, also call the schedule interview API
      if (newStatus === 'interview' || newStatus === 'interviewed') {
        try {
          await api.post(`/hiring/job-posts/schedule-interview/${applicationId}`);
        } catch (scheduleError) {
          console.warn('Failed to call schedule interview API:', scheduleError);
          // Don't fail the entire operation if schedule interview API fails
        }
      }
      
      await refresh();
    } catch (e) {
      alert(e?.message || 'Failed to update status');
    }
  };


  const getNextAction = (status) => {
    const s = (status || '').toLowerCase();
    if (s === 'applied') return { key: 'short_list', label: 'Shortlist' };
    if (s === 'shortlisted' || s === 'short_listed') return { key: 'interview', label: 'Schedule Interview' };
    if (s === 'interview' || s === 'interviewed') return { key: 'offer', label: 'Make Offer' };
    if (s === 'offer') return { key: 'hired', label: 'Mark Hired' };
    return null;
  };

  const getRejectAction = (status) => {
    const s = (status || '').toLowerCase();
    if (s === 'interview' || s === 'interviewed') return { key: 'rejected', label: 'Reject' };
    if (s === 'offer') return { key: 'rejected', label: 'Reject' };
    return null;
  };

  const nextHint = (status) => {
    const s = (status || '').toLowerCase();
    if (s === 'applied') return 'Next: Shortlist';
    if (s === 'shortlisted' || s === 'short_listed') return 'Next: Schedule Interview';
    if (s === 'interview' || s === 'interviewed') return 'Next: Make Offer';
    if (s === 'offer') return 'Next: Mark Hired';
    if (s === 'hired') return 'Hired';
    if (s === 'rejected') return 'Rejected';
    return '';
  };

  const statusOptions = [
    { value: 'applied', label: 'Applied' },
    { value: 'shortlisted', label: 'Shortlisted' },
    { value: 'interviewed', label: 'Interviewed' },
    { value: 'hired', label: 'Hired' },
    { value: 'rejected', label: 'Rejected' }
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Candidates</h1>
          <p className="mt-1 text-sm text-gray-500 truncate" title={`${analytics ? `Job ID: ${analytics.job_id} • ${analytics.title}` : ''}`}>
            {analytics ? (
              <>
                <span className="break-all">Job ID: {analytics.job_id}</span> • <span className="inline-block max-w-[50vw] sm:max-w-none align-bottom truncate" title={analytics.title}>{analytics.title}</span>
              </>
            ) : (
              'Manage candidates for this position'
            )}
          </p>
        </div>
        <button className="btn-primary">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Candidate
        </button>
      </div>

      {/* Candidate Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-5">
        {statusOptions.map((status) => {
          const countsByStatus = analytics ? {
            applied: analytics.new_applications || 0,
            shortlisted: analytics.shortlisted_applications || 0,
            interviewed: analytics.interviews_scheduled || 0,
            hired: analytics.offers_made || 0,
            rejected: analytics.rejected_applications || 0,
          } : null;
          const count = countsByStatus ? (countsByStatus[status.value] || 0) : candidates.filter(c => c.status === status.value).length;
          return (
            <div key={status.value} className="card min-w-[160px]">
              <div>
                <p className={`font-semibold truncate ${getStatusTitleClass(status.value)} text-lg`} title={status.label}>
                  {status.label}
                </p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{count}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filter Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { key: 'all', label: 'All Candidates' },
            ...statusOptions.map(s => ({ key: s.value, label: s.label }))
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                filter === tab.key
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Advanced Filters */}
      <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Experience Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Min Experience (years)
            </label>
            <input
              type="number"
              min="0"
              step="0.5"
              value={experienceFilter}
              onChange={(e) => setExperienceFilter(e.target.value)}
              placeholder="e.g., 2"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          {/* Skills Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Skills Match
            </label>
            <input
              type="text"
              value={skillsFilter}
              onChange={(e) => setSkillsFilter(e.target.value)}
              placeholder="e.g., Python, React"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          {/* CTC Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Max Expected CTC (LPA)
            </label>
            <input
              type="number"
              min="0"
              step="0.5"
              value={ctcFilter}
              onChange={(e) => setCtcFilter(e.target.value)}
              placeholder="e.g., 10"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>
        
        {/* Clear Filters Button */}
        {(experienceFilter || skillsFilter || ctcFilter) && (
          <div className="mt-3 flex justify-end">
            <button
              onClick={() => {
                setExperienceFilter('');
                setSkillsFilter('');
                setCtcFilter('');
              }}
              className="text-sm text-gray-600 hover:text-gray-800 underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>

      {/* Candidates List */}
      <div className="card">
        <div className="px-4 py-5 sm:p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg leading-6 font-medium text-gray-900">Candidate Applications</h3>
            <div className="text-sm text-gray-500">
              Showing {filteredCandidates.length} of {candidates.length} candidates
              {(experienceFilter || skillsFilter || ctcFilter) && (
                <span className="ml-2 text-primary-600">(filtered)</span>
              )}
            </div>
          </div>
          {loading && (
            <div className="animate-pulse space-y-3 p-4">
              <div className="h-4 w-1/3 bg-gray-200 rounded" />
              <div className="h-4 w-2/3 bg-gray-200 rounded" />
              <div className="h-4 w-full bg-gray-200 rounded" />
            </div>
          )}
          {error && (
            <div className="p-3 mb-3 text-sm text-red-700 bg-red-100 rounded">{error}</div>
          )}
          
          <div className="overflow-x-auto rounded-xl border border-gray-200 max-h-[70vh] overflow-y-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50 sticky top-0 z-10 shadow-sm">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Candidate
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Experience
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Applied
                  </th>
                  <th className="relative px-6 py-3">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {loading && (
                  <tr>
                    <td className="px-6 py-4" colSpan={5}>
                      <div className="animate-pulse space-y-3">
                        <div className="h-4 w-1/3 bg-gray-200 rounded"/>
                        <div className="h-4 w-2/3 bg-gray-200 rounded"/>
                        <div className="h-4 w-full bg-gray-200 rounded"/>
                      </div>
                    </td>
                  </tr>
                )}
                {!loading && filteredCandidates.length === 0 && (
                  <tr>
                    <td className="px-6 py-8 text-center text-sm text-gray-500" colSpan={5}>
                      No candidates match the current filters.
                    </td>
                  </tr>
                )}
                {!loading && filteredCandidates.map((candidate) => (
                  <tr key={candidate.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center">
                            <span className="text-sm font-semibold">
                              {candidate.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="flex items-center gap-2">
                            <div className="text-sm font-medium text-gray-900" title={candidate.name}>{candidate.name}</div>
                            {nextHint(candidate.status) && (
                              <span className="text-[11px] px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">{nextHint(candidate.status)}</span>
                            )}
                          </div>
                          {candidate.notes && <div className="text-xs text-gray-500 line-clamp-1" title={candidate.notes}>{candidate.notes}</div>}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900" title={candidate.email}>{candidate.email}</div>
                      <div className="text-sm text-gray-500" title={candidate.phone}>{candidate.phone}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-gray-100 text-gray-700" title={candidate.experience}>
                        {candidate.experience}
                      </span>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500" title={new Date(candidate.appliedDate).toLocaleString()}>
                      {new Date(candidate.appliedDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setSelectedCandidate(candidate)}
                          className="inline-flex items-center px-2.5 py-1.5 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500"
                          title="View details"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                        </button>
                        
                        {/* Resume Button */}
                        {candidate.resume && candidate.resume !== '-' && (
                          <button
                            onClick={() => window.open(candidate.resume, '_blank', 'noopener,noreferrer')}
                            className="inline-flex items-center px-2.5 py-1.5 rounded-md bg-blue-100 text-blue-700 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-300"
                            title="Open Resume"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                          </button>
                        )}
                        
                        {/* Next Action Button */}
                        {(() => {
                          const nextAction = getNextAction(candidate.status);
                          if (nextAction) {
                            return (
                              <button
                                onClick={() => updateCandidateStatus(candidate.applicationId, nextAction.key)}
                                className="inline-flex items-center px-3 py-1.5 rounded-md bg-green-600 text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-300"
                              >
                                {nextAction.label}
                              </button>
                            );
                          }
                          return null;
                        })()}
                        
                        {/* Reject Button (only for interview and offer stages) */}
                        {(() => {
                          const rejectAction = getRejectAction(candidate.status);
                          if (rejectAction) {
                            return (
                              <button
                                onClick={() => updateCandidateStatus(candidate.applicationId, rejectAction.key)}
                                className="inline-flex items-center px-3 py-1.5 rounded-md bg-red-600 text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-300"
                              >
                                {rejectAction.label}
                              </button>
                            );
                          }
                          return null;
                        })()}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Candidate Detail Modal */}
      {selectedCandidate && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-10 mx-auto p-5 border w-11/12 md:w-4/5 lg:w-2/3 xl:w-1/2 shadow-lg rounded-md bg-white max-h-[90vh] overflow-y-auto">
            <div className="mt-3">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-900">Candidate Details</h3>
                <button
                  onClick={() => setSelectedCandidate(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-md font-medium text-gray-900">{selectedCandidate.name}</h4>
                  <p className="text-sm text-gray-500">{selectedCandidate.email}</p>
                  <p className="text-sm text-gray-500">{selectedCandidate.phone}</p>
                </div>
                
                <div>
                  <h5 className="text-sm font-medium text-gray-700">Experience</h5>
                  <p className="text-sm text-gray-900">{selectedCandidate.experience}</p>
                </div>
                
                <div>
                  <h5 className="text-sm font-medium text-gray-700">Expected CTC</h5>
                  <p className="text-sm text-gray-900">
                    {selectedCandidate.expectedCtc > 0 ? `${selectedCandidate.expectedCtc} LPA` : 'Not specified'}
                  </p>
                </div>
                
                <div>
                  <h5 className="text-sm font-medium text-gray-700">Notes</h5>
                  <p className="text-sm text-gray-900">{selectedCandidate.notes}</p>
                </div>
                
                <div>
                  <h5 className="text-sm font-medium text-gray-700">Resume</h5>
                  <a href={selectedCandidate.resume} target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:text-primary-800 text-sm">
                    {selectedCandidate.resume}
                  </a>
                </div>

                {/* Application Responses */}
                {selectedCandidate.applicationResponses && Object.keys(selectedCandidate.applicationResponses).length > 0 && (
                  <div>
                    <h5 className="text-sm font-medium text-gray-700 mb-3">Application Responses</h5>
                    <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                      {Object.entries(selectedCandidate.applicationResponses).map(([question, answer]) => (
                        <div key={question} className="border-b border-gray-200 pb-2 last:border-b-0">
                          <p className="text-sm font-medium text-gray-700 mb-1">{question}</p>
                          <p className="text-sm text-gray-900">{answer}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => setSelectedCandidate(null)}
                  className="btn-secondary"
                >
                  Close
                </button>
                <button className="btn-primary">
                  Schedule Interview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default CandidateList;
