import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { employeeApi } from '../../services/api';

const EmployeeDetail = () => {
  const { id } = useParams();
  
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const hasFetched = useRef(false);

  // Fetch employee data from API
  useEffect(() => {
    const fetchEmployee = async () => {
      // Prevent duplicate calls in StrictMode
      if (hasFetched.current) return;
      hasFetched.current = true;
      
      try {
        setLoading(true);
        setError(null);
        console.log('Fetching employee with ID:', id); // Debug log
        const response = await employeeApi.getEmployee(id);
        
        // Check if employee data exists and has required fields
        if (!response.employee || Object.keys(response.employee).length === 0) {
          setError('Employee not found');
          setEmployee(null);
        } else {
          setEmployee(response.employee);
        }
      } catch (err) {
        setError(err.message || 'Failed to fetch employee details');
        console.error('Error fetching employee:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchEmployee();
    }

    // Reset flag when id changes
    return () => {
      hasFetched.current = false;
    };
  }, [id]);

  const getStatusBadge = (status) => {
    const statusClasses = {
      active: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400',
      inactive: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400',
      on_leave: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400',
      completed: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400',
      pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400',
      attending: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400',
      interviewing: 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400',
      unknown: 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
    };

    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusClasses[status] || statusClasses.active}`}>
        {status.charAt(0).toUpperCase() + status.slice(1).replace('_', ' ')}
      </span>
    );
  };

  // Loading state
  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Employee Details
            </h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Loading employee information...
            </p>
          </div>
        </div>
        <div className="text-center py-12">
          <svg className="animate-spin mx-auto h-12 w-12 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">Loading employee details...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Employee Details
            </h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Error loading employee information
            </p>
          </div>
          <Link
            to="/employees"
            className="btn-primary"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to List
          </Link>
        </div>
        <div className="text-center py-12">
          <svg className="mx-auto h-12 w-12 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          <p className="mt-4 text-lg text-gray-900 dark:text-white">Failed to load employee</p>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 btn-primary"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Not found state
  if (!employee) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Employee Details
            </h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Employee not found
            </p>
          </div>
          <Link
            to="/employees"
            className="btn-primary"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to List
          </Link>
        </div>
        <div className="text-center py-12">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <p className="mt-4 text-lg text-gray-900 dark:text-white">Employee not found</p>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">The employee you're looking for doesn't exist or has been removed.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Employee Details
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            View and manage employee information and assignments
          </p>
        </div>
        <div className="flex space-x-3">
          <Link
            to={`/employees/edit/${employee.employee_id}`}
            className="btn-secondary"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            Edit Employee
          </Link>
          <Link
            to="/employees"
            className="btn-primary"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to List
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Employee Profile Card */}
        <div className="lg:col-span-1">
          <div className="card">
            <div className="px-4 py-5 sm:p-6">
              <div className="text-center">
                {/* Avatar */}
                <div className="mx-auto h-24 w-24 rounded-full bg-primary-100 dark:bg-primary-900/20 flex items-center justify-center mb-4">
                  {employee?.avatar_url ? (
                    <img 
                      src={employee.avatar_url} 
                      alt={employee.employee_name || 'Employee'}
                      className="h-24 w-24 rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-2xl font-medium text-primary-600 dark:text-primary-400">
                      {employee?.employee_name ? employee.employee_name.split(' ').map(n => n[0]).join('').toUpperCase() : '??'}
                    </span>
                  )}
                </div>

                {/* Name and Role */}
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {employee?.employee_name || 'Unknown'}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                  {employee?.role || 'No role specified'}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                  {employee?.department || 'No department specified'}
                </p>

                {/* Status */}
                {getStatusBadge(employee?.status || 'unknown')}

                {/* Contact Info */}
                <div className="mt-6 space-y-3 text-left">
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                    <svg className="w-4 h-4 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    {employee?.email || 'No email provided'}
                  </div>
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                    <svg className="w-4 h-4 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    {employee?.phone || 'No phone provided'}
                  </div>
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                    <svg className="w-4 h-4 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {employee?.location || 'No location provided'}
                  </div>
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                    <svg className="w-4 h-4 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Joined: {employee?.joined_date ? new Date(employee.joined_date).toLocaleDateString() : 'N/A'}
                  </div>
                  {employee?.reporting_manager_id && (
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <svg className="w-4 h-4 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      Manager ID: {employee.reporting_manager_id}
                    </div>
                  )}
                  {employee?.employment_type && (
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <svg className="w-4 h-4 mr-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6" />
                      </svg>
                      Type: {employee.employment_type.charAt(0).toUpperCase() + employee.employment_type.slice(1).replace('_', ' ')}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Bio Section */}
          {employee?.bio && (
            <div className="card mt-6">
              <div className="px-4 py-5 sm:p-6">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">
                  Bio
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {employee.bio}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Additional Information */}
        <div className="lg:col-span-2 space-y-6">
          {/* Employee Details */}
          <div className="card">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                Employee Information
              </h3>
              
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Employee ID</dt>
                  <dd className="mt-1 text-sm text-gray-900 dark:text-white">{employee?.employee_id || 'N/A'}</dd>
                </div>
                
                <div>
                  <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Status</dt>
                  <dd className="mt-1">{getStatusBadge(employee?.status || 'unknown')}</dd>
                </div>
                
                <div>
                  <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Department</dt>
                  <dd className="mt-1 text-sm text-gray-900 dark:text-white">{employee?.department || 'N/A'}</dd>
                </div>
                
                <div>
                  <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Role</dt>
                  <dd className="mt-1 text-sm text-gray-900 dark:text-white">{employee?.role || 'N/A'}</dd>
                </div>
                
                <div>
                  <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Employment Type</dt>
                  <dd className="mt-1 text-sm text-gray-900 dark:text-white">
                    {employee?.employment_type ? employee.employment_type.charAt(0).toUpperCase() + employee.employment_type.slice(1).replace('_', ' ') : 'N/A'}
                  </dd>
                </div>
                
                <div>
                  <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Location</dt>
                  <dd className="mt-1 text-sm text-gray-900 dark:text-white">{employee?.location || 'N/A'}</dd>
                </div>
                
                <div>
                  <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Join Date</dt>
                  <dd className="mt-1 text-sm text-gray-900 dark:text-white">
                    {employee?.joined_date ? new Date(employee.joined_date).toLocaleDateString() : 'N/A'}
                  </dd>
                </div>
                
                <div>
                  <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Date of Birth</dt>
                  <dd className="mt-1 text-sm text-gray-900 dark:text-white">
                    {employee?.date_of_birth ? new Date(employee.date_of_birth).toLocaleDateString() : 'N/A'}
                  </dd>
                </div>
                
                {employee?.reporting_manager_id && (
                  <div>
                    <dt className="text-sm font-medium text-gray-500 dark:text-gray-400">Reporting Manager ID</dt>
                    <dd className="mt-1 text-sm text-gray-900 dark:text-white">{employee.reporting_manager_id}</dd>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Future: Assigned Surveys and Events */}
          <div className="card">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                Assignments
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 text-center py-8">
                No Survey and event assignments.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDetail;
