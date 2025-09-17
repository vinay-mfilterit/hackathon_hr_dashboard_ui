import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

const Dashboard = () => {
  // Combined data from all overview sections
  
  // Survey Data
  const surveyParticipationTrends = [
    { month: 'Jan', participants: 45, responses: 38, surveys: 8 },
    { month: 'Feb', participants: 52, responses: 44, surveys: 10 },
    { month: 'Mar', participants: 48, responses: 41, surveys: 9 },
    { month: 'Apr', participants: 61, responses: 55, surveys: 12 },
    { month: 'May', participants: 58, responses: 52, surveys: 11 },
    { month: 'Jun', participants: 67, responses: 61, surveys: 13 }
  ];

  const surveyStatusData = [
    { name: 'Completed', value: 24, color: '#10B981' },
    { name: 'Active', value: 8, color: '#3B82F6' },
    { name: 'Draft', value: 12, color: '#F59E0B' },
    { name: 'Closed', value: 6, color: '#6B7280' }
  ];

  // Event Data
  const eventAttendanceTrends = [
    { month: 'Jan', events: 8, attendees: 156, avgAttendance: 19.5 },
    { month: 'Feb', events: 12, attendees: 234, avgAttendance: 19.5 },
    { month: 'Mar', events: 10, attendees: 198, avgAttendance: 19.8 },
    { month: 'Apr', events: 15, attendees: 312, avgAttendance: 20.8 },
    { month: 'May', events: 18, attendees: 378, avgAttendance: 21.0 },
    { month: 'Jun', events: 14, attendees: 294, avgAttendance: 21.0 }
  ];

  const eventStatusData = [
    { name: 'Completed', value: 24, color: '#10B981' },
    { name: 'Upcoming', value: 8, color: '#3B82F6' },
    { name: 'Cancelled', value: 3, color: '#EF4444' },
    { name: 'Postponed', value: 2, color: '#F59E0B' }
  ];

  // Hiring Data
  const hiringPipelineData = [
    { name: 'Applied', value: 45, color: '#3B82F6' },
    { name: 'Shortlisted', value: 20, color: '#10B981' },
    { name: 'Interviewed', value: 15, color: '#F59E0B' },
    { name: 'Hired', value: 8, color: '#EF4444' }
  ];

  const jobStatusData = [
    { name: 'Active', value: 12, color: '#3B82F6' },
    { name: 'Closed', value: 8, color: '#6B7280' },
    { name: 'Draft', value: 5, color: '#F59E0B' },
    { name: 'Paused', value: 3, color: '#EF4444' }
  ];

  // Employee Data
  const employeeTrends = [
    { month: 'Jan', total: 145, new: 8, departed: 3 },
    { month: 'Feb', total: 150, new: 6, departed: 1 },
    { month: 'Mar', total: 152, new: 4, departed: 2 },
    { month: 'Apr', total: 158, new: 9, departed: 3 },
    { month: 'May', total: 162, new: 7, departed: 3 },
    { month: 'Jun', total: 165, new: 5, departed: 2 }
  ];

  // Combined Summary Cards
  const summaryCards = [
    {
      title: 'Total Employees',
      value: '165',
      subtitle: '+5 this month',
      change: '+3%',
      changeType: 'positive',
      icon: (
        <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
        </svg>
      ),
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      title: 'Total Surveys',
      value: '50',
      subtitle: '8 Active, 24 Completed',
      change: '+6%',
      changeType: 'positive',
      icon: (
        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      ),
      bgColor: 'bg-green-50',
      textColor: 'text-green-600'
    },
    {
      title: 'Total Events',
      value: '37',
      subtitle: '8 Upcoming, 24 Completed',
      change: '+15%',
      changeType: 'positive',
      icon: (
        <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600'
    },
    {
      title: 'Active Jobs',
      value: '12',
      subtitle: '45 Applications',
      change: '+2',
      changeType: 'positive',
      icon: (
        <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2V6" />
        </svg>
      ),
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600'
    }
  ];

  // Performance Metrics
  const performanceMetrics = [
    {
      title: 'Survey Response Rate',
      value: '89%',
      subtitle: 'Above industry average',
      change: '+5%',
      changeType: 'positive',
      icon: (
        <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    {
      title: 'Event Attendance',
      value: '20.3',
      subtitle: 'Average per event',
      change: '+1.2',
      changeType: 'positive',
      icon: (
        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      title: 'Hiring Success Rate',
      value: '18%',
      subtitle: 'Applications to hires',
      change: '+3%',
      changeType: 'positive',
      icon: (
        <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      title: 'Employee Satisfaction',
      value: '4.2/5',
      subtitle: 'Based on recent surveys',
      change: '+0.3',
      changeType: 'positive',
      icon: (
        <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      )
    }
  ];

  // Survey Summary Data
  const surveyResponseRates = [
    { survey: 'Employee Satisfaction Q4', responses: 89, total: 100, rate: 89, color: '#10B981', gradient: 'from-green-400 to-green-600' },
    { survey: 'Workplace Culture Assessment', responses: 76, total: 90, rate: 84, color: '#3B82F6', gradient: 'from-blue-400 to-blue-600' },
    { survey: 'Training Feedback Q4', responses: 45, total: 60, rate: 75, color: '#F59E0B', gradient: 'from-yellow-400 to-yellow-600' },
    { survey: 'Benefits Review 2024', responses: 92, total: 110, rate: 84, color: '#8B5CF6', gradient: 'from-purple-400 to-purple-600' },
    { survey: 'Performance Review Cycle', responses: 68, total: 85, rate: 80, color: '#EF4444', gradient: 'from-red-400 to-red-600' },
    { survey: 'Team Collaboration Survey', responses: 54, total: 70, rate: 77, color: '#06B6D4', gradient: 'from-cyan-400 to-cyan-600' },
    { survey: 'Remote Work Experience', responses: 42, total: 55, rate: 76, color: '#F97316', gradient: 'from-orange-400 to-orange-600' },
    { survey: 'Leadership Effectiveness', responses: 38, total: 50, rate: 76, color: '#84CC16', gradient: 'from-lime-400 to-lime-600' },
    { survey: 'Career Development Goals', responses: 35, total: 48, rate: 73, color: '#EC4899', gradient: 'from-pink-400 to-pink-600' },
    { survey: 'Work-Life Balance Check', responses: 29, total: 40, rate: 73, color: '#6366F1', gradient: 'from-indigo-400 to-indigo-600' }
  ];

  const surveyTypesData = [
    { name: 'Employee Satisfaction', value: 15, color: '#3B82F6' },
    { name: 'Performance Review', value: 12, color: '#10B981' },
    { name: 'Training Feedback', value: 8, color: '#F59E0B' },
    { name: 'Workplace Culture', value: 7, color: '#8B5CF6' },
    { name: 'Benefits Review', value: 5, color: '#EF4444' },
    { name: 'Other', value: 3, color: '#6B7280' }
  ];

  const surveyCompletionTrends = [
    { month: 'Jan', started: 45, completed: 38, completionRate: 84 },
    { month: 'Feb', started: 52, completed: 44, completionRate: 85 },
    { month: 'Mar', started: 48, completed: 41, completionRate: 85 },
    { month: 'Apr', started: 61, completed: 55, completionRate: 90 },
    { month: 'May', started: 58, completed: 52, completionRate: 90 },
    { month: 'Jun', started: 67, completed: 61, completionRate: 91 }
  ];

  const surveySatisfactionScores = [
    { category: 'Work Environment', score: 4.2, maxScore: 5, color: '#3B82F6' },
    { category: 'Management', score: 3.8, maxScore: 5, color: '#10B981' },
    { category: 'Benefits', score: 4.1, maxScore: 5, color: '#F59E0B' },
    { category: 'Career Growth', score: 3.6, maxScore: 5, color: '#8B5CF6' },
    { category: 'Work-Life Balance', score: 4.0, maxScore: 5, color: '#EF4444' },
    { category: 'Team Collaboration', score: 4.3, maxScore: 5, color: '#06B6D4' }
  ];

  const recentSurveys = [
    {
      title: 'Employee Satisfaction Q4',
      status: 'Completed',
      responses: 89,
      total: 100,
      completionDate: 'Dec 5, 2024',
      avgScore: 4.2,
      type: 'Employee Satisfaction',
      department: 'All Departments'
    },
    {
      title: 'Workplace Culture Assessment',
      status: 'Active',
      responses: 76,
      total: 90,
      completionDate: 'Dec 15, 2024',
      avgScore: 4.0,
      type: 'Workplace Culture',
      department: 'HR & Operations'
    },
    {
      title: 'Training Feedback Q4',
      status: 'Draft',
      responses: 0,
      total: 60,
      completionDate: 'Dec 20, 2024',
      avgScore: null,
      type: 'Training Feedback',
      department: 'Learning & Development'
    },
    {
      title: 'Benefits Review 2024',
      status: 'Completed',
      responses: 92,
      total: 110,
      completionDate: 'Nov 28, 2024',
      avgScore: 3.9,
      type: 'Benefits Review',
      department: 'All Departments'
    },
    {
      title: 'Remote Work Experience Survey',
      status: 'Active',
      responses: 42,
      total: 55,
      completionDate: 'Dec 18, 2024',
      avgScore: 3.8,
      type: 'Work Environment',
      department: 'Remote Teams'
    },
    {
      title: 'Leadership Effectiveness Review',
      status: 'Completed',
      responses: 38,
      total: 50,
      completionDate: 'Dec 1, 2024',
      avgScore: 4.1,
      type: 'Leadership',
      department: 'Management'
    },
    {
      title: 'Career Development Goals',
      status: 'Active',
      responses: 35,
      total: 48,
      completionDate: 'Dec 22, 2024',
      avgScore: 3.7,
      type: 'Career Development',
      department: 'All Departments'
    },
    {
      title: 'Work-Life Balance Check',
      status: 'Draft',
      responses: 0,
      total: 40,
      completionDate: 'Dec 25, 2024',
      avgScore: null,
      type: 'Wellness',
      department: 'All Departments'
    }
  ];

  // Recent Activity
  const recentActivity = [
    {
      type: 'survey',
      title: 'Employee Satisfaction Survey',
      description: 'Completed with 89% response rate',
      time: '2 hours ago',
      icon: (
        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
        </svg>
      )
    },
    {
      type: 'event',
      title: 'Team Building Workshop',
      description: '45 attendees registered for Dec 15',
      time: '4 hours ago',
      icon: (
        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      type: 'hiring',
      title: 'New Job Posted',
      description: 'Senior Developer position - 12 applications',
      time: '6 hours ago',
      icon: (
        <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2V6" />
        </svg>
      )
    },
    {
      type: 'employee',
      title: 'New Employee Onboarded',
      description: 'Sarah Johnson joined as Marketing Manager',
      time: '1 day ago',
      icon: (
        <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
        </svg>
      )
    }
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="text-center lg:text-left">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
        <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
          Comprehensive view of your HR operations and performance metrics.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {summaryCards.map((card, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow duration-200">
            <div className="flex items-center">
              <div className={`flex-shrink-0 p-3 rounded-lg ${card.bgColor}`}>
                {card.icon}
              </div>
              <div className="ml-4 flex-1">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{card.title}</p>
                <p className="text-3xl font-semibold text-gray-900 dark:text-white">{card.value}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{card.subtitle}</p>
                <div className="flex items-center mt-1">
                  <span className={`text-xs font-medium ${
                    card.changeType === 'positive' ? 'text-green-600' : 
                    card.changeType === 'negative' ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    {card.change}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Performance Metrics */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-6">Key Performance Indicators</h3>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {performanceMetrics.map((metric, index) => (
            <div key={index} className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                {metric.icon}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{metric.title}</p>
                <p className="text-2xl font-semibold text-gray-900 dark:text-white">{metric.value}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{metric.subtitle}</p>
                <div className="flex items-center mt-1">
                  <span className={`text-xs font-medium ${
                    metric.changeType === 'positive' ? 'text-green-600' : 
                    metric.changeType === 'negative' ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    {metric.change}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Survey Summary Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">Survey Summary</h3>
          <div className="flex items-center space-x-2">
            <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <span className="text-sm text-gray-500 dark:text-gray-400">Key Survey Metrics</span>
          </div>
        </div>

        {/* Survey Response Rates Chart */}
        <div className="mb-6">
          <h4 className="text-md font-medium text-gray-900 dark:text-white mb-4">Survey Response Rates</h4>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={surveyResponseRates} margin={{ top: 20, right: 40, left: 60, bottom: 100 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" strokeOpacity={0.3} />
              <XAxis 
                dataKey="survey" 
                stroke="#6B7280" 
                fontSize={11}
                tickLine={false}
                axisLine={true}
                axisLineColor="#E5E7EB"
                angle={-45}
                textAnchor="end"
                height={100}
                interval={0}
                tick={{ 
                  fill: '#374151', 
                  fontSize: 11,
                  textOverflow: 'ellipsis',
                  overflow: 'hidden',
                  whiteSpace: 'nowrap',
                  maxWidth: '80px',
                  cursor: 'pointer'
                }}
                tickMargin={10}
                tickFormatter={(value) => {
                  if (value.length > 12) {
                    return value.substring(0, 12) + '...';
                  }
                  return value;
                }}
                tickComponent={(props) => {
                  const { payload, x, y, textAnchor, verticalAnchor } = props;
                  const fullText = payload.value;
                  const displayText = fullText.length > 12 ? fullText.substring(0, 12) + '...' : fullText;
                  
                  return (
                    <g>
                      <text
                        x={x}
                        y={y}
                        textAnchor={textAnchor}
                        verticalAnchor={verticalAnchor}
                        fill="#374151"
                        fontSize="11"
                        transform={`rotate(-45, ${x}, ${y})`}
                        style={{ cursor: 'pointer' }}
                        onMouseEnter={(e) => {
                          if (fullText.length > 12) {
                            const tooltip = document.createElement('div');
                            tooltip.id = 'xaxis-tooltip';
                            tooltip.className = 'fixed z-50 bg-gray-900 text-white text-xs px-2 py-1 rounded shadow-lg pointer-events-none';
                            tooltip.textContent = fullText;
                            tooltip.style.left = `${e.clientX + 10}px`;
                            tooltip.style.top = `${e.clientY - 30}px`;
                            document.body.appendChild(tooltip);
                          }
                        }}
                        onMouseLeave={() => {
                          const tooltip = document.getElementById('xaxis-tooltip');
                          if (tooltip) {
                            tooltip.remove();
                          }
                        }}
                        onMouseMove={(e) => {
                          const tooltip = document.getElementById('xaxis-tooltip');
                          if (tooltip) {
                            tooltip.style.left = `${e.clientX + 10}px`;
                            tooltip.style.top = `${e.clientY - 30}px`;
                          }
                        }}
                      >
                        {displayText}
                      </text>
                    </g>
                  );
                }}
              />
              <YAxis 
                domain={[60, 100]}
                stroke="#6B7280" 
                fontSize={12}
                tickLine={true}
                axisLine={true}
                axisLineColor="#E5E7EB"
                tick={{ fill: '#374151', fontSize: 12 }}
                tickFormatter={(value) => `${value}%`}
                tickMargin={8}
                width={50}
              />
              <Tooltip 
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg p-4 min-w-[280px]">
                        <div className="flex items-center space-x-3 mb-3">
                          <div 
                            className="w-4 h-4 rounded-full shadow-sm"
                            style={{ backgroundColor: data.color }}
                          ></div>
                          <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{label}</h4>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600 dark:text-gray-400 text-sm">Response Rate:</span>
                            <span className="font-bold text-lg" style={{ color: data.color }}>{data.rate}%</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-600 dark:text-gray-400 text-sm">Responses:</span>
                            <span className="font-semibold text-gray-900 dark:text-white">{data.responses}/{data.total}</span>
                          </div>
                          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-3">
                            <div 
                              className="h-2 rounded-full transition-all duration-300"
                              style={{ 
                                width: `${data.rate}%`,
                                background: `linear-gradient(90deg, ${data.color}80, ${data.color})`
                              }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Line 
                type="monotone" 
                dataKey="rate" 
                stroke="#3B82F6" 
                strokeWidth={3}
                dot={false}
                activeDot={{ 
                  r: 6, 
                  stroke: '#3B82F6', 
                  strokeWidth: 2, 
                  fill: '#fff',
                  style: { filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }
                }}
                style={{
                  filter: 'drop-shadow(0 2px 4px rgba(59, 130, 246, 0.3))'
                }}
              />
              {/* Custom dots with colors */}
              {surveyResponseRates.map((entry, index) => (
                <Line
                  key={`dot-${index}`}
                  type="monotone"
                  dataKey="rate"
                  data={[entry]}
                  stroke="none"
                  dot={{
                    r: 8,
                    fill: entry.color,
                    stroke: '#fff',
                    strokeWidth: 2,
                    style: { 
                      filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))',
                      transition: 'all 0.2s ease-in-out'
                    }
                  }}
                  activeDot={{
                    r: 10,
                    fill: entry.color,
                    stroke: '#fff',
                    strokeWidth: 3,
                    style: { 
                      filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))',
                      transition: 'all 0.2s ease-in-out'
                    }
                  }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Surveys */}
        <div>
          <h4 className="text-md font-medium text-gray-900 dark:text-white mb-4">Recent Surveys</h4>
          <div className="space-y-3">
            {recentSurveys.map((survey, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-1">
                    <h5 className="text-sm font-medium text-gray-900 dark:text-white">{survey.title}</h5>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      survey.status === 'Completed' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' :
                      survey.status === 'Active' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' :
                      'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
                    }`}>
                      {survey.status}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">{survey.type}</span>
                  </div>
                  <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                    <span>{survey.responses}/{survey.total} responses</span>
                    <span>{survey.department}</span>
                    {survey.avgScore && <span>Avg Score: {survey.avgScore}/5</span>}
                    <span>Due: {survey.completionDate}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">
                    {Math.round((survey.responses / survey.total) * 100)}%
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Response Rate</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Survey Participation Trends */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Survey Participation Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={surveyParticipationTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }} 
              />
              <Bar dataKey="participants" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="responses" fill="#10B981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Event Attendance Trends */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Event Attendance Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={eventAttendanceTrends}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="month" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }} 
              />
              <Bar dataKey="events" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="attendees" fill="#06B6D4" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Status Distribution Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Survey Status Distribution */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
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
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }} 
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Hiring Pipeline */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Hiring Pipeline</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={hiringPipelineData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {hiringPipelineData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }} 
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Employee Growth Trend */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Employee Growth Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={employeeTrends}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="month" stroke="#6B7280" />
            <YAxis stroke="#6B7280" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1F2937', 
                border: '1px solid #374151',
                borderRadius: '8px',
                color: '#F9FAFB'
              }} 
            />
            <Line type="monotone" dataKey="total" stroke="#3B82F6" strokeWidth={3} dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }} />
            <Line type="monotone" dataKey="new" stroke="#10B981" strokeWidth={3} dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }} />
            <Line type="monotone" dataKey="departed" stroke="#EF4444" strokeWidth={3} dot={{ fill: '#EF4444', strokeWidth: 2, r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-6">Recent Activity</h3>
        <div className="space-y-5">
          {recentActivity.map((activity, index) => (
            <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex-shrink-0">
                {activity.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white">{activity.title}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{activity.description}</p>
              </div>
              <div className="flex-shrink-0">
                <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;