import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

const EventOverview = () => {
  // Mock data for charts
  const attendanceTrends = [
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

  const eventTypesData = [
    { name: 'Workshops', value: 12, color: '#8B5CF6' },
    { name: 'Meetings', value: 8, color: '#06B6D4' },
    { name: 'Social Events', value: 6, color: '#10B981' },
    { name: 'Training', value: 4, color: '#F59E0B' },
    { name: 'Conferences', value: 3, color: '#EF4444' }
  ];

  const weeklyAttendance = [
    { day: 'Mon', attendance: 45 },
    { day: 'Tue', attendance: 52 },
    { day: 'Wed', attendance: 38 },
    { day: 'Thu', attendance: 61 },
    { day: 'Fri', attendance: 48 },
    { day: 'Sat', attendance: 23 },
    { day: 'Sun', attendance: 15 }
  ];

  const quickStats = [
    {
      title: 'Total Events',
      value: '37',
      subtitle: '+5 this month',
      change: '+15%',
      changeType: 'positive',
      icon: (
        <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      title: 'Upcoming Events',
      value: '8',
      subtitle: 'Next 30 days',
      change: '+2',
      changeType: 'positive',
      icon: (
        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      bgColor: 'bg-green-50',
      textColor: 'text-green-600'
    },
    {
      title: 'Total Attendees',
      value: '1,582',
      subtitle: 'Across all events',
      change: '+234',
      changeType: 'positive',
      icon: (
        <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600'
    },
    {
      title: 'Avg Attendance',
      value: '20.3',
      subtitle: 'Per event',
      change: '+1.2',
      changeType: 'positive',
      icon: (
        <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600'
    }
  ];

  const upcomingEvents = [
    {
      title: 'Team Building Workshop',
      date: 'Dec 15, 2024',
      time: '2:00 PM - 5:00 PM',
      attendees: 45,
      capacity: 50,
      type: 'Workshop',
      location: 'Conference Room A'
    },
    {
      title: 'Holiday Party',
      date: 'Dec 20, 2024',
      time: '6:00 PM - 10:00 PM',
      attendees: 89,
      capacity: 100,
      type: 'Social Event',
      location: 'Main Hall'
    },
    {
      title: 'All Hands Meeting',
      date: 'Dec 10, 2024',
      time: '10:00 AM - 11:30 AM',
      attendees: 156,
      capacity: 200,
      type: 'Meeting',
      location: 'Auditorium'
    },
    {
      title: 'Training Session',
      date: 'Dec 18, 2024',
      time: '9:00 AM - 12:00 PM',
      attendees: 23,
      capacity: 30,
      type: 'Training',
      location: 'Training Room B'
    }
  ];

  const recentEvents = [
    {
      title: 'Q4 Planning Meeting',
      date: 'Dec 5, 2024',
      attendance: 34,
      capacity: 40,
      satisfaction: 4.2,
      type: 'Meeting'
    },
    {
      title: 'Product Demo',
      date: 'Dec 3, 2024',
      attendance: 28,
      capacity: 35,
      satisfaction: 4.5,
      type: 'Workshop'
    },
    {
      title: 'Team Lunch',
      date: 'Dec 1, 2024',
      attendance: 42,
      capacity: 45,
      satisfaction: 4.8,
      type: 'Social Event'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Event Overview</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Comprehensive view of your event performance and analytics.
        </p>
      </div>

      {/* Quick Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {quickStats.map((stat, index) => (
          <div key={index} className="card hover:shadow-md transition-shadow duration-200">
            <div className="flex items-center">
              <div className={`flex-shrink-0 p-3 rounded-lg ${stat.bgColor}`}>
                {stat.icon}
              </div>
              <div className="ml-4 flex-1">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.title}</p>
                <p className="text-2xl font-semibold text-gray-900 dark:text-white">{stat.value}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{stat.subtitle}</p>
                <div className="flex items-center mt-1">
                  <span className={`text-xs font-medium ${
                    stat.changeType === 'positive' ? 'text-green-600' : 
                    stat.changeType === 'negative' ? 'text-red-600' : 'text-gray-600'
                  }`}>
                    {stat.change}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Event Attendance Trends */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Event Attendance Trends</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={attendanceTrends}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="events" fill="#3B82F6" name="Events" />
              <Bar dataKey="attendees" fill="#10B981" name="Total Attendees" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Event Status Distribution */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Event Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={eventStatusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {eventStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Event Types and Weekly Attendance */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Event Types Distribution */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Event Types Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={eventTypesData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {eventTypesData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly Attendance Pattern */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Weekly Attendance Pattern</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyAttendance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="attendance" stroke="#8B5CF6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Upcoming Events</h3>
        <div className="space-y-4">
          {upcomingEvents.map((event, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex-1">
                <h4 className="text-sm font-medium text-gray-900 dark:text-white">{event.title}</h4>
                <div className="flex items-center space-x-4 mt-1">
                  <span className="text-xs text-gray-500 dark:text-gray-400">{event.date}</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{event.time}</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{event.location}</span>
                </div>
                <div className="mt-2">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    event.type === 'Workshop' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300' :
                    event.type === 'Social Event' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' :
                    event.type === 'Meeting' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' :
                    'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300'
                  }`}>
                    {event.type}
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{event.attendees}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">attending</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{event.capacity}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">capacity</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-green-600">{Math.round((event.attendees / event.capacity) * 100)}%</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">filled</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Events Performance */}
      <div className="card">
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Recent Events Performance</h3>
        <div className="space-y-4">
          {recentEvents.map((event, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div className="flex-1">
                <h4 className="text-sm font-medium text-gray-900 dark:text-white">{event.title}</h4>
                <div className="flex items-center space-x-4 mt-1">
                  <span className="text-xs text-gray-500 dark:text-gray-400">{event.date}</span>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    event.type === 'Workshop' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300' :
                    event.type === 'Meeting' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' :
                    'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                  }`}>
                    {event.type}
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{event.attendance}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">attended</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{event.capacity}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">capacity</p>
                </div>
                <div className="text-center">
                  <p className="text-sm font-semibold text-yellow-600">{event.satisfaction}/5</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">rating</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EventOverview;
