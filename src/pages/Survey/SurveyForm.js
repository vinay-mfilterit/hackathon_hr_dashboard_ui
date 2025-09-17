import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { surveyApi, employeeApi } from '../../services/api';

const SurveyForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const isEdit = Boolean(id);
  
  // Get template data from navigation state
  const { fromTemplate, templateData } = location.state || {};
  const isUsingTemplate = fromTemplate && templateData;
  
  // Debug logging for template data
  if (isUsingTemplate) {
    console.log('🎨 Using template:', templateData);
    console.log('📋 Template questions:', templateData?.questions);
    
    // 🧪 TEMPORARY: Add test questions with different types if template has none
    if (!templateData?.questions || templateData.questions.length === 0) {
      console.log('⚠️ No template questions found, adding test questions');
      templateData.questions = [
        { question: "What is your name?", type: "TEXT", required: "true" },
        { question: "Select your department", type: "MULTIPLE_CHOICE", options: ["Engineering", "HR"], required: "true" },
        { question: "Rate satisfaction", type: "LINEAR_SCALE", required: "true" },
        { question: "Comments", type: "PARAGRAPH", required: "false" }
      ];
    }
  }
  
  // Helper function to process template questions
  const processTemplateQuestions = (templateQuestions) => {
    console.log('🔍 Processing template questions:', templateQuestions);
    if (!templateQuestions || !Array.isArray(templateQuestions)) {
      console.log('❌ No questions or not an array');
      return [];
    }
    
    const processedQuestions = templateQuestions.map((question, index) => {
      console.log(`📝 Processing question ${index}:`, question);
      
      // Map different type field names and normalize type values
      let questionType = question.type || question.question_type || 'text';
      console.log(`🔍 Original type from template: "${question.type}", fallback: "${question.question_type}", final: "${questionType}"`);
      
      // Convert to lowercase for case-insensitive matching
      questionType = questionType.toLowerCase();
      
      // Normalize type values to match frontend expectations (case-insensitive)
      const typeMapping = {
        // Standard frontend types (exact matches)
        'multiple_choice': 'multiple_choice',
        'checkbox': 'checkbox',
        'dropdown': 'dropdown',
        'text': 'text',
        'paragraph': 'paragraph',
        'linear_scale': 'linear_scale',
        'rating': 'rating',
        'email': 'email',
        'phone': 'phone',
        'number': 'number',
        'url': 'url',
        'date': 'date',
        'time': 'time',
        'file_upload': 'file_upload',
        'yes_no': 'yes_no',
        
        // Common variations and aliases
        'short_answer': 'text',
        'long_answer': 'paragraph',
        'text_input': 'text',
        'textarea': 'paragraph',
        'radio': 'multiple_choice',
        'select': 'dropdown',
        'scale': 'linear_scale',
        'file': 'file_upload',
        'choice': 'multiple_choice',
        'multi_choice': 'multiple_choice',
        'select_one': 'multiple_choice',
        'select_multiple': 'checkbox',
        'checkboxes': 'checkbox',
        'check_boxes': 'checkbox',
        'drop_down': 'dropdown',
        'stars': 'rating',
        'star_rating': 'rating',
        'likert': 'linear_scale',
        'scale_1_5': 'linear_scale',
        'boolean': 'yes_no',
        'true_false': 'yes_no'
      };
      
      questionType = typeMapping[questionType] || questionType;
      console.log(`🔄 Type mapping: ${question.type || question.question_type} → ${questionType}`);
      
      const processed = {
        id: question.id || index + 1,
        type: questionType,
        question: question.question || question.text || '',
        options: question.options || [],
        required: question.required === 'true' || question.required === true || false,
        description: question.description || ''
      };
      console.log(`✅ Processed question ${index}:`, processed);
      return processed;
    });
    
    console.log('🎯 All processed questions:', processedQuestions);
    return processedQuestions;
  };
  
  // Helper function to create automatic questions for non-anonymous surveys
  const createAutomaticQuestions = () => [
    {
      id: 'auto_email',
      type: 'email',
      question: "Employee's work email",
      options: [],
      required: true,
      description: 'Please provide your work email address',
      isAutomatic: true
    },
    {
      id: 'auto_work_id',
      type: 'text',
      question: 'Employee work ID',
      options: [],
      required: true,
      description: 'Please provide your employee work ID',
      isAutomatic: true
    }
  ];

  // Initialize form data with template data if available
  const initializeFormData = () => {
    if (isUsingTemplate) {
      const templateQuestions = processTemplateQuestions(templateData.questions || []);
      const isTemplateAnonymous = templateData.is_anonymous || false;
      
      // Build questions array based on template anonymity setting
      let questionsArray = [];
      if (!isTemplateAnonymous) {
        questionsArray = [...createAutomaticQuestions(), ...templateQuestions];
      } else {
        questionsArray = templateQuestions.length > 0 ? templateQuestions : [{
          id: 1,
          type: 'text',
          question: '',
          options: [],
          required: false
        }];
      }
      
      return {
        title: templateData.title || '',
        description: templateData.description || '',
        questions: questionsArray,
        distributionType: templateData.distributionType || 'entire_organization',
        distribution_values: templateData.distribution_values || [],
        is_anonymous: isTemplateAnonymous
      };
    } else {
      // Default form data for new surveys
      return {
        title: '',
        description: '',
        questions: [
          ...createAutomaticQuestions(),
          {
            id: 1,
            type: 'text',
            question: '',
            options: [],
            required: false
          }
        ],
        distributionType: 'entire_organization',
        distribution_values: [],
        is_anonymous: false
      };
    }
  };

  const [formData, setFormData] = useState(initializeFormData());

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [showQuestionTypes, setShowQuestionTypes] = useState(false);
  
  // Dynamic data states
  const [locations, setLocations] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [roles, setRoles] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loadingData, setLoadingData] = useState(true);

  const questionTypes = [
    { value: 'text', label: 'Short Answer', icon: '📝', description: 'A single line of text' },
    { value: 'paragraph', label: 'Paragraph', icon: '📄', description: 'A longer text response' },
    { value: 'multiple_choice', label: 'Multiple Choice', icon: '🔘', description: 'Choose one option from a list' },
    { value: 'checkbox', label: 'Checkboxes', icon: '☑️', description: 'Choose multiple options from a list' },
    { value: 'dropdown', label: 'Dropdown', icon: '📋', description: 'Choose one option from a dropdown' },
    { value: 'linear_scale', label: 'Linear Scale', icon: '📊', description: 'Rate on a scale (e.g., 1-5)' },
    { value: 'date', label: 'Date', icon: '📅', description: 'Date picker' },
    { value: 'time', label: 'Time', icon: '🕐', description: 'Time picker' },
    { value: 'email', label: 'Email', icon: '📧', description: 'Email address input' },
    { value: 'phone', label: 'Phone Number', icon: '📞', description: 'Phone number input' },
    { value: 'number', label: 'Number', icon: '🔢', description: 'Numeric input' },
    { value: 'url', label: 'URL', icon: '🔗', description: 'Website URL input' },
    { value: 'file_upload', label: 'File Upload', icon: '📎', description: 'Upload a file' },
    { value: 'yes_no', label: 'Yes/No', icon: '✅', description: 'Simple yes or no question' },
    { value: 'rating', label: 'Star Rating', icon: '⭐', description: 'Rate with stars (1-5)' }
  ];

  const distributionTypes = [
    { value: 'entire_organization', label: 'Entire Organization' },
    { value: 'by_location', label: 'By Location' },
    { value: 'by_department', label: 'By Team/Department' },
    { value: 'by_position', label: 'By Position/Role' }
  ];

  // Fetch data from APIs
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoadingData(true);
        
        // Fetch all data in parallel
        const [locationsResponse, departmentsResponse, rolesResponse, employeesResponse] = await Promise.all([
          employeeApi.getLocations(),
          employeeApi.getDepartments(),
          employeeApi.getRoles(),
          employeeApi.getAllEmployees()
        ]);
        
        setLocations(locationsResponse.locations || []);
        setDepartments(departmentsResponse.departments || []);
        setRoles(rolesResponse.roles || []);
        setEmployees(employeesResponse.employees || []);
        
      } catch (error) {
        console.error('Failed to fetch survey data:', error);
        // Set fallback data in case of error
        setLocations(['San Francisco, CA', 'New York, NY', 'Remote']);
        setDepartments(['Engineering', 'HR', 'Marketing']);
        setRoles(['Manager', 'Developer', 'Designer']);
        setEmployees([]);
      } finally {
        setLoadingData(false);
      }
    };

    fetchData();
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleDistributionTypeChange = (e) => {
    const newType = e.target.value;
    setFormData({
      ...formData,
      distributionType: newType,
      distribution_values: []
    });
  };

  const handleDistributionChange = (value) => {
    setFormData({
      ...formData,
      distribution_values: formData.distribution_values.includes(value)
        ? formData.distribution_values.filter(d => d !== value)
        : [...formData.distribution_values, value]
    });
  };

  const handleAnonymousToggle = (isAnonymous) => {
    const automaticQuestions = createAutomaticQuestions();
    
    if (isAnonymous) {
      // When enabling anonymous mode, remove automatic questions
      const filteredQuestions = formData.questions.filter(q => !q.isAutomatic);
      setFormData({
        ...formData,
        is_anonymous: true,
        questions: filteredQuestions.length > 0 ? filteredQuestions : [
          {
            id: Math.max(...formData.questions.map(q => typeof q.id === 'number' ? q.id : 0)) + 1,
            type: 'text',
            question: '',
            options: [],
            required: false
          }
        ]
      });
    } else {
      // When disabling anonymous mode, add automatic questions at the beginning
      const userQuestions = formData.questions.filter(q => !q.isAutomatic);
      setFormData({
        ...formData,
        is_anonymous: false,
        questions: [...automaticQuestions, ...userQuestions]
      });
    }
  };

  const getEmployeeCount = () => {
    switch (formData.distributionType) {
      case 'entire_organization':
        return employees.length;
      case 'by_location':
        return employees.filter(emp => 
          formData.distribution_values.some(loc => 
            emp.department === 'Engineering' && loc === 'San Francisco, CA' ||
            emp.department === 'HR' && loc === 'New York, NY' ||
            emp.department === 'Marketing' && loc === 'Chicago, IL' ||
            emp.department === 'Sales' && loc === 'Austin, TX' ||
            emp.department === 'Finance' && loc === 'Seattle, WA' ||
            emp.department === 'Design' && loc === 'Boston, MA' ||
            emp.department === 'Operations' && loc === 'Remote'
          )
        ).length;
      case 'by_department':
        return employees.filter(emp => 
          formData.distribution_values.includes(emp.department)
        ).length;
      case 'by_position':
        return employees.filter(emp => 
          formData.distribution_values.includes(emp.role)
        ).length;
      default:
        return 0;
    }
  };

  const handleQuestionChange = (questionId, field, value) => {
    console.log(`🔄 Question change - ID: ${questionId}, Field: ${field}, Value: ${value}`);
    console.log('🏗️ Current formData.questions before update:', formData.questions);
    const updatedQuestions = formData.questions.map(q =>
      q.id === questionId ? { ...q, [field]: value } : q
    );
    console.log('📝 Updated questions after mapping:', updatedQuestions);
    setFormData({
      ...formData,
      questions: updatedQuestions
    });
  };

  const addQuestion = (type = 'text') => {
    // Get the highest numeric ID, excluding string IDs like 'auto_email'
    const numericIds = formData.questions.map(q => typeof q.id === 'number' ? q.id : 0);
    const maxId = numericIds.length > 0 ? Math.max(...numericIds) : 0;
    console.log(`➕ Adding question: existing IDs: ${formData.questions.map(q => q.id)}, numeric IDs: ${numericIds}, new ID: ${maxId + 1}`);
    const newQuestion = {
      id: maxId + 1,
      type: type,
      question: '',
      options: type === 'multiple_choice' || type === 'checkbox' || type === 'dropdown' ? [''] : [],
      required: false,
      description: '',
      min: type === 'number' ? 0 : undefined,
      max: type === 'number' ? 100 : undefined,
      scale_min: type === 'linear_scale' ? 1 : undefined,
      scale_max: type === 'linear_scale' ? 5 : undefined,
      scale_min_label: type === 'linear_scale' ? 'Poor' : undefined,
      scale_max_label: type === 'linear_scale' ? 'Excellent' : undefined,
      file_types: type === 'file_upload' ? ['pdf', 'doc', 'docx', 'jpg', 'png'] : undefined,
      max_file_size: type === 'file_upload' ? 10 : undefined // MB
    };
    setFormData({
      ...formData,
      questions: [...formData.questions, newQuestion]
    });
  };

  const removeQuestion = (questionId) => {
    // Prevent deletion of automatic questions when anonymous mode is disabled
    const questionToRemove = formData.questions.find(q => q.id === questionId);
    if (questionToRemove && questionToRemove.isAutomatic && !formData.is_anonymous) {
      alert('This question is required for non-anonymous surveys and cannot be deleted.');
      return;
    }
    
    if (formData.questions.length > 1) {
      setFormData({
        ...formData,
        questions: formData.questions.filter(q => q.id !== questionId)
      });
    }
  };

  const duplicateQuestion = (questionId) => {
    const questionToDuplicate = formData.questions.find(q => q.id === questionId);
    if (questionToDuplicate) {
      // Get the highest numeric ID, excluding string IDs like 'auto_email'
      const numericIds = formData.questions.map(q => typeof q.id === 'number' ? q.id : 0);
      const maxId = numericIds.length > 0 ? Math.max(...numericIds) : 0;
      const duplicatedQuestion = {
        ...questionToDuplicate,
        id: maxId + 1,
        question: questionToDuplicate.question + ' (Copy)'
      };
      const questionIndex = formData.questions.findIndex(q => q.id === questionId);
      const newQuestions = [...formData.questions];
      newQuestions.splice(questionIndex + 1, 0, duplicatedQuestion);
      setFormData({
        ...formData,
        questions: newQuestions
      });
    }
  };

  const moveQuestion = (questionId, direction) => {
    const currentIndex = formData.questions.findIndex(q => q.id === questionId);
    const questionToMove = formData.questions[currentIndex];
    const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    
    // Prevent moving automatic questions away from the beginning when anonymous is disabled
    if (questionToMove && questionToMove.isAutomatic && !formData.is_anonymous) {
      if (direction === 'down' && currentIndex < 1) {
        alert('Automatic questions must remain at the beginning of the survey.');
        return;
      }
      if (direction === 'up' && currentIndex === 0) {
        return; // Already at the top
      }
    }
    
    if (newIndex >= 0 && newIndex < formData.questions.length) {
      const newQuestions = [...formData.questions];
      [newQuestions[currentIndex], newQuestions[newIndex]] = [newQuestions[newIndex], newQuestions[currentIndex]];
      setFormData({
        ...formData,
        questions: newQuestions
      });
    }
  };


  const addOption = (questionId) => {
    setFormData({
      ...formData,
      questions: formData.questions.map(q =>
        q.id === questionId
          ? { ...q, options: [...q.options, ''] }
          : q
      )
    });
  };

  const updateOption = (questionId, optionIndex, value) => {
    setFormData({
      ...formData,
      questions: formData.questions.map(q =>
        q.id === questionId
          ? {
              ...q,
              options: q.options.map((opt, idx) =>
                idx === optionIndex ? value : opt
              )
            }
          : q
      )
    });
  };

  const removeOption = (questionId, optionIndex) => {
    setFormData({
      ...formData,
      questions: formData.questions.map(q =>
        q.id === questionId
          ? {
              ...q,
              options: q.options.filter((_, idx) => idx !== optionIndex)
            }
          : q
      )
    });
  };

  const handleSubmit = async (e, action = 'save') => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Prepare the survey data for API
      const surveyData = {
        title: formData.title,
        description: formData.description,
        survey_type: 'custom',
        questions: formData.questions.map(q => {
          console.log(`📤 Mapping question ${q.id}: type="${q.type}", question="${q.question}"`);
          return {
            type: q.type,
            question: q.question,
            required: q.required,
            description: q.description,
            options: q.options && q.options.length > 0 ? q.options.filter(opt => opt.trim() !== '') : undefined,
            min: q.min,
            max: q.max,
            scale_min: q.scale_min,
            scale_max: q.scale_max,
            scale_min_label: q.scale_min_label,
            scale_max_label: q.scale_max_label,
            file_types: q.file_types,
            max_file_size: q.max_file_size
          };
        }),
        // Send distribution_type as the key name and distribution_values as the values
        distribution_type: formData.distributionType === 'by_department' ? 'department' : 
                          formData.distributionType === 'by_location' ? 'location' : 
                          formData.distributionType === 'by_position' ? 'role' : 
                          formData.distributionType,
        distribution_values: formData.distribution_values,
        start_date: formData.startDate ? new Date(formData.startDate).toISOString() : undefined,
        end_date: formData.endDate ? new Date(formData.endDate).toISOString() : undefined,
        is_anonymous: formData.is_anonymous,
        status: action === 'publish' ? 'active' : 'draft'
      };

      console.log('Submitting survey data:', surveyData);

      if (isEdit) {
        await surveyApi.updateSurvey(id, surveyData);
      } else {
        await surveyApi.createSurvey(surveyData);
      }

      alert(`Survey ${action === 'publish' ? 'published' : 'saved'} successfully!`);
      navigate('/surveys');
    } catch (error) {
      console.error('Error saving survey:', error);
      alert(`Failed to ${action === 'publish' ? 'publish' : 'save'} survey: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderQuestionOptions = (question) => {
    const needsOptions = ['multiple_choice', 'checkbox', 'dropdown'];
    const needsScale = ['linear_scale', 'rating'];
    const needsMinMax = ['number'];
    const needsFileSettings = ['file_upload'];

        return (
      <div className="space-y-4">
        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Description (Optional)
          </label>
          <textarea
            value={question.description || ''}
            onChange={(e) => {
              console.log(`📝 Description change - ID: ${question.id}, New value: "${e.target.value}"`);
              handleQuestionChange(question.id, 'description', e.target.value);
            }}
            className="input-field"
            rows={2}
            placeholder="Add a description or help text for this question"
          />
        </div>


        {/* Options for multiple choice, checkbox, dropdown */}
        {needsOptions.includes(question.type) && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Options
            </label>
            <div className="space-y-2">
              {question.options.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={option}
                    onChange={(e) => updateOption(question.id, index, e.target.value)}
                    className="input-field flex-1"
                    placeholder={`Option ${index + 1}`}
                  />
                  {question.options.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeOption(question.id, index)}
                      className="text-red-500 hover:text-red-700"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => addOption(question.id)}
                className="text-primary-600 hover:text-primary-800 text-sm"
              >
                + Add Option
              </button>
            </div>
          </div>
        )}

        {/* Scale settings for linear scale and rating */}
        {needsScale.includes(question.type) && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Minimum Value
              </label>
              <input
                type="number"
                value={question.scale_min || 1}
                onChange={(e) => handleQuestionChange(question.id, 'scale_min', parseInt(e.target.value))}
                className="input-field"
                min="0"
                max="10"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Maximum Value
              </label>
              <input
                type="number"
                value={question.scale_max || 5}
                onChange={(e) => handleQuestionChange(question.id, 'scale_max', parseInt(e.target.value))}
                className="input-field"
                min="2"
                max="10"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Minimum Label
              </label>
              <input
                type="text"
                value={question.scale_min_label || ''}
                onChange={(e) => handleQuestionChange(question.id, 'scale_min_label', e.target.value)}
                className="input-field"
                placeholder="e.g., Poor, Disagree"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Maximum Label
              </label>
              <input
                type="text"
                value={question.scale_max_label || ''}
                onChange={(e) => handleQuestionChange(question.id, 'scale_max_label', e.target.value)}
                className="input-field"
                placeholder="e.g., Excellent, Agree"
              />
            </div>
          </div>
        )}

        {/* Min/Max for number */}
        {needsMinMax.includes(question.type) && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Minimum Value
              </label>
              <input
                type="number"
                value={question.min || ''}
                onChange={(e) => handleQuestionChange(question.id, 'min', e.target.value ? parseInt(e.target.value) : undefined)}
                className="input-field"
                placeholder="No minimum"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Maximum Value
              </label>
              <input
                type="number"
                value={question.max || ''}
                onChange={(e) => handleQuestionChange(question.id, 'max', e.target.value ? parseInt(e.target.value) : undefined)}
                className="input-field"
                placeholder="No maximum"
              />
            </div>
          </div>
        )}

        {/* File upload settings */}
        {needsFileSettings.includes(question.type) && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Allowed File Types
              </label>
              <div className="flex flex-wrap gap-2">
                {['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png', 'gif', 'txt', 'csv', 'xlsx'].map(type => (
                  <label key={type} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={question.file_types?.includes(type) || false}
                      onChange={(e) => {
                        const currentTypes = question.file_types || [];
                        const newTypes = e.target.checked
                          ? [...currentTypes, type]
                          : currentTypes.filter(t => t !== type);
                        handleQuestionChange(question.id, 'file_types', newTypes);
                      }}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">{type.toUpperCase()}</span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Maximum File Size (MB)
              </label>
              <input
                type="number"
                value={question.max_file_size || 10}
                onChange={(e) => handleQuestionChange(question.id, 'max_file_size', parseInt(e.target.value))}
                className="input-field"
                min="1"
                max="100"
              />
            </div>
          </div>
        )}


      </div>
    );
  };

  const renderPreviewQuestion = (question) => {
    const commonLabel = (
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {question.question}
              {question.required && <span className="text-red-500 ml-1">*</span>}
        {question.description && (
          <p className="text-xs text-gray-500 mt-1">{question.description}</p>
        )}
            </label>
    );

    switch (question.type) {
      case 'text':
        return (
          <div key={question.id} className="mb-6">
            {commonLabel}
            <input
              type="text"
              placeholder="Enter your answer..."
              className="input-field"
              disabled
            />
          </div>
        );
      
      case 'paragraph':
        return (
          <div key={question.id} className="mb-6">
            {commonLabel}
            <textarea
              rows={3}
              placeholder="Enter your answer..."
              className="input-field"
              disabled
            />
          </div>
        );

      case 'email':
        return (
          <div key={question.id} className="mb-6">
            {commonLabel}
            <input
              type="email"
              placeholder="Enter your email address..."
              className="input-field"
              disabled
            />
          </div>
        );

      case 'phone':
        return (
          <div key={question.id} className="mb-6">
            {commonLabel}
            <input
              type="tel"
              placeholder="Enter your phone number..."
              className="input-field"
              disabled
            />
          </div>
        );

      case 'number':
        return (
          <div key={question.id} className="mb-6">
            {commonLabel}
            <input
              type="number"
              placeholder="Enter a number..."
              className="input-field"
              disabled
            />
          </div>
        );

      case 'url':
        return (
          <div key={question.id} className="mb-6">
            {commonLabel}
            <input
              type="url"
              placeholder="Enter a URL..."
              className="input-field"
              disabled
            />
          </div>
        );

      case 'date':
        return (
          <div key={question.id} className="mb-6">
            {commonLabel}
            <input
              type="date"
              className="input-field"
              disabled
            />
          </div>
        );

      case 'time':
        return (
          <div key={question.id} className="mb-6">
            {commonLabel}
            <input
              type="time"
              className="input-field"
              disabled
            />
          </div>
        );
      
      case 'multiple_choice':
        return (
          <div key={question.id} className="mb-6">
            {commonLabel}
            <div className="space-y-2">
              {question.options && question.options.map((option, index) => (
                <label key={index} className="flex items-center">
                  <input
                    type="radio"
                    name={`question_${question.id}`}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                    disabled
                  />
                  <span className="ml-2 text-sm text-gray-700">{option}</span>
                </label>
              ))}
            </div>
          </div>
        );
      
      case 'checkbox':
        return (
          <div key={question.id} className="mb-6">
            {commonLabel}
            <div className="space-y-2">
              {question.options && question.options.map((option, index) => (
                <label key={index} className="flex items-center">
                  <input
                    type="checkbox"
                    name={`question_${question.id}_${index}`}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    disabled
                  />
                  <span className="ml-2 text-sm text-gray-700">{option}</span>
            </label>
              ))}
            </div>
          </div>
        );

      case 'dropdown':
        return (
          <div key={question.id} className="mb-6">
            {commonLabel}
            <select className="input-field" disabled>
              <option value="">Select an option...</option>
              {question.options && question.options.map((option, index) => (
                <option key={index} value={option}>{option}</option>
              ))}
            </select>
          </div>
        );

      case 'linear_scale':
        return (
          <div key={question.id} className="mb-6">
            {commonLabel}
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-500">
                <span>{question.scale_min_label || 'Poor'}</span>
                <span>{question.scale_max_label || 'Excellent'}</span>
              </div>
              <div className="flex space-x-2">
                {Array.from({ length: (question.scale_max || 5) - (question.scale_min || 1) + 1 }, (_, i) => {
                  const value = (question.scale_min || 1) + i;
                  return (
                    <label key={value} className="flex items-center">
                      <input
                        type="radio"
                        name={`question_${question.id}`}
                        value={value}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                        disabled
                      />
                      <span className="ml-1 text-sm text-gray-700">{value}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        );

      case 'rating':
        return (
          <div key={question.id} className="mb-6">
            {commonLabel}
            <div className="flex space-x-2">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  type="button"
                  className="w-8 h-8 rounded-full border border-gray-300 bg-white text-gray-400 hover:bg-gray-50"
                  disabled
                >
                  ⭐
                </button>
              ))}
            </div>
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Poor</span>
              <span>Excellent</span>
            </div>
          </div>
        );
      
      case 'yes_no':
        return (
          <div key={question.id} className="mb-6">
            {commonLabel}
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="radio"
                  name={`question_${question.id}`}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                  disabled
                />
                <span className="ml-2 text-sm text-gray-700">Yes</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  name={`question_${question.id}`}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                  disabled
                />
                <span className="ml-2 text-sm text-gray-700">No</span>
              </label>
            </div>
          </div>
        );
      
      case 'file_upload':
      return (
          <div key={question.id} className="mb-6">
            {commonLabel}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Click to upload or drag and drop</p>
              <p className="text-xs text-gray-500">
                {question.file_types && question.file_types.length > 0 && (
                  <>Allowed: {question.file_types.join(', ').toUpperCase()}</>
                )}
                {question.max_file_size && ` (Max ${question.max_file_size}MB)`}
              </p>
            </div>
          </div>
        );


      default:
        return (
          <div key={question.id} className="mb-6">
            {commonLabel}
            <div className="text-sm text-gray-500">Preview not available for this question type</div>
        </div>
      );
    }
  };


  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {isEdit ? 'Edit Survey' : isUsingTemplate ? 'Create Survey from Template' : 'Create New Survey'}
          </h1>
          {isUsingTemplate && (
            <div className="mt-2 flex items-center">
              <svg className="w-4 h-4 text-blue-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                Using template: {templateData?.title || 'Template'}
              </span>
            </div>
          )}
          <p className="mt-1 text-sm text-gray-500">
            {isEdit ? 'Update your survey details and questions' : 'Design your survey with custom questions'}
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={() => setShowPreview(!showPreview)}
            className={`btn-secondary ${showPreview ? 'bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300' : ''}`}
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            {showPreview ? 'Hide Preview' : 'Show Preview'}
          </button>
        </div>
      </div>

      {/* Main Content - Side by Side Layout */}
      <div className={`${showPreview ? 'grid grid-cols-1 lg:grid-cols-2 gap-6' : 'block'}`}>
        {/* Left Column - Form */}
        <div className={`${showPreview ? 'order-1' : ''}`}>
          <form onSubmit={(e) => handleSubmit(e, 'save')} className="space-y-6">
        {/* Survey Settings */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Survey Settings</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div>
                <h4 className="text-sm font-medium text-gray-900 dark:text-white">Anonymous Survey</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {formData.is_anonymous 
                    ? "Responses will be anonymous - respondent identities will not be collected"
                    : "Responses will include respondent information - identities will be collected"
                  }
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.is_anonymous}
                  onChange={(e) => handleAnonymousToggle(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 dark:peer-focus:ring-primary-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary-600"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Basic Information */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Basic Information</h3>
          <div className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Survey Title
              </label>
              <input
                type="text"
                id="title"
                name="title"
                required
                className="input-field"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Enter survey title"
              />
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                rows={3}
                className="input-field"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Enter survey description"
              />
            </div>
          </div>
        </div>

        {/* Distribution Settings */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Distribution Settings</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Distribution Type
              </label>
              <select
                value={formData.distributionType}
                onChange={handleDistributionTypeChange}
                className="input-field"
              >
                {distributionTypes.map(type => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            {/* By Location */}
            {formData.distributionType === 'by_location' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Select Locations
                </label>
                {loadingData ? (
                  <div className="flex items-center justify-center p-4 border border-gray-300 dark:border-gray-600 rounded-lg">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600"></div>
                    <span className="ml-2 text-sm text-gray-500">Loading locations...</span>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-3">
                    {locations.length > 0 ? (
                      locations.map(location => (
                        <label key={location} className="flex items-center">
                          <input
                            type="checkbox"
                            checked={formData.distribution_values.includes(location)}
                            onChange={() => handleDistributionChange(location)}
                            className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 dark:border-gray-600 rounded"
                          />
                          <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">{location}</span>
                        </label>
                      ))
                    ) : (
                      <div className="col-span-2 text-center text-sm text-gray-500 py-4">
                        No locations available
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* By Department */}
            {formData.distributionType === 'by_department' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Select Departments/Teams
                </label>
                {loadingData ? (
                  <div className="flex items-center justify-center p-4 border border-gray-300 dark:border-gray-600 rounded-lg">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600"></div>
                    <span className="ml-2 text-sm text-gray-500">Loading departments...</span>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-3">
                    {departments.length > 0 ? (
                      departments.map(department => (
                        <label key={department} className="flex items-center">
                          <input
                            type="checkbox"
                            checked={formData.distribution_values.includes(department)}
                            onChange={() => handleDistributionChange(department)}
                            className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 dark:border-gray-600 rounded"
                          />
                          <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">{department}</span>
                        </label>
                      ))
                    ) : (
                      <div className="col-span-2 text-center text-sm text-gray-500 py-4">
                        No departments available
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* By Position/Role */}
            {formData.distributionType === 'by_position' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Select Positions/Roles
                </label>
                {loadingData ? (
                  <div className="flex items-center justify-center p-4 border border-gray-300 dark:border-gray-600 rounded-lg">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600"></div>
                    <span className="ml-2 text-sm text-gray-500">Loading roles...</span>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-3">
                    {roles.length > 0 ? (
                      roles.map(role => (
                        <label key={role} className="flex items-center">
                          <input
                            type="checkbox"
                            checked={formData.distribution_values.includes(role)}
                            onChange={() => handleDistributionChange(role)}
                            className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 dark:border-gray-600 rounded"
                          />
                          <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">{role}</span>
                        </label>
                      ))
                    ) : (
                      <div className="col-span-2 text-center text-sm text-gray-500 py-4">
                        No roles available
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

          </div>
        </div>

        {/* Questions */}
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">Questions</h3>
            <div className="flex space-x-2">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowQuestionTypes(!showQuestionTypes)}
                  className="btn-primary"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Question
            </button>
                
                {/* Question Type Dropdown */}
                {showQuestionTypes && (
                  <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-10">
                    <div className="p-3 border-b border-gray-200 dark:border-gray-700">
                      <h4 className="text-sm font-medium text-gray-900 dark:text-white">Choose Question Type</h4>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {questionTypes.map((type) => (
                        <button
                          key={type.value}
                          type="button"
                          onClick={() => {
                            addQuestion(type.value);
                            setShowQuestionTypes(false);
                          }}
                          className="w-full flex items-start p-3 hover:bg-gray-50 dark:hover:bg-gray-700 text-left"
                        >
                          <span className="text-2xl mr-3">{type.icon}</span>
                          <div>
                            <div className="text-sm font-medium text-gray-900 dark:text-white">{type.label}</div>
                            <div className="text-xs text-gray-500 dark:text-gray-400">{type.description}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {formData.questions.map((question, index) => (
              <div key={question.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center space-x-2">
                    <h4 className="text-md font-medium text-gray-900 dark:text-white">
                    Question {index + 1}
                  </h4>
                    <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 px-2 py-1 rounded">
                      {questionTypes.find(t => t.value === question.type)?.label || question.type}
                    </span>
                    {question.isAutomatic && (
                      <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded font-medium">
                        Required for Non-Anonymous
                      </span>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    {/* Move Up */}
                    {index > 0 && (
                      <button
                        type="button"
                        onClick={() => moveQuestion(question.id, 'up')}
                        className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                        title="Move up"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                        </svg>
                      </button>
                    )}
                    {/* Move Down */}
                    {index < formData.questions.length - 1 && (
                      <button
                        type="button"
                        onClick={() => moveQuestion(question.id, 'down')}
                        className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                        title="Move down"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                    )}
                    {/* Duplicate */}
                    <button
                      type="button"
                      onClick={() => duplicateQuestion(question.id)}
                      className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                      title="Duplicate question"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </button>
                    {/* Delete */}
                  {formData.questions.length > 1 && !question.isAutomatic && (
                    <button
                      type="button"
                      onClick={() => removeQuestion(question.id)}
                        className="text-red-400 hover:text-red-600 dark:hover:text-red-300"
                        title="Delete question"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  )}
                  {question.isAutomatic && (
                    <span className="text-xs text-gray-500 dark:text-gray-400" title="Cannot delete required question">
                      🔒
                    </span>
                  )}
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Question Type
                    </label>
                    <select
                      value={question.type}
                      onChange={(e) => handleQuestionChange(question.id, 'type', e.target.value)}
                      className="input-field"
                      disabled={question.isAutomatic}
                    >
                      {questionTypes.map(type => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Question Text
                    </label>
                    <input
                      type="text"
                      value={question.question}
                      onChange={(e) => {
                        console.log(`📝 Question text change - ID: ${question.id}, New value: "${e.target.value}"`);
                        handleQuestionChange(question.id, 'question', e.target.value);
                      }}
                      className="input-field"
                      placeholder="Enter your question"
                      disabled={question.isAutomatic}
                    />
                  </div>

                  {renderQuestionOptions(question)}

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id={`required-${question.id}`}
                      checked={question.required}
                      onChange={(e) => handleQuestionChange(question.id, 'required', e.target.checked)}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      disabled={question.isAutomatic}
                    />
                    <label htmlFor={`required-${question.id}`} className="ml-2 block text-sm text-gray-900 dark:text-white">
                      Required question
                    </label>
                    {question.isAutomatic && (
                      <span className="ml-2 text-xs text-gray-500 dark:text-gray-400">
                        (Always required for non-anonymous surveys)
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate('/surveys')}
            className="btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            onClick={(e) => handleSubmit(e, 'draft')}
            disabled={isSubmitting}
            className="btn-secondary"
          >
            {isSubmitting ? 'Saving...' : 'Save as Draft'}
          </button>
          <button
            type="submit"
            onClick={(e) => handleSubmit(e, 'publish')}
            disabled={isSubmitting}
            className="btn-primary"
          >
            {isSubmitting ? 'Publishing...' : 'Publish Survey'}
          </button>
        </div>
          </form>
        </div>

        {/* Right Column - Preview */}
        {showPreview && (
          <div className="order-2 lg:sticky lg:top-4 lg:max-h-screen lg:overflow-y-auto">
        <div className="card">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">Survey Preview</h3>
            <div className="text-sm text-gray-500">
              This is how your survey will appear to respondents
            </div>
          </div>
          
          <div className="bg-gray-50 p-6 rounded-lg">
            {/* Survey Header */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {formData.title || 'Survey Title'}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                {formData.description || 'Survey description will appear here...'}
              </p>
            </div>

            {/* Survey Questions */}
            <div className="space-y-6">
              {formData.questions.map((question) => {
                if (!question.question.trim()) {
                  return (
                    <div key={question.id} className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center text-gray-500">
                      <p>Question {question.id} - Add your question text above</p>
                    </div>
                  );
                }
                return renderPreviewQuestion(question);
              })}
            </div>

            {/* Submit Button */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <button
                type="button"
                className="btn-primary w-full"
                disabled
              >
                Submit Survey
              </button>
            </div>
          </div>
        </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SurveyForm;
