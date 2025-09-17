import React, { useState } from 'react';

const AttritionAnalysis = () => {
  const [filters, setFilters] = useState({
    timePeriod: 'Month',
    location: 'All',
    department: 'All',
    grade: 'All',
    manager: 'All'
  });

  // Sample attrition records data
  const attritionRecords = [
    {
      employeeId: 'EMP001',
      name: 'John Smith',
      department: 'Engineering',
      manager: 'Sarah Johnson',
      exitReason: 'Career Growth',
      tenure: '2.5 years',
      exitDate: '2024-12-15',
      grade: 'Senior',
      location: 'New York'
    },
    {
      employeeId: 'EMP002',
      name: 'Emily Davis',
      department: 'Marketing',
      manager: 'Michael Brown',
      exitReason: 'Better Opportunity',
      tenure: '1.8 years',
      exitDate: '2024-12-10',
      grade: 'Mid',
      location: 'San Francisco'
    },
    {
      employeeId: 'EMP003',
      name: 'David Wilson',
      department: 'Sales',
      manager: 'Lisa Anderson',
      exitReason: 'Work-Life Balance',
      tenure: '3.2 years',
      exitDate: '2024-12-08',
      grade: 'Senior',
      location: 'Chicago'
    },
    {
      employeeId: 'EMP004',
      name: 'Maria Garcia',
      department: 'HR',
      manager: 'Robert Taylor',
      exitReason: 'Relocation',
      tenure: '4.1 years',
      exitDate: '2024-12-05',
      grade: 'Mid',
      location: 'Austin'
    },
    {
      employeeId: 'EMP005',
      name: 'James Lee',
      department: 'Engineering',
      manager: 'Sarah Johnson',
      exitReason: 'Compensation',
      tenure: '1.2 years',
      exitDate: '2024-12-03',
      grade: 'Junior',
      location: 'New York'
    },
    {
      employeeId: 'EMP006',
      name: 'Jennifer White',
      department: 'Finance',
      manager: 'Thomas Clark',
      exitReason: 'Management Style',
      tenure: '2.8 years',
      exitDate: '2024-11-28',
      grade: 'Senior',
      location: 'Boston'
    },
    {
      employeeId: 'EMP007',
      name: 'Christopher Moore',
      department: 'Operations',
      manager: 'Amanda Lewis',
      exitReason: 'Career Growth',
      tenure: '1.9 years',
      exitDate: '2024-11-25',
      grade: 'Mid',
      location: 'Seattle'
    },
    {
      employeeId: 'EMP008',
      name: 'Ashley Thompson',
      department: 'Marketing',
      manager: 'Michael Brown',
      exitReason: 'Work Environment',
      tenure: '2.3 years',
      exitDate: '2024-11-22',
      grade: 'Mid',
      location: 'San Francisco'
    },
    {
      employeeId: 'EMP009',
      name: 'Daniel Martinez',
      department: 'Sales',
      manager: 'Lisa Anderson',
      exitReason: 'Better Opportunity',
      tenure: '3.5 years',
      exitDate: '2024-11-20',
      grade: 'Senior',
      location: 'Chicago'
    },
    {
      employeeId: 'EMP010',
      name: 'Rachel Adams',
      department: 'Engineering',
      manager: 'Sarah Johnson',
      exitReason: 'Relocation',
      tenure: '2.1 years',
      exitDate: '2024-11-18',
      grade: 'Junior',
      location: 'New York'
    }
  ];

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }));
  };

  const filteredRecords = attritionRecords.filter(record => {
    if (filters.location !== 'All' && record.location !== filters.location) return false;
    if (filters.department !== 'All' && record.department !== filters.department) return false;
    if (filters.grade !== 'All' && record.grade !== filters.grade) return false;
    if (filters.manager !== 'All' && record.manager !== filters.manager) return false;
    return true;
  });

  const getExitReasonColor = (reason) => {
    const colors = {
      'Career Growth': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
      'Compensation': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
      'Work Environment': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
      'Relocation': 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
      'Better Opportunity': 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300',
      'Work-Life Balance': 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300',
      'Management Style': 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
    };
    return colors[reason] || 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300';
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="text-center lg:text-left">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Attrition Detailed Analysis</h1>
        <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
          Detailed analysis of employee attrition with advanced filtering and insights.
        </p>
      </div>

      {/* Filters Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-6">Filters</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {/* Time Period Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Time Period
            </label>
            <select
              value={filters.timePeriod}
              onChange={(e) => handleFilterChange('timePeriod', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="Month">Month</option>
              <option value="Quarter">Quarter</option>
              <option value="Year">Year</option>
            </select>
          </div>

          {/* Location Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Location
            </label>
            <select
              value={filters.location}
              onChange={(e) => handleFilterChange('location', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="All">All Locations</option>
              <option value="New York">New York</option>
              <option value="San Francisco">San Francisco</option>
              <option value="Chicago">Chicago</option>
              <option value="Austin">Austin</option>
              <option value="Boston">Boston</option>
              <option value="Seattle">Seattle</option>
            </select>
          </div>

          {/* Department/BU Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Department/BU
            </label>
            <select
              value={filters.department}
              onChange={(e) => handleFilterChange('department', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="All">All Departments</option>
              <option value="Engineering">Engineering</option>
              <option value="Marketing">Marketing</option>
              <option value="Sales">Sales</option>
              <option value="HR">HR</option>
              <option value="Finance">Finance</option>
              <option value="Operations">Operations</option>
            </select>
          </div>

          {/* Grade Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Grade
            </label>
            <select
              value={filters.grade}
              onChange={(e) => handleFilterChange('grade', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="All">All Grades</option>
              <option value="Junior">Junior</option>
              <option value="Mid">Mid</option>
              <option value="Senior">Senior</option>
              <option value="Executive">Executive</option>
            </select>
          </div>

          {/* Manager Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Manager
            </label>
            <select
              value={filters.manager}
              onChange={(e) => handleFilterChange('manager', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
            >
              <option value="All">All Managers</option>
              <option value="Sarah Johnson">Sarah Johnson</option>
              <option value="Michael Brown">Michael Brown</option>
              <option value="Lisa Anderson">Lisa Anderson</option>
              <option value="Robert Taylor">Robert Taylor</option>
              <option value="Thomas Clark">Thomas Clark</option>
              <option value="Amanda Lewis">Amanda Lewis</option>
            </select>
          </div>
        </div>

        {/* Filter Summary */}
        <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Showing <span className="font-semibold text-gray-900 dark:text-white">{filteredRecords.length}</span> attrition records
            {filters.location !== 'All' && ` in ${filters.location}`}
            {filters.department !== 'All' && ` from ${filters.department}`}
            {filters.grade !== 'All' && ` at ${filters.grade} level`}
            {filters.manager !== 'All' && ` under ${filters.manager}`}
          </p>
        </div>
      </div>

      {/* Attrition Records Table */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">Attrition Records</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Detailed view of employee attrition with exit reasons and tenure information
          </p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Employee ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Department
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Manager
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Exit Reason
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Tenure
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Exit Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Grade
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Location
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {filteredRecords.map((record, index) => (
                <tr key={index} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-150">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                    {record.employeeId}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                    {record.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {record.department}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {record.manager}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getExitReasonColor(record.exitReason)}`}>
                      {record.exitReason}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {record.tenure}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {new Date(record.exitDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {record.grade}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {record.location}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-700 dark:text-gray-300">
              Showing <span className="font-medium">{filteredRecords.length}</span> of <span className="font-medium">{attritionRecords.length}</span> results
            </div>
            <div className="flex items-center space-x-2">
              <button className="px-3 py-1 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors duration-150">
                Previous
              </button>
              <button className="px-3 py-1 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 border border-gray-300 dark:border-gray-600 rounded-md hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors duration-150">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Statistics */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 p-3 rounded-lg bg-red-50">
              <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Attrition</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">{filteredRecords.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 p-3 rounded-lg bg-blue-50">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Avg Tenure</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {filteredRecords.length > 0 
                  ? (filteredRecords.reduce((sum, record) => sum + parseFloat(record.tenure), 0) / filteredRecords.length).toFixed(1) + 'y'
                  : '0y'
                }
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 p-3 rounded-lg bg-green-50">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Top Reason</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {filteredRecords.length > 0 
                  ? Object.entries(
                      filteredRecords.reduce((acc, record) => {
                        acc[record.exitReason] = (acc[record.exitReason] || 0) + 1;
                        return acc;
                      }, {})
                    ).sort(([,a], [,b]) => b - a)[0]?.[0] || 'N/A'
                  : 'N/A'
                }
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 p-3 rounded-lg bg-purple-50">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Departments</p>
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {new Set(filteredRecords.map(record => record.department)).size}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttritionAnalysis;
