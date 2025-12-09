import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import Header from '../Layout/Header';
import Sidebar from '../Layout/Sidebar';
import AppointmentService from '../../services/appointmentService';
import {  FiClock, FiUser, FiPlus, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  backgroundColor: string;
  borderColor: string;
  extendedProps: {
    patientName: string;
    doctorName: string;
    type: string;
    status: string;
    reason?: string;
  };
}

export default function Calendar() {
  const nav = useNavigate();
  const [loading, setLoading] = useState(true);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedEvents, setSelectedEvents] = useState<CalendarEvent[]>([]);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDayOfWeek = firstDay.getDay();

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const startDate = new Date(year, month, 1);
        const endDate = new Date(year, month + 1, 0, 23, 59, 59);

        const response = await AppointmentService.getCalendarEvents(
          startDate.toISOString(),
          endDate.toISOString()
        );

        const calendarEvents = response.data.map((event: any) => {

          if (event.date && event.time) {
            const [yearStr, monthStr, dayStr] = event.date.split('-');
            let hour = 0;
            let minute = 0;

            const timeStr = (event.time || '').trim().toLowerCase(); // "09:00 am"
            if (timeStr) {
              const [hm, ampm] = timeStr.split(' ');
              const [hStr, mStr] = (hm || '00:00').split(':');
              hour = parseInt(hStr || '0', 10);
              minute = parseInt(mStr || '0', 10);
              if (ampm === 'pm' && hour < 12) hour += 12;
              if (ampm === 'am' && hour === 12) hour = 0;
            }

            const start = new Date(
              parseInt(yearStr, 10),
              parseInt(monthStr, 10) - 1,
              parseInt(dayStr, 10),
              hour,
              minute
            );
            const duration = event.duration || 30;
            const end = new Date(start.getTime() + duration * 60000);

            const status = event.status;
            let backgroundColor = '#34D399';
            if (status === 'PENDING') backgroundColor = '#FBBF24';
            if (status === 'CANCELLED') backgroundColor = '#EF4444';

            return {
              id: event.id,
              title: `${event.patient?.firstName || ''} ${event.patient?.lastName || ''}`.trim(),
              start,
              end,
              backgroundColor,
              borderColor: '#000000',
              extendedProps: {
                patientName: `${event.patient?.firstName || ''} ${event.patient?.lastName || ''}`.trim(),
                doctorName: `${event.doctor?.firstName || ''} ${event.doctor?.lastName || ''}`.trim(),
                type: event.type,
                status: status,
                reason: event.reason,
              },
            };
          }

          const start = event.start ? new Date(event.start) : null;
          const end = event.end ? new Date(event.end) : null;
          const ext = event.extendedProps || {};
          const status = ext.status || 'PENDING';
          let backgroundColor = '#34D399';
          if (status === 'PENDING') backgroundColor = '#FBBF24';
          if (status === 'CANCELLED') backgroundColor = '#EF4444';

          return {
            id: event.id,
            title: event.title || ext.patientName || '',
            start: start as Date,
            end: end as Date,
            backgroundColor,
            borderColor: event.borderColor || '#000000',
            extendedProps: {
              patientName: ext.patientName || '',
              doctorName: ext.doctorName || '',
              type: ext.type || '',
              status: status,
              reason: ext.reason,
            },
          } as CalendarEvent;
        });

        setEvents(calendarEvents);
      } catch (error: any) {
        console.error('Erreur lors du chargement des rendez-vous:', error);
        toast.error('Erreur lors du chargement des rendez-vous');
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [year, month]);

  const getEventsForDate = (date: Date): CalendarEvent[] => {
    return events.filter(event => {
      const d = event.start;
      return d.getFullYear() === date.getFullYear() &&
             d.getMonth() === date.getMonth() &&
             d.getDate() === date.getDate();
    });
  };

  const goToPreviousMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const goToNextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
  const goToToday = () => setCurrentDate(new Date());

  const handleDateClick = (day: number) => {
    const date = new Date(year, month, day);
    setSelectedDate(date);
    setSelectedEvents(getEventsForDate(date));
  };

  const monthNames = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
  ];
  const dayNames = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];

  if (loading) {
    return (
      <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
        <Sidebar />
        <div className="flex-1 flex flex-col lg:pl-64">
          <Header />
          <main className="flex-1 overflow-y-auto p-6">
            <div className="flex items-center justify-center h-64 text-gray-500">
              Chargement...
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col lg:pl-64">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
                Calendrier des rendez-vous
              </h1>
              <button
                onClick={() => nav('/reception/appointments/new')}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700"
              >
                <FiPlus className="h-5 w-5" />
                Nouveau rendez-vous
              </button>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 mb-6">
              <div className="flex justify-between items-center mb-4">
                <button onClick={goToPreviousMonth} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                  <FiChevronLeft className="h-6 w-6" />
                </button>
                <div className="flex items-center gap-4">
                  <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
                    {monthNames[month]} {year}
                  </h2>
                  <button onClick={goToToday} className="px-4 py-2 text-sm bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600">
                    Aujourd'hui
                  </button>
                </div>
                <button onClick={goToNextMonth} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                  <FiChevronRight className="h-6 w-6" />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-2">
                {dayNames.map(day => (
                  <div key={day} className="text-center text-sm font-medium text-gray-600 dark:text-gray-400 py-2">{day}</div>
                ))}

                {Array.from({ length: startingDayOfWeek }).map((_, i) => (
                  <div key={`empty-${i}`} className="h-24" />
                ))}

                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const date = new Date(year, month, day);
                  const dayEvents = getEventsForDate(date);
                  const isToday = date.toDateString() === new Date().toDateString();
                  const isSelected = selectedDate?.toDateString() === date.toDateString();

                  return (
                    <div key={day} onClick={() => handleDateClick(day)}
                      className={`h-24 border rounded-lg p-1 cursor-pointer transition-colors ${
                        isToday ? 'bg-green-50 dark:bg-green-900/20 border-green-500'
                        : isSelected ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500'
                        : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                      }`}>
                      <div className={`text-sm font-medium mb-1 ${isToday ? 'text-green-600 dark:text-green-400' : 'text-gray-700 dark:text-gray-300'}`}>
                        {day}
                      </div>
                      <div className="space-y-1">
                        {dayEvents.slice(0, 2).map(event => (
                          <div key={event.id} className="text-xs px-1 py-0.5 rounded truncate"
                            style={{ backgroundColor: event.backgroundColor, color: 'white' }}
                            title={`${event.extendedProps.patientName} - ${event.start.toLocaleTimeString('fr-FR', {hour: '2-digit', minute: '2-digit'})}`}>
                            {event.start.toLocaleTimeString('fr-FR', {hour: '2-digit', minute: '2-digit'})} {event.extendedProps.patientName.split(' ')[0]}
                          </div>
                        ))}
                        {dayEvents.length > 2 && <div className="text-xs text-gray-500 dark:text-gray-400">+{dayEvents.length - 2} autres</div>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Rendez-vous du jour sélectionné */}
            {selectedDate && (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                  Rendez-vous du {selectedDate.toLocaleDateString('fr-FR', {weekday:'long', day:'numeric', month:'long', year:'numeric'})}
                </h3>
                {selectedEvents.length === 0 ? (
                  <p className="text-gray-500 dark:text-gray-400">Aucun rendez-vous pour cette date</p>
                ) : (
                  <div className="space-y-3">
                    {selectedEvents.map(event => (
                      <div key={event.id} className="border rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <FiClock className="h-4 w-4 text-gray-500" />
                              <span className="font-medium text-gray-800 dark:text-white">
                                {event.start.toLocaleTimeString('fr-FR', {hour:'2-digit', minute:'2-digit'})} - {event.end.toLocaleTimeString('fr-FR', {hour:'2-digit', minute:'2-digit'})}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 mb-1">
                              <FiUser className="h-4 w-4 text-gray-500" />
                              <span className="text-gray-700 dark:text-gray-300">{event.extendedProps.patientName}</span>
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                              Docteur: {event.extendedProps.doctorName}
                            </div>
                            {event.extendedProps.reason && <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Raison: {event.extendedProps.reason}</div>}
                          </div>
                          <div className="flex flex-col items-end gap-2">
                            <span className="px-2 py-1 rounded text-xs font-medium" style={{backgroundColor: event.backgroundColor, color:'white'}}>
                              {event.extendedProps.status}
                            </span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              {event.extendedProps.type === 'IN_PERSON' ? 'En personne' : 'Vidéo'}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
