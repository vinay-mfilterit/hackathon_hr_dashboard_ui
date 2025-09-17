import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { surveyApi } from '../../services/api';

const SurveyCreationModal = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null); // 'template' or 'scratch'
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const hasFetched = useRef(false);

  const fetchTemplates = async () => {
    if (hasFetched.current) return;
    hasFetched.current = true;

    try {
      setLoading(true);
      setError(null);
      
      const params = {
        title: 'all',
        description: 'all',
        search_term: ''
      };
      
      const response = await surveyApi.getTemplates(params);
      console.log('Templates API response:', response);
      
      // Handle different response formats
      let templatesList = [];
      if (response && response.templates) {
        templatesList = response.templates;
      } else if (Array.isArray(response)) {
        templatesList = response;
      } else {
        templatesList = [];
      }
      
      setTemplates(templatesList);
    } catch (err) {
      console.error('Error fetching templates:', err);
      // Handle different error types
      if (err.response && err.response.data && err.response.data.detail) {
        setError(err.response.data.detail);
      } else if (err.message) {
        setError(err.message);
      } else if (typeof err === 'string') {
        setError(err);
      } else {
        setError('Failed to fetch templates. Please check your network connection.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchTemplates();
    }
    return () => {
      hasFetched.current = false;
    };
  }, [isOpen]);

  const handleCreateFromScratch = () => {
    navigate('/surveys/create', { state: { fromTemplate: false } });
    onClose();
  };

  const handleUseTemplate = async (template) => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch full template data by ID
      console.log('🔍 Fetching template with ID:', template.doc_id);
      const fullTemplateData = await surveyApi.getTemplate(template.doc_id);
      console.log('📥 Full template data received:', fullTemplateData);
      console.log('📋 Template questions structure:', fullTemplateData?.questions);
      
      navigate('/surveys/create', { 
        state: { 
          fromTemplate: true, 
          templateData: fullTemplateData 
        } 
      });
      onClose();
    } catch (err) {
      console.error('Error fetching template details:', err);
      setError('Failed to load template details');
    } finally {
      setLoading(false);
    }
  };

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
    setSelectedOption('template');
  };

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
    if (option === 'scratch') {
      setSelectedTemplate(null);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      ></div>
      
      {/* Modal */}
      <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
        <div className="relative transform overflow-hidden rounded-lg bg-white dark:bg-gray-800 px-4 pb-4 pt-5 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-4xl sm:p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Create New Survey
              </h3>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Choose how you'd like to create your survey
              </p>
            </div>
            <button
              onClick={onClose}
              className="rounded-md bg-white dark:bg-gray-800 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Main Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Create from Scratch Option */}
            <div
              className={`relative cursor-pointer rounded-lg border-2 p-6 hover:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-200 ${
                selectedOption === 'scratch'
                  ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/10'
                  : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
              onClick={() => handleOptionSelect('scratch')}
            >
              <div className="text-center">
                <div className="text-6xl mb-4">🎨</div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Create from Scratch
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                  Start with a blank canvas and build your survey step by step with complete control
                </p>
                
                <div className="space-y-2 text-left">
                  <div className="flex items-center text-sm text-purple-600 dark:text-purple-400">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Complete Creative Control
                  </div>
                  <div className="flex items-center text-sm text-purple-600 dark:text-purple-400">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
                    </svg>
                    All Question Types Available
                  </div>
                  <div className="flex items-center text-sm text-purple-600 dark:text-purple-400">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Perfect for Unique Requirements
                  </div>
                </div>
              </div>
              
              {selectedOption === 'scratch' && (
                <div className="absolute top-3 right-3">
                  <div className="rounded-full bg-purple-500 p-1">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              )}
            </div>

            {/* Use Templates Option */}
            <div
              className={`relative cursor-pointer rounded-lg border-2 p-6 hover:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 ${
                selectedOption === 'template'
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/10'
                  : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
              onClick={() => handleOptionSelect('template')}
            >
              <div className="text-center">
                <div className="text-6xl mb-4">📝</div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Use Template
                </h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                  Start with pre-built templates and customize them to your needs
                </p>
                
                <div className="space-y-2 text-left">
                  <div className="flex items-center text-sm text-blue-600 dark:text-blue-400">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Save Time with Pre-built Questions
                  </div>
                  <div className="flex items-center text-sm text-blue-600 dark:text-blue-400">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Best Practice Templates
                  </div>
                  <div className="flex items-center text-sm text-blue-600 dark:text-blue-400">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a1 1 0 01-1-1V9a1 1 0 011-1h1a2 2 0 100-4H4a1 1 0 01-1-1V4a1 1 0 011-1h3a1 1 0 011 1v1z" />
                    </svg>
                    Fully Customizable
                  </div>
                </div>
              </div>
              
              {selectedOption === 'template' && (
                <div className="absolute top-3 right-3">
                  <div className="rounded-full bg-blue-500 p-1">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Templates Section - Show when template option is selected */}
          {selectedOption === 'template' && (
            <div className="border-t border-gray-200 dark:border-gray-600 pt-6">
              <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                Choose a Template
              </h4>
              
              {loading && (
                <div className="text-center py-8">
                  <svg className="animate-spin mx-auto h-8 w-8 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Loading templates...</p>
                </div>
              )}

              {error && (
                <div className="text-center py-8">
                  <svg className="mx-auto h-8 w-8 text-red-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
                </div>
              )}

              {!loading && !error && templates.length === 0 && (
                <div className="text-center py-8 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="text-4xl mb-2">📝</div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    No templates available yet. You can create your first template by building a survey from scratch.
                  </p>
                </div>
              )}

              {!loading && !error && templates.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
                  {templates.map((template) => (
                    <div
                      key={template.id || template._id}
                      className={`relative cursor-pointer rounded-lg border p-4 hover:border-blue-500 transition-all duration-200 ${
                        selectedTemplate?.id === template.id || selectedTemplate?._id === template._id
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/10'
                          : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800'
                      }`}
                      onClick={() => handleTemplateSelect(template)}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="text-lg">
                          {template.survey_type === 'engagement' ? '💼' :
                           template.survey_type === 'satisfaction' ? '😊' :
                           template.survey_type === 'feedback' ? '💬' :
                           template.survey_type === 'training' ? '📚' :
                           '📝'}
                        </div>
                        {template.survey_type && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">
                            {template.survey_type.charAt(0).toUpperCase() + template.survey_type.slice(1)}
                          </span>
                        )}
                      </div>
                      
                      <h5 className="font-medium text-gray-900 dark:text-white mb-1 line-clamp-1">
                        {template.title}
                      </h5>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">
                        {template.description}
                      </p>
                      
                      <div className="space-y-1">
                        {template.questions && template.questions.length > 0 && (
                          <div className="flex items-center text-xs text-gray-600 dark:text-gray-300">
                            <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {template.questions.length} Questions
                          </div>
                        )}
                        
                        <div className="flex items-center text-xs text-gray-600 dark:text-gray-300">
                          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                          </svg>
                          {template.is_anonymous ? 'Anonymous' : 'Named'}
                        </div>
                      </div>
                      
                      {(selectedTemplate?.id === template.id || selectedTemplate?._id === template._id) && (
                        <div className="absolute top-2 right-2">
                          <div className="rounded-full bg-blue-500 p-1">
                            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-gray-200 dark:border-gray-600">
            <button
              onClick={onClose}
              className="btn-secondary"
            >
              Cancel
            </button>
            
            {selectedOption === 'scratch' && (
              <button
                onClick={handleCreateFromScratch}
                className="btn-primary"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Create from Scratch
              </button>
            )}
            
            {selectedOption === 'template' && selectedTemplate && (
              <button
                onClick={() => handleUseTemplate(selectedTemplate)}
                className="btn-primary"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Use This Template
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SurveyCreationModal;
