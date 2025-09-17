import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const SurveyAnalytics = () => {
  const { id } = useParams();
  
  // Mock data for analytics
  const [surveyData] = useState({
    id: id,
    title: 'Employee Satisfaction Q4 2023',
    description: 'Quarterly employee satisfaction survey',
    totalResponses: 45,
    totalRecipients: 120,
    responseRate: 37.5,
    startDate: '2023-11-15',
    endDate: '2023-12-15',
    questions: [
      {
        id: 1,
        question: 'How satisfied are you with your current role?',
        type: 'rating',
        responses: [
          { value: 'Very Satisfied', count: 15 },
          { value: 'Satisfied', count: 20 },
          { value: 'Neutral', count: 7 },
          { value: 'Dissatisfied', count: 2 },
          { value: 'Very Dissatisfied', count: 1 }
        ]
      },
      {
        id: 2,
        question: 'Which department do you work in?',
        type: 'multiple_choice',
        responses: [
          { value: 'Engineering', count: 18 },
          { value: 'Marketing', count: 12 },
          { value: 'Sales', count: 8 },
          { value: 'HR', count: 4 },
          { value: 'Finance', count: 3 }
        ]
      },
      {
        id: 3,
        question: 'What is your biggest challenge at work?',
        type: 'text',
        responses: [
          'Work-life balance',
          'Lack of resources',
          'Communication issues',
          'Heavy workload',
          'Limited growth opportunities'
        ]
      }
    ]
  });

  const responseRateData = [
    { name: 'Week 1', responses: 8 },
    { name: 'Week 2', responses: 15 },
    { name: 'Week 3', responses: 22 },
    { name: 'Week 4', responses: 35 },
    { name: 'Week 5', responses: 45 }
  ];

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'];

  const renderQuestionAnalytics = (question) => {
    if (question.type === 'rating' || question.type === 'multiple_choice') {
      return (
        <div key={question.id} className="card">
          <h4 className="text-lg font-medium text-gray-900 mb-4">{question.question}</h4>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h5 className="text-sm font-medium text-gray-700 mb-3">Response Distribution</h5>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={question.responses}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="value" angle={-45} textAnchor="end" height={80} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#3B82F6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div>
              <h5 className="text-sm font-medium text-gray-700 mb-3">Response Breakdown</h5>
              <div className="space-y-2">
                {question.responses.map((response, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">{response.value}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div
                          className="h-2 rounded-full"
                          style={{
                            width: `${(response.count / Math.max(...question.responses.map(r => r.count))) * 100}%`,
                            backgroundColor: COLORS[index % COLORS.length]
                          }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-gray-900 w-8">{response.count}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    } else if (question.type === 'text') {
      return (
        <div key={question.id} className="card">
          <h4 className="text-lg font-medium text-gray-900 mb-4">{question.question}</h4>
          <div className="space-y-3">
            {question.responses.slice(0, 10).map((response, index) => (
              <div key={index} className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-700">"{response}"</p>
              </div>
            ))}
            {question.responses.length > 10 && (
              <p className="text-sm text-gray-500">
                ... and {question.responses.length - 10} more responses
              </p>
            )}
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Survey Analytics</h1>
        <p className="mt-1 text-sm text-gray-500">
          Detailed analysis of survey responses and insights
        </p>
      </div>

      {/* Survey Overview */}
      <div className="card">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">{surveyData.title}</h2>
            <p className="text-gray-600 mt-1">{surveyData.description}</p>
            <div className="mt-4 flex space-x-6 text-sm text-gray-500">
              <span>Start Date: {new Date(surveyData.startDate).toLocaleDateString()}</span>
              <span>End Date: {new Date(surveyData.endDate).toLocaleDateString()}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-primary-600">{surveyData.responseRate}%</div>
            <div className="text-sm text-gray-500">Response Rate</div>
          </div>
        </div>
      </div>

      {/* Response Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0 p-3 rounded-lg bg-blue-50">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Responses</p>
              <p className="text-2xl font-semibold text-gray-900">{surveyData.totalResponses}</p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0 p-3 rounded-lg bg-green-50">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Recipients</p>
              <p className="text-2xl font-semibold text-gray-900">{surveyData.totalRecipients}</p>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0 p-3 rounded-lg bg-purple-50">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Response Rate</p>
              <p className="text-2xl font-semibold text-gray-900">{surveyData.responseRate}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Response Trend */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Response Trend Over Time</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={responseRateData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="responses" fill="#3B82F6" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Question Analytics */}
      <div className="space-y-6">
        <h3 className="text-lg font-medium text-gray-900">Question Analysis</h3>
        {surveyData.questions.map(renderQuestionAnalytics)}
      </div>

      {/* Export Actions */}
      <div className="card">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-medium text-gray-900">Export Data</h3>
            <p className="text-sm text-gray-500">Download survey data in various formats</p>
          </div>
          <div className="flex space-x-3">
            <button className="btn-secondary">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Export PDF
            </button>
            <button className="btn-secondary">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Export Excel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SurveyAnalytics;
