# Survey API Integration Guide

## Overview
This document describes the enhanced survey form that integrates with the FastAPI backend, providing Google Forms-like functionality.

## Features Implemented

### ✅ Question Types Supported
- **Short Answer** (`text`) - Single line text input
- **Paragraph** (`paragraph`) - Multi-line text input
- **Multiple Choice** (`multiple_choice`) - Radio button selection
- **Checkboxes** (`checkbox`) - Multiple selection
- **Dropdown** (`dropdown`) - Select from dropdown
- **Linear Scale** (`linear_scale`) - Rating scale (e.g., 1-5)
- **Multiple Choice Grid** (`multiple_choice_grid`) - Grid of radio buttons
- **Checkbox Grid** (`checkbox_grid`) - Grid of checkboxes
- **Date** (`date`) - Date picker
- **Time** (`time`) - Time picker
- **Email** (`email`) - Email input with validation
- **Phone Number** (`phone`) - Phone number input
- **Number** (`number`) - Numeric input with min/max
- **URL** (`url`) - Website URL input
- **File Upload** (`file_upload`) - File upload with type restrictions
- **Yes/No** (`yes_no`) - Simple boolean question
- **Star Rating** (`rating`) - Star-based rating (1-5)

### ✅ Advanced Features
- **Question Management**: Add, edit, delete, duplicate, reorder questions
- **Validation Settings**: Min/max length, custom error messages
- **Question Options**: Dynamic options for choice-based questions
- **Scale Configuration**: Custom min/max values and labels for rating questions
- **File Upload Settings**: File type restrictions and size limits
- **Real-time Preview**: Toggle between edit and preview modes
- **Distribution Management**: Target specific departments, locations, or employees
- **API Integration**: Full CRUD operations with FastAPI backend

## API Payload Structure

### Survey Creation Payload
```json
{
  "title": "Employee Satisfaction Survey Q4 2023",
  "description": "Help us understand your experience and improve our workplace",
  "survey_type": "custom",
  "questions": [
    {
      "type": "email",
      "question": "What is your email address?",
      "required": true,
      "description": "We'll use this to send you survey results",
      "placeholder": "Enter your work email",
      "validation": {
        "min_length": 5,
        "max_length": 100,
        "pattern": "^[\\w\\.-]+@[\\w\\.-]+\\.[a-zA-Z]{2,}$",
        "custom_message": "Please enter a valid email address"
      }
    },
    {
      "type": "multiple_choice",
      "question": "How satisfied are you with your current role?",
      "required": true,
      "description": "Please select the option that best describes your satisfaction level",
      "options": [
        "Very Satisfied",
        "Satisfied",
        "Neutral",
        "Dissatisfied",
        "Very Dissatisfied"
      ]
    },
    {
      "type": "linear_scale",
      "question": "Rate your work-life balance",
      "required": true,
      "scale_min": 1,
      "scale_max": 10,
      "scale_min_label": "Poor",
      "scale_max_label": "Excellent"
    },
    {
      "type": "checkbox",
      "question": "What benefits do you value most? (Select all that apply)",
      "required": false,
      "options": [
        "Health Insurance",
        "Dental Insurance",
        "Vision Insurance",
        "401(k) Matching",
        "Flexible Work Hours",
        "Remote Work Options",
        "Professional Development",
        "Gym Membership"
      ]
    },
    {
      "type": "paragraph",
      "question": "What suggestions do you have for improving our workplace?",
      "required": false,
      "description": "Please provide detailed feedback",
      "placeholder": "Share your thoughts and suggestions...",
      "rows": 4,
      "validation": {
        "max_length": 1000,
        "custom_message": "Please keep your response under 1000 characters"
      }
    },
    {
      "type": "file_upload",
      "question": "Upload any supporting documents (optional)",
      "required": false,
      "file_types": ["pdf", "doc", "docx", "jpg", "png"],
      "max_file_size": 10
    },
    {
      "type": "number",
      "question": "How many years have you been with the company?",
      "required": true,
      "min": 0,
      "max": 50,
      "placeholder": "Enter number of years"
    },
    {
      "type": "date",
      "question": "When would you prefer to have your next performance review?",
      "required": false
    },
    {
      "type": "yes_no",
      "question": "Would you recommend our company as a great place to work?",
      "required": true
    }
  ],
  "distribution_type": "by_department",
  "target_departments": ["Engineering", "HR", "Marketing"],
  "target_employee_ids": ["EMP001", "EMP002", "EMP003"],
  "start_date": "2023-12-01T00:00:00Z",
  "end_date": "2023-12-31T23:59:59Z",
  "is_anonymous": true,
  "status": "active"
}
```

