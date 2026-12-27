import { Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import EmptyState from '../components/ui/EmptyState';

export default function MyEvents() {
  const { currentUser } = useAuth();
  const { events, cancelEventRegistration } = useData();
  const { addToast } = useToast();

  const myEvents = events.filter((e) => e.registeredUserIds.includes(currentUser.id));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">My Registered Events</h1>
          <p className="text-sm text-[#858398]">Manage your upcoming campus event seats</p>
        </div>
        <Link to="/events" className="cx-btn-secondary">
          Browse Events
        </Link>
      </div>

      {myEvents.length === 0 ? (
        <EmptyState
          icon={Calendar}
          title="No registered events yet"
          description="Explore upcoming workshops, hackathons, and seminars to reserve a seat."
          action={
            <Link to="/events" className="cx-btn-primary">
              Explore Events
            </Link>
          }
        />
      ) : (
        <div className="space-y-4">
          {myEvents.map((ev) => (
            <div key={ev.id} className="cx-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-medium text-[#8064E9]">{ev.category}</span>
                <h2 className="text-base font-semibold mt-0.5">{ev.title}</h2>
                <p className="text-xs text-[#858398] mt-1">
                  {ev.date} • {ev.time} • {ev.venue}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Link to={`/events/${ev.id}`} className="cx-btn-secondary">
                  View Details
                </Link>
                <button
                  onClick={() => {
                    cancelEventRegistration(ev.id, currentUser.id);
                    addToast(`Cancelled registration for ${ev.title}`, 'info');
                  }}
                  className="cx-btn-secondary text-rose-600"
                >
                  Cancel
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
