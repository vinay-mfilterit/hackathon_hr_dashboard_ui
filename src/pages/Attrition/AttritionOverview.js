import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  LineChart, 
  Line 
} from 'recharts';

const AttritionOverview = () => {
  // KPI Cards Data
  const kpiCards = [
    {
      title: 'Overall Attrition %',
      value: '12.3%',
      subtitle: '+1.9% from previous year',
      change: '+1.9%',
      changeType: 'negative',
      icon: (
        <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
        </svg>
      ),
      bgColor: 'bg-red-50',
      textColor: 'text-red-600'
    },
    {
      title: 'Monthly Attrition %',
      value: '1.8%',
      subtitle: '–0.3% from last month',
      change: '–0.3%',
      changeType: 'positive',
      icon: (
        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      bgColor: 'bg-green-50',
      textColor: 'text-green-600'
    },
    {
      title: 'Headcount Start vs End',
      value: '1000 → 980',
      subtitle: 'Net change: -20 employees',
      change: '-20',
      changeType: 'negative',
      icon: (
        <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
        </svg>
      ),
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      title: 'High-Risk Drivers',
      value: '3',
      subtitle: 'Career Growth, Work-Life Balance, Management Style',
      change: 'Active',
      changeType: 'warning',
      icon: (
        <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
        </svg>
      ),
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600'
    }
  ];

  // Chart Data
  const attritionReasonsData = [
    { name: 'Career Growth', value: 35, color: '#3B82F6' },
    { name: 'Compensation', value: 25, color: '#10B981' },
    { name: 'Work Environment', value: 20, color: '#F59E0B' },
    { name: 'Relocation', value: 12, color: '#EF4444' },
    { name: 'Better Opportunity', value: 8, color: '#8B5CF6' }
  ];

  const buWiseAttritionData = [
    { name: 'BU1', attrition: 13, color: '#3B82F6' },
    { name: 'BU2', attrition: 11, color: '#10B981' },
    { name: 'BU3', attrition: 13, color: '#F59E0B' },
    { name: 'BU4', attrition: 15, color: '#EF4444' }
  ];

  const gradeWiseAttritionData = [
    { name: 'Junior', attrition: 18, color: '#3B82F6' },
    { name: 'Mid', attrition: 12, color: '#10B981' },
    { name: 'Senior', attrition: 10, color: '#F59E0B' },
    { name: 'Executive', attrition: 8, color: '#EF4444' }
  ];

  const monthlyTrendData = [
    { month: 'Jan', attrition: 1.2 },
    { month: 'Feb', attrition: 1.5 },
    { month: 'Mar', attrition: 1.8 },
    { month: 'Apr', attrition: 2.1 },
    { month: 'May', attrition: 1.9 },
    { month: 'Jun', attrition: 2.3 },
    { month: 'Jul', attrition: 1.7 },
    { month: 'Aug', attrition: 1.4 },
    { month: 'Sep', attrition: 1.6 },
    { month: 'Oct', attrition: 1.8 },
    { month: 'Nov', attrition: 1.5 },
    { month: 'Dec', attrition: 1.8 }
  ];

  const genderWiseAttritionData = [
    { name: 'Male', value: 60, color: '#3B82F6' },
    { name: 'Female', value: 40, color: '#EC4899' }
  ];

  const tenureWiseAttritionData = [
    { name: '<1 year', attrition: 5, color: '#3B82F6' },
    { name: '1–3 years', attrition: 18, color: '#10B981' },
    { name: '3–5 years', attrition: 12, color: '#F59E0B' },
    { name: '>5 years', attrition: 10, color: '#EF4444' }
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="text-center lg:text-left">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Attrition Overview</h1>
        <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
          Comprehensive analysis of employee attrition trends and patterns.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {kpiCards.map((card, index) => (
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
                    card.changeType === 'negative' ? 'text-red-600' : 
                    card.changeType === 'warning' ? 'text-orange-600' : 'text-gray-600'
                  }`}>
                    {card.change}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Attrition Reasons Pie Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Attrition Reasons</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={attritionReasonsData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {attritionReasonsData.map((entry, index) => (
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

        {/* BU-wise Attrition Bar Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">BU-wise Attrition</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={buWiseAttritionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }} 
              />
              <Bar dataKey="attrition" fill="#3B82F6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Second Row Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Grade-wise Attrition Horizontal Bar Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Grade-wise Attrition</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={gradeWiseAttritionData} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis type="number" stroke="#6B7280" />
              <YAxis dataKey="name" type="category" stroke="#6B7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }} 
              />
              <Bar dataKey="attrition" fill="#10B981" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Attrition Trend Line Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Monthly Attrition Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyTrendData}>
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
              <Line 
                type="monotone" 
                dataKey="attrition" 
                stroke="#EF4444" 
                strokeWidth={3} 
                dot={{ fill: '#EF4444', strokeWidth: 2, r: 4 }} 
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Third Row Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Gender-wise Attrition Donut Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Gender-wise Attrition</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={genderWiseAttritionData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {genderWiseAttritionData.map((entry, index) => (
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

        {/* Tenure-wise Attrition Bar Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Tenure-wise Attrition</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={tenureWiseAttritionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#6B7280" />
              <YAxis stroke="#6B7280" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px',
                  color: '#F9FAFB'
                }} 
              />
              <Bar dataKey="attrition" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AttritionOverview;
