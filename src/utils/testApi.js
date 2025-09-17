// Test script to verify API integration
import { employeeApi } from '../services/api';

export const testEmployeeApi = async () => {
  console.log('Testing Employee API Integration...');
  
  try {
    // Test 1: Get all employees
    console.log('1. Testing GET /employees...');
    const employeesResponse = await employeeApi.getEmployees({ limit: 5 });
    console.log('✅ GET /employees successful:', employeesResponse);
    
    // Test 2: Get employees with filters
    console.log('2. Testing GET /employees with filters...');
    const filteredResponse = await employeeApi.getEmployees({
      limit: 3,
      status: 'active'
    });
    console.log('✅ GET /employees with filters successful:', filteredResponse);
    
    // Test 3: Get department stats
    console.log('3. Testing GET /employees/analytics/departments...');
    const deptStats = await employeeApi.getDepartmentStats();
    console.log('✅ GET /employees/analytics/departments successful:', deptStats);
    
    console.log('🎉 All API tests passed!');
    return true;
    
  } catch (error) {
    console.error('❌ API test failed:', error);
    console.error('Make sure your FastAPI server is running on http://localhost:8000');
    return false;
  }
};

// Auto-run test if this file is imported directly
if (typeof window !== 'undefined') {
  // Only run in browser environment
  window.testEmployeeApi = testEmployeeApi;
}
