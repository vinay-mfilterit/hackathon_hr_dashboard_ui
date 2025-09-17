// API service for making HTTP requests to FastAPI backend
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  // Generic request method
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const headers = {
      ...options.headers,
    };
    if (options.body !== undefined) {
      headers['Content-Type'] = 'application/json';
    }
    const config = { ...options, headers };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
      }

      if (response.status === 204) return true;
      const ct = response.headers.get('content-type');
      if (!ct || !ct.includes('application/json')) {
        const text = await response.text();
        return text ? text : true;
      }
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // GET request
  async get(endpoint, params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const url = queryString ? `${endpoint}?${queryString}` : endpoint;
    return this.request(url, { method: 'GET' });
  }

  // POST request
  async post(endpoint, data = {}) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // PUT request
  async put(endpoint, data = {}) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // DELETE request
  async delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  }
}

// Employee API methods
export const employeeApi = {
  // Get all employees with filters and pagination
  getEmployees: async (params = {}) => {
    const api = new ApiService();
    return api.get('/employees', params);
  },

  // Get single employee by ID
  getEmployee: async (employeeId) => {
    const api = new ApiService();
    return api.get(`/employees/${employeeId}`);
  },

  // Create new employee
  createEmployee: async (employeeData) => {
    const api = new ApiService();
    return api.post('/employees/create', employeeData);
  },

  // Update employee
  updateEmployee: async (employeeId, employeeData) => {
    const api = new ApiService();
    return api.put(`/employees/${employeeId}`, employeeData);
  },

  // Delete employee
  deleteEmployee: async (employeeId) => {
    const api = new ApiService();
    return api.delete(`/employees/${employeeId}`);
  },

  // Get employees by department
  getEmployeesByDepartment: async (department) => {
    const api = new ApiService();
    return api.get(`/employees/department/${department}`);
  },

  // Get employees by manager
  getEmployeesByManager: async (managerId) => {
    const api = new ApiService();
    return api.get(`/employees/manager/${managerId}`);
  },

  // Get department statistics
  getDepartmentStats: async () => {
    const api = new ApiService();
    return api.get('/employees/analytics/departments');
  },

  // Get employee analytics
  getEmployeeAnalytics: async () => {
    const api = new ApiService();
    return api.get('/employees/analytics/overview');
  },

  // Get all locations
  getLocations: async () => {
    const api = new ApiService();
    return api.get('/employees/locations/');
  },

  // Get all departments
  getDepartments: async () => {
    const api = new ApiService();
    return api.get('/employees/departments/');
  },

  // Get all roles
  getRoles: async () => {
    const api = new ApiService();
    return api.get('/employees/roles/');
  },

  // Get all employees for selection
  getAllEmployees: async () => {
    const api = new ApiService();
    return api.get('/employees/all/');
  },

  // Get employees summary with filters and pagination
  getEmployeesSummary: async (params = {}) => {
    const api = new ApiService();
    return api.post('/employees/employees_summary', params);
  }
};

// Survey API methods
export const surveyApi = {
  // Get all surveys with filters and pagination
  getSurveys: async (params = {}) => {
    const api = new ApiService();
    return api.get('/surveys', params);
  },

  // Get surveys summary with advanced filtering and pagination (recommended)
  getSurveysSummary: async (params = {}) => {
    const api = new ApiService();
    return api.post('/surveys/surveys_summary', params);
  },

  // Get single survey by ID
  getSurvey: async (surveyId) => {
    const api = new ApiService();
    return api.get(`/surveys/${surveyId}`);
  },

  // Create new survey
  createSurvey: async (surveyData) => {
    const api = new ApiService();
    return api.post('/surveys/create', surveyData);
  },

  // Update survey
  updateSurvey: async (surveyId, surveyData) => {
    const api = new ApiService();
    return api.put(`/surveys/${surveyId}`, surveyData);
  },

  // Delete survey
  deleteSurvey: async (surveyId) => {
    const api = new ApiService();
    return api.get(`/surveys/${surveyId}/delete`);
  },

  // Get survey analytics
  getSurveyAnalytics: async (surveyId) => {
    const api = new ApiService();
    return api.get(`/surveys/${surveyId}/analytics`);
  },

  // Get survey responses
  getSurveyResponses: async (surveyId) => {
    const api = new ApiService();
    return api.get(`/surveys/${surveyId}/responses`);
  },

  // Submit survey response
  submitSurveyResponse: async (surveyId, responseData) => {
    const api = new ApiService();
    return api.post(`/surveys/${surveyId}/responses`, responseData);
  },

  // Get survey templates
  getTemplates: async (params = {}) => {
    const api = new ApiService();
    return api.post('/surveys/templates', params);
  },

  // Get single template by ID
  getTemplate: async (templateId) => {
    const api = new ApiService();
    return api.get(`/surveys/templates/${templateId}`);
  },

  // Create new template
  createTemplate: async (templateData) => {
    const api = new ApiService();
    return api.post('/surveys/template/create', templateData);
  },

  // Update template
  updateTemplate: async (templateId, templateData) => {
    const api = new ApiService();
    return api.post('/surveys/template/update', { template_id: templateId, ...templateData });
  },

  // Delete template
  deleteTemplate: async (templateId) => {
    const api = new ApiService();
    return api.delete('/surveys/template/delete', { template_id: templateId });
  },

  // Get survey summary cards (overview stats)
  getSummaryCards: async (filters = {}) => {
    const api = new ApiService();
    return api.post('/surveys/summary_cards', filters);
  },

  // Get recent surveys performance
  getRecentSurveysPerformance: async (params = {}) => {
    const api = new ApiService();
    return api.post('/surveys/recent_surveys_performance', params);
  },

  // Get survey participation trends
  getSurveyParticipationTrends: async (params = {}) => {
    const api = new ApiService();
    return api.post('/surveys/survey_participation_trends', params);
  },

  // Activate survey
  activateSurvey: async (surveyId) => {
    const api = new ApiService();
    return api.post(`/surveys/${surveyId}/activate`);
  },

  // Deactivate survey
  deactivateSurvey: async (surveyId) => {
    const api = new ApiService();
    return api.post(`/surveys/${surveyId}/deactivate`);
  },

  // Get survey responses with pagination
  getSurveyResponsesPaginated: async (surveyId, skip = 0, limit = 20) => {
    const api = new ApiService();
    return api.get(`/surveys/${surveyId}/responses?skip=${skip}&limit=${limit}`);
  }
};

export default new ApiService();
