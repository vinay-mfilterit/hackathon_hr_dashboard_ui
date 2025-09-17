import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { surveyApi } from '../../services/api';
import SurveyCreationModal from '../../components/Survey/SurveyCreationModal';

const SurveyList = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [surveys, setSurveys] = useState([
    {
      id: '1A2B3C4D5E6F7G8H9I0J', // Mock Google Form ID
      survey_id: '1A2B3C4D5E6F7G8H9I0J',
      title: 'Employee Satisfaction Q4 2023',
      description: 'Quarterly employee satisfaction survey',
      status: 'active',
      responses: 45,
      totalRecipients: 120,
      createdAt: '2023-11-15',
      endDate: '2023-12-15',
      distributionType: 'entire_organization',
      distributionDetails: 'All employees'
    },
    {
      id: '2B3C4D5E6F7G8H9I0J1K', // Mock Google Form ID
      survey_id: '2B3C4D5E6F7G8H9I0J1K',
      title: 'Training Needs Assessment',
      description: 'Assess training requirements for next year',
      status: 'draft',
      responses: 0,
      totalRecipients: 0,
      createdAt: '2023-11-20',
      endDate: null,
      distributionType: 'by_department',
      distributionDetails: 'Engineering, HR'
    },
    {
      id: '3C4D5E6F7G8H9I0J1K2L', // Mock Google Form ID
      survey_id: '3C4D5E6F7G8H9I0J1K2L',
      title: 'Workplace Environment Survey',
      description: 'Feedback on office environment and facilities',
      status: 'active',
      responses: 78,
      totalRecipients: 120,
      createdAt: '2023-11-10',
      endDate: '2023-12-10',
      distributionType: 'by_location',
      distributionDetails: 'San Francisco, New York'
    },
    {
      id: '4D5E6F7G8H9I0J1K2L3M', // Mock Google Form ID
      survey_id: '4D5E6F7G8H9I0J1K2L3M',
      title: 'Performance Review Feedback',
      description: 'Collect feedback on performance review process',
      status: 'completed',
      responses: 95,
      totalRecipients: 120,
      createdAt: '2023-10-01',
      endDate: '2023-10-31',
      distributionType: 'by_employee',
      distributionDetails: '5 selected employees'
    }
  ]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({
    total_count: 0,
    current_page: 1,
    page_size: 20,
    has_next: false,
    has_prev: false
  });

  // Fetch surveys from API
  useEffect(() => {
    const fetchSurveys = async () => {
      try {
        setLoading(true);
        const response = await surveyApi.getSurveysSummary({
          status: 'all',
          distribution_type: 'all',
          search_term: '',
          page_number: 1,
          page_size: 20,
          sort_by: 'created_at',
          sort_order: 'desc',
          created_after: '',
          created_before: ''
        });
        
        if (response && response.surveys) {
          // Transform API response to match component expectations
          const transformedSurveys = response.surveys.map(survey => ({
            id: survey.survey_id || survey.id, // Use survey_id as primary ID
            survey_id: survey.survey_id, 
            title: survey.title,
            description: survey.description,
            status: survey.status,
            responses: survey.total_responses || 0,
            totalRecipients: survey.total_distributed || 0,
            createdAt: survey.created_at,
            endDate: survey.end_date,
            distributionType: survey.distribution_type,
            distributionDetails: getDistributionDetails(survey),
            responseRate: survey.response_rate || 0
          }));
          
          setSurveys(transformedSurveys);
          setPagination({
            totalCount: response.total_count || 0,
            currentPage: response.page_number || 1,
            totalPages: response.total_pages || 1,
            pageSize: response.page_size || 20
          });
        }
      } catch (err) {
        console.error('Failed to fetch surveys:', err);
        setError('Failed to load surveys. Using sample data.');
        // Keep dummy data as fallback
      } finally {
        setLoading(false);
      }
    };

    fetchSurveys();
  }, []);

  const getDistributionDetails = (survey) => {
    if (survey.distribution_type === 'entire_organization') {
      return 'All employees';
    } else if (survey.distribution_values && survey.distribution_values.length > 0) {
      return survey.distribution_values.join(', ');
    }
    return 'Custom distribution';
  };

  const getStatusBadge = (status) => {
    const statusClasses = {
      draft: 'bg-gray-100 text-gray-800',
      active: 'bg-green-100 text-green-800',
      completed: 'bg-blue-100 text-blue-800'
    };
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusClasses[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const getResponseRate = (responses, total) => {
    if (total === 0) return '0%';
    return `${Math.round((responses / total) * 100)}%`;
  };

  const handleDeleteSurvey = async (surveyId) => {
    if (window.confirm('Are you sure you want to delete this survey? This action cannot be undone and will remove all responses.')) {
      try {
        // Find the survey to get the survey_id (Google Form ID)
        const survey = surveys.find(s => s.id === surveyId);
        if (!survey) {
          alert('Survey not found!');
          return;
        }
        
        await surveyApi.deleteSurvey(survey.survey_id);
        // Remove from local state
        setSurveys(prev => prev.filter(s => s.id !== surveyId));
        alert('Survey deleted successfully!');
      } catch (err) {
        console.error('Failed to delete survey:', err);
        let errorMessage = 'Failed to delete survey. Please try again.';
        
        if (err.response && err.response.data && err.response.data.detail) {
          errorMessage = `Error: ${err.response.data.detail}`;
        } else if (err.message) {
          errorMessage = `Error: ${err.message}`;
        }
        
        alert(errorMessage);
      }
    }
  };

  const handleActivateSurvey = async (surveyId) => {
    try {
      // Find the survey to get the survey_id (Google Form ID)
      const survey = surveys.find(s => s.id === surveyId);
      if (!survey) {
        alert('Survey not found!');
        return;
      }
      
      await surveyApi.activateSurvey(survey.survey_id);
      // Update local state
      setSurveys(prev => prev.map(s => 
        s.id === surveyId ? { ...s, status: 'active' } : s
      ));
      alert('Survey activated successfully!');
    } catch (err) {
      console.error('Failed to activate survey:', err);
      alert('Failed to activate survey. Please try again.');
    }
  };

  const handleDeactivateSurvey = async (surveyId) => {
    try {
      // Find the survey to get the survey_id (Google Form ID)
      const survey = surveys.find(s => s.id === surveyId);
      if (!survey) {
        alert('Survey not found!');
        return;
      }
      
      await surveyApi.deactivateSurvey(survey.survey_id);
      // Update local state
      setSurveys(prev => prev.map(s => 
        s.id === surveyId ? { ...s, status: 'completed' } : s
      ));
      alert('Survey deactivated successfully!');
    } catch (err) {
      console.error('Failed to deactivate survey:', err);
      alert('Failed to deactivate survey. Please try again.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Survey Management</h1>
          <p className="mt-1 text-sm text-gray-500">
            Create, manage, and analyze employee surveys
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="btn-primary"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Create Survey
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-yellow-700">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-2 text-gray-600">Loading surveys...</span>
        </div>
      )}

      {/* Survey Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0 p-3 rounded-lg bg-blue-50">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Surveys</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">{surveys.length}</p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0 p-3 rounded-lg bg-green-50">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Active Surveys</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {surveys.filter(s => s.status === 'active').length}
              </p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0 p-3 rounded-lg bg-purple-50">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Responses</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {surveys.reduce((sum, survey) => sum + survey.responses, 0)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Survey List */}
      <div className="card">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white mb-4">All Surveys</h3>
          
          {/* Desktop Table View */}
          <div className="hidden lg:block overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
            <table className="min-w-full divide-y divide-gray-300 dark:divide-gray-600">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Survey
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Distribution
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Responses
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    Response Rate
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                    End Date
                  </th>
                  <th className="relative px-6 py-3">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {surveys.map((survey) => (
                  <tr key={survey.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900 dark:text-white">{survey.title}</div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">{survey.description}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 dark:text-white">{survey.distributionDetails}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                        {survey.distributionType.replace('_', ' ')}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(survey.status)}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="flex-1">
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {survey.responses} / {survey.totalRecipients}
                          </div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">
                            {survey.totalRecipients > 0 ? `${Math.round((survey.responses / survey.totalRecipients) * 100)}%` : '0%'}
                          </div>
                        </div>
                        <div className="ml-2">
                          <div className="w-12 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                            <div
                              className="bg-primary-600 h-2 rounded-full"
                              style={{
                                width: `${survey.totalRecipients > 0 ? (survey.responses / survey.totalRecipients) * 100 : 0}%`
                              }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
                      {getResponseRate(survey.responses, survey.totalRecipients)}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                      {survey.endDate ? new Date(survey.endDate).toLocaleDateString() : '-'}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex flex-col space-y-2">
                        <Link
                          to={`/surveys/analytics/${survey.survey_id}`}
                          className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-primary-600 dark:text-primary-400 hover:text-primary-900 dark:hover:text-primary-300 bg-primary-50 dark:bg-primary-900/20 rounded-md hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors"
                        >
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                          </svg>
                          Analytics
                        </Link>
                        {survey.status === 'draft' && (
                          <button 
                            onClick={() => handleActivateSurvey(survey.id)}
                            className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-green-600 dark:text-green-400 hover:text-green-900 dark:hover:text-green-300 bg-green-50 dark:bg-green-900/20 rounded-md hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
                          >
                            <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Activate
                          </button>
                        )}
                        {survey.status === 'active' && (
                          <button 
                            onClick={() => handleDeactivateSurvey(survey.id)}
                            className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-yellow-600 dark:text-yellow-400 hover:text-yellow-900 dark:hover:text-yellow-300 bg-yellow-50 dark:bg-yellow-900/20 rounded-md hover:bg-yellow-100 dark:hover:bg-yellow-900/30 transition-colors"
                          >
                            <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Deactivate
                          </button>
                        )}
                        {survey.status === 'completed' && (
                          <button 
                            onClick={() => handleActivateSurvey(survey.id)}
                            className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-green-600 dark:text-green-400 hover:text-green-900 dark:hover:text-green-300 bg-green-50 dark:bg-green-900/20 rounded-md hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
                          >
                            <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Reactivate
                          </button>
                        )}
                        <Link
                          to={`/surveys/edit/${survey.survey_id}`}
                          className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-900 dark:hover:text-indigo-300 bg-indigo-50 dark:bg-indigo-900/20 rounded-md hover:bg-indigo-100 dark:hover:bg-indigo-900/30 transition-colors"
                        >
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                          Edit
                        </Link>
                        <button 
                          onClick={() => handleDeleteSurvey(survey.id)}
                          className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300 bg-red-50 dark:bg-red-900/20 rounded-md hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
                        >
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View */}
          <div className="lg:hidden space-y-4">
            {surveys.map((survey) => (
              <div key={survey.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h4 className="text-lg font-medium text-gray-900 dark:text-white">{survey.title}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{survey.description}</p>
                  </div>
                  <div className="flex space-x-2">
                    {getStatusBadge(survey.status)}
                  </div>
                </div>
                
                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-300">Distribution</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{survey.distributionDetails}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-300">Responses</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {survey.responses} / {survey.totalRecipients}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-300">Response Rate</span>
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {getResponseRate(survey.responses, survey.totalRecipients)}
                    </span>
                  </div>
                  
                  <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full"
                      style={{
                        width: `${survey.totalRecipients > 0 ? (survey.responses / survey.totalRecipients) * 100 : 0}%`
                      }}
                    ></div>
                  </div>
                  
                  {survey.endDate && (
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      Ends: {new Date(survey.endDate).toLocaleDateString()}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  <Link
                    to={`/surveys/analytics/${survey.survey_id}`}
                    className="flex-1 btn-primary text-center text-sm py-2"
                  >
                    Analytics
                  </Link>
                  {survey.status === 'draft' && (
                    <button 
                      onClick={() => handleActivateSurvey(survey.id)}
                      className="px-3 py-2 text-sm font-medium text-green-600 dark:text-green-400 hover:text-green-900 dark:hover:text-green-300 bg-green-50 dark:bg-green-900/20 rounded-md hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
                    >
                      Activate
                    </button>
                  )}
                  {survey.status === 'active' && (
                    <button 
                      onClick={() => handleDeactivateSurvey(survey.id)}
                      className="px-3 py-2 text-sm font-medium text-yellow-600 dark:text-yellow-400 hover:text-yellow-900 dark:hover:text-yellow-300 bg-yellow-50 dark:bg-yellow-900/20 rounded-md hover:bg-yellow-100 dark:hover:bg-yellow-900/30 transition-colors"
                    >
                      Deactivate
                    </button>
                  )}
                  {survey.status === 'completed' && (
                    <button 
                      onClick={() => handleActivateSurvey(survey.id)}
                      className="px-3 py-2 text-sm font-medium text-green-600 dark:text-green-400 hover:text-green-900 dark:hover:text-green-300 bg-green-50 dark:bg-green-900/20 rounded-md hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
                    >
                      Reactivate
                    </button>
                  )}
                  <Link
                    to={`/surveys/edit/${survey.survey_id}`}
                    className="flex-1 btn-secondary text-center text-sm py-2"
                  >
                    Edit
                  </Link>
                  <button 
                    onClick={() => handleDeleteSurvey(survey.id)}
                    className="px-4 py-2 text-sm font-medium text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300 bg-red-50 dark:bg-red-900/20 rounded-md hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Survey Creation Modal */}
      <SurveyCreationModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
};

export default SurveyList;
