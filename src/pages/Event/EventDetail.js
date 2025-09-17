import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [rsvpResponse, setRsvpResponse] = useState('');
  const [rsvpNotes, setRsvpNotes] = useState('');
  const [feedback, setFeedback] = useState({
    rating: 0,
    comment: '',
    wouldRecommend: null
  });
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState([]);

  // Mock data - replace with API calls
  useEffect(() => {
    const mockEvent = {
      id: parseInt(id),
      title: 'Team Building Workshop',
      description: 'Annual team building activities and workshops designed to improve collaboration and communication within teams.',
      date: '2023-12-15',
      time: '09:00',
      endTime: '17:00',
      location: 'Conference Room A',
      eventType: 'workshop',
      organizer: 'HR Team',
      maxAttendees: 50,
      status: 'upcoming',
      rsvpDeadline: '2023-12-10',
      requiresRsvp: true,
      attendees: [
        { id: 1, name: 'John Doe', email: 'john@company.com', rsvpStatus: 'attending', attended: false },
        { id: 2, name: 'Jane Smith', email: 'jane@company.com', rsvpStatus: 'attending', attended: false },
        { id: 3, name: 'Mike Johnson', email: 'mike@company.com', rsvpStatus: 'not_attending', attended: false },
        { id: 4, name: 'Sarah Wilson', email: 'sarah@company.com', rsvpStatus: 'maybe', attended: false }
      ],
      feedback: [
        { id: 1, employeeName: 'John Doe', rating: 5, comment: 'Excellent workshop! Very engaging and informative.', wouldRecommend: true, submittedAt: '2023-12-16' },
        { id: 2, employeeName: 'Jane Smith', rating: 4, comment: 'Great content, but could use more interactive activities.', wouldRecommend: true, submittedAt: '2023-12-16' }
      ],
      comments: [
        { id: 1, employeeName: 'John Doe', comment: 'What should I bring to the workshop?', createdAt: '2023-12-10', replies: [
          { id: 1, employeeName: 'HR Team', comment: 'Just bring yourself and a positive attitude! We\'ll provide all materials.', createdAt: '2023-12-10' }
        ]},
        { id: 2, employeeName: 'Jane Smith', comment: 'Will lunch be provided?', createdAt: '2023-12-11', replies: [
          { id: 2, employeeName: 'HR Team', comment: 'Yes, lunch and refreshments will be provided.', createdAt: '2023-12-11' }
        ]}
      ],
      analytics: {
        totalInvited: 120,
        totalRsvp: 45,
        totalAttended: 42,
        attendanceRate: 93.3,
        averageRating: 4.5,
        totalFeedback: 38,
        totalComments: 12,
        engagementScore: 85
      }
    };
    
    setEvent(mockEvent);
    setLoading(false);
  }, [id]);

  const handleRsvpSubmit = (e) => {
    e.preventDefault();
    // Handle RSVP submission
    console.log('RSVP submitted:', { response: rsvpResponse, notes: rsvpNotes });
    // Update local state
    setEvent(prev => ({
      ...prev,
      attendees: prev.attendees.map(attendee => 
        attendee.id === 1 ? { ...attendee, rsvpStatus: rsvpResponse } : attendee
      )
    }));
    alert('RSVP submitted successfully!');
  };

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    // Handle feedback submission
    console.log('Feedback submitted:', feedback);
    // Update local state
    setEvent(prev => ({
      ...prev,
      feedback: [...prev.feedback, {
        id: prev.feedback.length + 1,
        employeeName: 'Current User',
        rating: feedback.rating,
        comment: feedback.comment,
        wouldRecommend: feedback.wouldRecommend,
        submittedAt: new Date().toISOString().split('T')[0]
      }]
    }));
    setFeedback({ rating: 0, comment: '', wouldRecommend: null });
    alert('Feedback submitted successfully!');
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    
    // Handle comment submission
    console.log('Comment submitted:', newComment);
    // Update local state
    setEvent(prev => ({
      ...prev,
      comments: [...prev.comments, {
        id: prev.comments.length + 1,
        employeeName: 'Current User',
        comment: newComment,
        createdAt: new Date().toISOString().split('T')[0],
        replies: []
      }]
    }));
    setNewComment('');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'upcoming': return 'bg-blue-100 text-blue-800';
      case 'in_progress': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRsvpStatusColor = (status) => {
    switch (status) {
      case 'attending': return 'bg-green-100 text-green-800';
      case 'not_attending': return 'bg-red-100 text-red-800';
      case 'maybe': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Event not found</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400">The event you're looking for doesn't exist.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{event.title}</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">{event.description}</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={() => navigate('/events')}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            Back to Events
          </button>
          <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
            Edit Event
          </button>
        </div>
      </div>

      {/* Event Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Date & Time</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                {event.date} at {event.time}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Location</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">{event.location}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Attendees</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">
                {event.attendees.filter(a => a.rsvpStatus === 'attending').length} / {event.maxAttendees}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(event.status)}`}>
                {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
              </span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Status</p>
              <p className="text-lg font-semibold text-gray-900 dark:text-white">Event Status</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'overview', label: 'Overview' },
            { id: 'rsvp', label: 'RSVP' },
            { id: 'attendees', label: 'Attendees' },
            { id: 'feedback', label: 'Feedback' },
            { id: 'comments', label: 'Comments' },
            { id: 'analytics', label: 'Analytics' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Event Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">Event Information</h4>
                  <dl className="mt-2 space-y-2">
                    <div>
                      <dt className="text-sm text-gray-500">Type</dt>
                      <dd className="text-sm text-gray-900 dark:text-white capitalize">{event.eventType}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-gray-500">Organizer</dt>
                      <dd className="text-sm text-gray-900 dark:text-white">{event.organizer}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-gray-500">Duration</dt>
                      <dd className="text-sm text-gray-900 dark:text-white">{event.time} - {event.endTime}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-gray-500">RSVP Deadline</dt>
                      <dd className="text-sm text-gray-900 dark:text-white">{event.rsvpDeadline}</dd>
                    </div>
                  </dl>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">Attendance</h4>
                  <dl className="mt-2 space-y-2">
                    <div>
                      <dt className="text-sm text-gray-500">Max Attendees</dt>
                      <dd className="text-sm text-gray-900 dark:text-white">{event.maxAttendees}</dd>
                    </div>
                    <div>
                      <dt className="text-sm text-gray-500">Confirmed RSVPs</dt>
                      <dd className="text-sm text-gray-900 dark:text-white">
                        {event.attendees.filter(a => a.rsvpStatus === 'attending').length}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-sm text-gray-500">RSVP Required</dt>
                      <dd className="text-sm text-gray-900 dark:text-white">
                        {event.requiresRsvp ? 'Yes' : 'No'}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'rsvp' && (
          <div className="space-y-6">
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">RSVP to Event</h3>
              <form onSubmit={handleRsvpSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Will you attend this event?
                  </label>
                  <div className="space-y-2">
                    {[
                      { value: 'attending', label: 'Yes, I will attend' },
                      { value: 'not_attending', label: 'No, I cannot attend' },
                      { value: 'maybe', label: 'Maybe, I\'m not sure yet' }
                    ].map((option) => (
                      <label key={option.value} className="flex items-center">
                        <input
                          type="radio"
                          name="rsvp"
                          value={option.value}
                          checked={rsvpResponse === option.value}
                          onChange={(e) => setRsvpResponse(e.target.value)}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                        />
                        <span className="ml-2 text-sm text-gray-900 dark:text-white">{option.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <div>
                  <label htmlFor="rsvpNotes" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Additional Notes (Optional)
                  </label>
                  <textarea
                    id="rsvpNotes"
                    value={rsvpNotes}
                    onChange={(e) => setRsvpNotes(e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Any dietary restrictions, accessibility needs, or other information..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={!rsvpResponse}
                  className="w-full px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Submit RSVP
                </button>
              </form>
            </div>
          </div>
        )}

        {activeTab === 'attendees' && (
          <div className="space-y-6">
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Event Attendees</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                  <thead className="bg-gray-50 dark:bg-gray-800">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Employee
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        RSVP Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                        Attended
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                    {event.attendees.map((attendee) => (
                      <tr key={attendee.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900 dark:text-white">
                              {attendee.name}
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              {attendee.email}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRsvpStatusColor(attendee.rsvpStatus)}`}>
                            {attendee.rsvpStatus.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            attendee.attended ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                          }`}>
                            {attendee.attended ? 'Yes' : 'No'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'feedback' && (
          <div className="space-y-6">
            {/* Feedback Form */}
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Submit Feedback</h3>
              <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Overall Rating
                  </label>
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setFeedback(prev => ({ ...prev, rating: star }))}
                        className="text-2xl focus:outline-none"
                      >
                        {star <= feedback.rating ? '⭐' : '☆'}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label htmlFor="feedbackComment" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Comments
                  </label>
                  <textarea
                    id="feedbackComment"
                    value={feedback.comment}
                    onChange={(e) => setFeedback(prev => ({ ...prev, comment: e.target.value }))}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Share your thoughts about the event..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Would you recommend this event to others?
                  </label>
                  <div className="space-y-2">
                    {[
                      { value: true, label: 'Yes, I would recommend it' },
                      { value: false, label: 'No, I would not recommend it' }
                    ].map((option) => (
                      <label key={option.value} className="flex items-center">
                        <input
                          type="radio"
                          name="recommend"
                          checked={feedback.wouldRecommend === option.value}
                          onChange={() => setFeedback(prev => ({ ...prev, wouldRecommend: option.value }))}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                        />
                        <span className="ml-2 text-sm text-gray-900 dark:text-white">{option.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={feedback.rating === 0}
                  className="w-full px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Submit Feedback
                </button>
              </form>
            </div>

            {/* Feedback List */}
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Event Feedback</h3>
              <div className="space-y-4">
                {event.feedback.map((item) => (
                  <div key={item.id} className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-b-0">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white">{item.employeeName}</h4>
                        <div className="flex items-center space-x-2">
                          <div className="flex">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <span key={star} className="text-yellow-400">
                                {star <= item.rating ? '⭐' : '☆'}
                              </span>
                            ))}
                          </div>
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            {item.submittedAt}
                          </span>
                        </div>
                      </div>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                        item.wouldRecommend ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {item.wouldRecommend ? 'Recommended' : 'Not Recommended'}
                      </span>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300">{item.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'comments' && (
          <div className="space-y-6">
            {/* Comment Form */}
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Ask a Question or Start a Discussion</h3>
              <form onSubmit={handleCommentSubmit} className="space-y-4">
                <div>
                  <label htmlFor="newComment" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Your Comment
                  </label>
                  <textarea
                    id="newComment"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Ask questions about the event, share thoughts, or start a discussion..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={!newComment.trim()}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Post Comment
                </button>
              </form>
            </div>

            {/* Comments List */}
            <div className="card">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Discussion & Q&A</h3>
              <div className="space-y-6">
                {event.comments.map((comment) => (
                  <div key={comment.id} className="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-b-0">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium text-gray-900 dark:text-white">{comment.employeeName}</h4>
                      <span className="text-sm text-gray-500 dark:text-gray-400">{comment.createdAt}</span>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">{comment.comment}</p>
                    
                    {/* Replies */}
                    {comment.replies && comment.replies.length > 0 && (
                      <div className="ml-6 space-y-3">
                        {comment.replies.map((reply) => (
                          <div key={reply.id} className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
                            <div className="flex justify-between items-start mb-1">
                              <h5 className="font-medium text-gray-900 dark:text-white text-sm">{reply.employeeName}</h5>
                              <span className="text-xs text-gray-500 dark:text-gray-400">{reply.createdAt}</span>
                            </div>
                            <p className="text-sm text-gray-700 dark:text-gray-300">{reply.comment}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-6">
            {/* Analytics Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="card">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Total Invited</p>
                    <p className="text-2xl font-semibold text-gray-900 dark:text-white">{event.analytics.totalInvited}</p>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">RSVP Responses</p>
                    <p className="text-2xl font-semibold text-gray-900 dark:text-white">{event.analytics.totalRsvp}</p>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Actual Attendance</p>
                    <p className="text-2xl font-semibold text-gray-900 dark:text-white">{event.analytics.totalAttended}</p>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Attendance Rate</p>
                    <p className="text-2xl font-semibold text-gray-900 dark:text-white">{event.analytics.attendanceRate}%</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Feedback Analytics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Feedback Summary</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Average Rating</span>
                    <div className="flex items-center space-x-2">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <span key={star} className="text-yellow-400">
                            {star <= Math.round(event.analytics.averageRating) ? '⭐' : '☆'}
                          </span>
                        ))}
                      </div>
                      <span className="font-medium text-gray-900 dark:text-white">{event.analytics.averageRating}/5</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Total Feedback</span>
                    <span className="font-medium text-gray-900 dark:text-white">{event.analytics.totalFeedback}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Total Comments</span>
                    <span className="font-medium text-gray-900 dark:text-white">{event.analytics.totalComments}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Engagement Score</span>
                    <span className="font-medium text-gray-900 dark:text-white">{event.analytics.engagementScore}%</span>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Attendance Breakdown</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-500">RSVP Response Rate</span>
                      <span className="text-gray-900 dark:text-white">
                        {Math.round((event.analytics.totalRsvp / event.analytics.totalInvited) * 100)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full" 
                        style={{ width: `${(event.analytics.totalRsvp / event.analytics.totalInvited) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-500">Actual Attendance</span>
                      <span className="text-gray-900 dark:text-white">
                        {Math.round((event.analytics.totalAttended / event.analytics.totalRsvp) * 100)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-green-600 h-2 rounded-full" 
                        style={{ width: `${(event.analytics.totalAttended / event.analytics.totalRsvp) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EventDetail;
