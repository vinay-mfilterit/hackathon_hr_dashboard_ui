import React, { useState, useEffect, useRef } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { surveyApi } from '../../services/api';

const SurveyOverview = () => {
  // State for API data
  const [summaryData, setSummaryData] = useState(null);
  const [recentSurveysData, setRecentSurveysData] = useState([]);
  const [participationTrends, setParticipationTrends] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const hasFetched = useRef(false);

  // Mock data fallback for participation trends
  const mockParticipationTrends = [
    { month: 'Jan', participants: 45, responses: 38 },
    { month: 'Feb', participants: 52, responses: 44 },
    { month: 'Mar', participants: 48, responses: 41 },
    { month: 'Apr', participants: 61, responses: 55 },
    { month: 'May', participants: 58, responses: 52 },
    { month: 'Jun', participants: 67, responses: 61 }
  ];

  const surveyStatusData = [
    { name: 'Completed', value: 24, color: '#10B981' },
    { name: 'Active', value: 8, color: '#3B82F6' },
    { name: 'Draft', value: 12, color: '#F59E0B' },
    { name: 'Closed', value: 6, color: '#6B7280' }
  ];

  const recentPerformance = [
    { day: 'Mon', responses: 12 },
    { day: 'Tue', responses: 18 },
    { day: 'Wed', responses: 15 },
    { day: 'Thu', responses: 22 },
    { day: 'Fri', responses: 19 },
    { day: 'Sat', responses: 8 },
    { day: 'Sun', responses: 5 }
  ];

  const quickStats = [
    {
      title: 'Total Surveys Created',
      value: summaryData?.total_surveys?.toString() || '0',
      subtitle: '+3 this week',
      change: '+6%',
      changeType: 'positive',
      icon: (
        <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      title: 'Active Surveys',
      value: summaryData?.active_surveys?.toString() || '0',
      subtitle: 'Currently running',
      change: '+2',
      changeType: 'positive',
      icon: (
        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      bgColor: 'bg-green-50',
      textColor: 'text-green-600'
    },
    {
      title: 'Completed Surveys',
      value: summaryData?.completed_surveys?.toString() || '0',
      subtitle: 'Ready for analysis',
      change: '+4',
      changeType: 'positive',
      icon: (
        <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600'
    },
    {
      title: 'Total Responses',
      value: summaryData?.total_responses ? summaryData.total_responses.toLocaleString() : '0',
      subtitle: 'Across all surveys',
      change: '+89',
      changeType: 'positive',
      icon: (
        <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600'
    }
  ];

  // Fetch data from APIs
  useEffect(() => {
    const fetchOverviewData = async () => {
      if (hasFetched.current) return;
      hasFetched.current = true;

      try {
        setLoading(true);
        setError(null);

        // Fetch summary cards data
        const summaryResponse = await surveyApi.getSummaryCards({
          status: 'all',
          distribution_type: 'all',
          search: ''
        });

        // Fetch recent surveys performance
        const recentResponse = await surveyApi.getRecentSurveysPerformance({
          status: 'all',
          search: '',
          page_number: 1,
          page_size: 5,
          sort_by: 'created_at',
          sort_order: 'desc'
        });

        // Fetch survey participation trends
        const trendsResponse = await surveyApi.getSurveyParticipationTrends({
          status: 'all',
          search: '',
          page_number: 1,
          page_size: 12,
          sort_by: 'created_at',
          sort_order: 'desc'
        });

        setSummaryData(summaryResponse);
        setRecentSurveysData(recentResponse || []);
        setParticipationTrends(trendsResponse || []);

      } catch (err) {
        console.error('Error fetching overview data:', err);
        let errorMessage = 'Failed to load overview data';
        
        if (err.response && err.response.data && err.response.data.detail) {
          errorMessage = `Error: ${err.response.data.detail}`;
        } else if (err.message) {
          errorMessage = `Error: ${err.message}`;
        }
        
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    fetchOverviewData();

    return () => {
      hasFetched.current = false;
    };
  }, []);

  // Calculate days left for each survey
  const calculateDaysLeft = (createdAt, status) => {
    if (status === 'completed' || status === 'closed') return 0;
    
    const created = new Date(createdAt);
    const now = new Date();
    const diffTime = Math.abs(now - created);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    // Assume surveys run for 30 days by default
    return Math.max(0, 30 - diffDays);
  };

  // Loading state
  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Survey Overview</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Comprehensive view of your survey performance and analytics.
          </p>
        </div>
        <div className="text-center py-12">
          <svg className="animate-spin mx-auto h-12 w-12 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">Loading overview data...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Survey Overview</h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Comprehensive view of your survey performance and analytics.
          </p>
        </div>
        <div className="text-center py-12">
          <svg className="mx-auto h-12 w-12 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          <p className="mt-4 text-lg text-red-600 dark:text-red-400">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-4 btn-primary"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Survey Overview</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Comprehensive view of your survey performance and analytics.
        </p>
      </div>

      {/* Quick Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {quickStats.map((stat, index) => (
          <div key={index} className="card hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center">
              <div className={`flex-shrink-0 p-3 rounded-lg ${stat.bgColor}`}>
                {stat.icon}
              </div>
              <div className="ml-4 flex-1">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.title}</p>
                <p className="text-2xl font-semibold text-gray-900 dark:text-white">{stat.value}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{stat.subtitle}</p>
                <div className="flex items-center mt-1">
                  <span className={`text-xs font-medium ${
                    stat.changeType === 'positive' ? 'text-green-600' : 
                    stat.changeType === 'negative' ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    {stat.change}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Survey Participation Trends */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Survey Participation Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={participationTrends.length > 0 ? participationTrends : mockParticipationTrends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="participants" fill="#3B82F6" name="Participants" />
              <Bar dataKey="responses" fill="#10B981" name="Responses" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Survey Status Distribution */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Survey Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={surveyStatusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {surveyStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Performance */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Recent Performance (Last 7 Days)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={recentPerformance}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="responses" stroke="#8B5CF6" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Surveys */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Recent Survey Performance</h3>
        <div className="space-y-4">
          {recentSurveysData.length > 0 ? recentSurveysData.map((survey, index) => {
            const daysLeft = calculateDaysLeft(survey.created_at, survey.status);
            const completionRate = survey.completion_rate || 0;
            
            return (
              <div key={survey.survey_id || index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">{survey.title}</h4>
                  <div className="flex items-center space-x-4 mt-1">
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      survey.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' :
                      survey.status === 'completed' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' :
                      survey.status === 'draft' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300' :
                      'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300'
                    }`}>
                      {survey.status.charAt(0).toUpperCase() + survey.status.slice(1)}
                    </span>
                    {daysLeft > 0 && survey.status === 'active' && (
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {daysLeft} days left
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">{survey.responses || 0}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">responses</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">{survey.target || 0}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">target</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-semibold text-green-600">{Math.round(completionRate)}%</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">completion</p>
                  </div>
                </div>
              </div>
            );
          }) : (
            <div className="text-center py-8">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
              <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">No recent surveys found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SurveyOverview;
