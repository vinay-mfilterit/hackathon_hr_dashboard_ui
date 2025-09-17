# HR Dashboard

A comprehensive React.js HR Dashboard built with Tailwind CSS for managing surveys, events, and hiring processes.

## Features

### 🏠 Dashboard Overview
- Summary cards showing key metrics
- Interactive charts for survey completion, hiring pipeline, and event attendance
- Recent activity feed
- Real-time statistics

### 📊 Survey Management
- **Survey List**: View all surveys with status (draft/live/completed)
- **Form Builder**: Create surveys with multiple question types:
  - Text input
  - Multiple choice
  - Rating scale
  - Yes/No questions
- **Analytics**: Detailed response analysis with charts and insights
- **Email Distribution**: Send surveys to employee lists

### 📅 Event Management
- **Event List**: Manage upcoming and past events
- **Event Creation**: Create events with details, RSVP management, and notifications
- **RSVP Tracking**: Monitor attendance and response rates
- **Event Analytics**: Track attendance trends and engagement

### 👥 Hiring Management
- **Job Postings**: Create and manage job listings
- **Candidate Pipeline**: Track candidates through hiring stages
- **Status Updates**: Update candidate status (applied, shortlisted, interviewed, hired)
- **Resume Management**: View and manage candidate documents

### 🔐 Authentication & Profile
- **Login/Register**: Secure authentication system
- **User Profile**: Manage personal information and preferences
- **Role-based Access**: Different access levels for HR roles

## Technology Stack

- **Frontend**: React.js 18
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Routing**: React Router DOM
- **Icons**: Heroicons (SVG)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd hr_dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   └── Layout/
│       ├── Layout.js          # Main layout wrapper
│       ├── Sidebar.js         # Navigation sidebar
│       └── TopNavigation.js   # Top navigation bar
├── pages/
│   ├── Auth/
│   │   ├── Login.js           # Login page
│   │   └── Register.js        # Registration page
│   ├── Dashboard/
│   │   └── Dashboard.js       # Dashboard overview
│   ├── Survey/
│   │   ├── SurveyList.js      # Survey management list
│   │   ├── SurveyForm.js      # Survey creation/editing
│   │   └── SurveyAnalytics.js # Survey analytics
│   ├── Event/
│   │   ├── EventList.js       # Event management list
│   │   └── EventForm.js       # Event creation/editing
│   ├── Hiring/
│   │   ├── JobList.js         # Job postings list
│   │   ├── JobForm.js         # Job creation/editing
│   │   └── CandidateList.js   # Candidate management
│   └── Profile/
│       └── Profile.js         # User profile management
├── App.js                     # Main app component with routing
├── index.js                   # App entry point
└── index.css                  # Global styles and Tailwind imports
```

## Key Components

### Layout System
- **Responsive Design**: Mobile-first approach with responsive sidebar
- **Navigation**: Clean sidebar navigation with active states
- **Top Bar**: Search functionality and user profile dropdown

### Survey System
- **Dynamic Form Builder**: Add/remove questions with different types
- **Real-time Analytics**: Charts showing response distribution
- **Status Management**: Draft, live, and completed survey states

### Event Management
- **RSVP System**: Track event attendance and responses
- **Notification Settings**: Email invitations and reminders
- **Capacity Management**: Set maximum attendees and track responses

### Hiring Pipeline
- **Candidate Tracking**: Move candidates through hiring stages
- **Status Updates**: Real-time status changes with dropdown selectors
- **Resume Management**: View and download candidate documents

## Customization

### Styling
The project uses Tailwind CSS with custom color schemes defined in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    50: '#eff6ff',
    // ... primary color palette
  },
  secondary: {
    50: '#f8fafc',
    // ... secondary color palette
  }
}
```

### Adding New Features
1. Create new components in the appropriate directory
2. Add routes to `App.js`
3. Update sidebar navigation in `Sidebar.js`
4. Follow the existing component patterns for consistency

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please open an issue in the repository or contact the development team.
