import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const EventForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    maxAttendees: '',
    rsvpDeadline: '',
    eventType: 'meeting',
    isPublic: true,
    requiresApproval: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const eventTypes = [
    { value: 'workshop', label: 'Workshop' },
    { value: 'party', label: 'Party/Celebration' },
    { value: 'training', label: 'Training' },
    { value: 'meeting', label: 'Meeting' },
    { value: 'conference', label: 'Conference' },
    { value: 'team_building', label: 'Team Building' },
    { value: 'seminar', label: 'Seminar' },
    { value: 'other', label: 'Other' }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Event saved:', formData);
      navigate('/events');
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          {isEdit ? 'Edit Event' : 'Create New Event'}
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          {isEdit ? 'Update event details and settings' : 'Set up a new company event'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Event Details</h3>
          <div className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                Event Title
              </label>
              <input
                type="text"
                id="title"
                name="title"
                required
                className="input-field"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Enter event title"
              />
            </div>
            
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                rows={3}
                className="input-field"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Enter event description"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="eventType" className="block text-sm font-medium text-gray-700">
                  Event Type
                </label>
                <select
                  id="eventType"
                  name="eventType"
                  className="input-field"
                  value={formData.eventType}
                  onChange={handleInputChange}
                >
                  {eventTypes.map(type => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700">
                  Location
                </label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  required
                  className="input-field"
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="Enter event location"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Date and Time */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Schedule</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700">
                Event Date
              </label>
              <input
                type="date"
                id="date"
                name="date"
                required
                className="input-field"
                value={formData.date}
                onChange={handleInputChange}
              />
            </div>

            <div>
              <label htmlFor="time" className="block text-sm font-medium text-gray-700">
                Start Time
              </label>
              <input
                type="time"
                id="time"
                name="time"
                required
                className="input-field"
                value={formData.time}
                onChange={handleInputChange}
              />
            </div>

            <div>
              <label htmlFor="rsvpDeadline" className="block text-sm font-medium text-gray-700">
                RSVP Deadline
              </label>
              <input
                type="date"
                id="rsvpDeadline"
                name="rsvpDeadline"
                className="input-field"
                value={formData.rsvpDeadline}
                onChange={handleInputChange}
              />
            </div>
          </div>
        </div>

        {/* Capacity and Settings */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Capacity & Settings</h3>
          <div className="space-y-4">
            <div>
              <label htmlFor="maxAttendees" className="block text-sm font-medium text-gray-700">
                Maximum Attendees
              </label>
              <input
                type="number"
                id="maxAttendees"
                name="maxAttendees"
                min="1"
                className="input-field"
                value={formData.maxAttendees}
                onChange={handleInputChange}
                placeholder="Enter maximum number of attendees"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="isPublic"
                  name="isPublic"
                  checked={formData.isPublic}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <label htmlFor="isPublic" className="ml-2 block text-sm text-gray-900 dark:text-white">
                  Public event (visible to all employees)
                </label>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="requiresApproval"
                  name="requiresApproval"
                  checked={formData.requiresApproval}
                  onChange={handleInputChange}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <label htmlFor="requiresApproval" className="ml-2 block text-sm text-gray-900 dark:text-white">
                  Require approval for RSVPs
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Email Notification Settings */}
        <div className="card">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Notifications</h3>
          <div className="space-y-3">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="sendInvitations"
                name="sendInvitations"
                defaultChecked
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
              />
              <label htmlFor="sendInvitations" className="ml-2 block text-sm text-gray-900 dark:text-white">
                Send email invitations to all employees
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="sendReminders"
                name="sendReminders"
                defaultChecked
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
              />
              <label htmlFor="sendReminders" className="ml-2 block text-sm text-gray-900 dark:text-white">
                Send reminder emails before the event
              </label>
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="sendFollowUp"
                name="sendFollowUp"
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
              />
              <label htmlFor="sendFollowUp" className="ml-2 block text-sm text-gray-900 dark:text-white">
                Send follow-up email after the event
              </label>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate('/events')}
            className="btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary"
          >
            {isSubmitting ? 'Saving...' : (isEdit ? 'Update Event' : 'Create Event')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EventForm;