## API Endpoints

### Create Survey
```http
POST /surveys
Content-Type: application/json

{
  // Survey payload as shown above
}
```

### Update Survey
```http
PUT /surveys/{survey_id}
Content-Type: application/json

{
  // Updated survey payload
}
```

### Get Survey
```http
GET /surveys/{survey_id}
```

### Get All Surveys
```http
GET /surveys?skip=0&limit=20&status=active
```

### Delete Survey
```http
DELETE /surveys/{survey_id}
```

## Question Type Specifications

### Text Input Types
- `text`: Single line text
- `paragraph`: Multi-line text with configurable rows
- `email`: Email with built-in validation
- `phone`: Phone number input
- `url`: URL input with validation
- `number`: Numeric input with min/max constraints

### Choice Types
- `multiple_choice`: Radio buttons (single selection)
- `checkbox`: Checkboxes (multiple selection)
- `dropdown`: Select dropdown (single selection)

### Rating Types
- `linear_scale`: Numeric scale with custom min/max and labels
- `rating`: Star-based rating (1-5 stars)

### Special Types
- `date`: Date picker
- `time`: Time picker
- `file_upload`: File upload with type and size restrictions
- `yes_no`: Simple boolean question

### Grid Types
- `multiple_choice_grid`: Grid of radio buttons
- `checkbox_grid`: Grid of checkboxes

## Validation Features

### Text Validation
- `min_length`: Minimum character count
- `max_length`: Maximum character count
- `pattern`: Regex pattern validation
- `custom_message`: Custom error message

### Number Validation
- `min`: Minimum value
- `max`: Maximum value

### File Upload Validation
- `file_types`: Array of allowed file extensions
- `max_file_size`: Maximum file size in MB

## Distribution Options

### Distribution Types
- `entire_organization`: Send to all employees
- `by_department`: Send to specific departments
- `by_location`: Send to specific locations
- `by_employee`: Send to specific employees

### Target Selection
- `target_departments`: Array of department names
- `target_employee_ids`: Array of employee IDs
- `target_locations`: Array of location names

## Usage Examples

### Creating a Simple Survey
```javascript
const surveyData = {
  title: "Quick Feedback",
  description: "A brief survey to gather feedback",
  survey_type: "custom",
  questions: [
    {
      type: "multiple_choice",
      question: "How was your experience?",
      required: true,
      options: ["Excellent", "Good", "Average", "Poor"]
    }
  ],
  distribution_type: "entire_organization",
  is_anonymous: true,
  status: "draft"
};

await surveyApi.createSurvey(surveyData);
```

### Creating a Complex Survey
```javascript
const complexSurvey = {
  title: "Comprehensive Employee Survey",
  description: "Detailed feedback collection",
  survey_type: "employee_satisfaction",
  questions: [
    {
      type: "email",
      question: "Your email address",
      required: true,
      validation: {
        pattern: "^[\\w\\.-]+@[\\w\\.-]+\\.[a-zA-Z]{2,}$"
      }
    },
    {
      type: "linear_scale",
      question: "Rate your job satisfaction",
      required: true,
      scale_min: 1,
      scale_max: 10,
      scale_min_label: "Very Dissatisfied",
      scale_max_label: "Very Satisfied"
    },
    {
      type: "checkbox",
      question: "What improvements would you like to see?",
      required: false,
      options: [
        "Better communication",
        "More training opportunities",
        "Flexible work arrangements",
        "Improved benefits",
        "Career development"
      ]
    }
  ],
  distribution_type: "by_department",
  target_departments: ["Engineering", "HR"],
  start_date: "2023-12-01T00:00:00Z",
  end_date: "2023-12-31T23:59:59Z",
  is_anonymous: false,
  status: "active"
};

await surveyApi.createSurvey(complexSurvey);
```

## Error Handling

The API integration includes comprehensive error handling:

```javascript
try {
  const response = await surveyApi.createSurvey(surveyData);
  console.log('Survey created successfully:', response);
} catch (error) {
  console.error('Failed to create survey:', error.message);
  // Handle specific error cases
  if (error.message.includes('validation')) {
    // Handle validation errors
  } else if (error.message.includes('network')) {
    // Handle network errors
  }
}
```

## Testing

Use the test utility to verify API integration:

```javascript
// In browser console
window.testEmployeeApi(); // Test employee API
// Add survey API test function
```

## Next Steps

1. **Test the integration** with your FastAPI backend
2. **Customize question types** as needed
3. **Add more validation rules** for specific use cases
4. **Implement survey response collection** UI
5. **Add analytics and reporting** features

The survey form now provides a complete Google Forms-like experience with full API integration! 🎉
