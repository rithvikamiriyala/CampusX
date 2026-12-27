import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, MapPin, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';

export default function EventDetail() {
  const { id } = useParams();
  const { currentUser } = useAuth();
  const { events, registerForEvent, cancelEventRegistration } = useData();
  const { addToast } = useToast();

  const ev = events.find((e) => e.id === id);

  if (!ev) {
    return (
      <div className="cx-card p-8 text-center">
        <h1 className="text-lg font-semibold mb-2">Event not found</h1>
        <Link to="/events" className="cx-btn-primary mt-2">
          Back to Events
        </Link>
      </div>
    );
  }

  const isRegistered = ev.registeredUserIds.includes(currentUser.id);
  const isFull = ev.registeredUserIds.length >= ev.capacity;

  const handleAction = () => {
    try {
      if (isRegistered) {
        cancelEventRegistration(ev.id, currentUser.id);
        addToast('Registration cancelled', 'info');
      } else {
        registerForEvent(ev.id, currentUser.id);
        addToast('Successfully registered!');
      }
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  return (
    <div className="max-w-3xl space-y-6">
      <Link to="/events" className="inline-flex items-center gap-2 text-sm text-[#858398] hover:text-[#25233A] dark:hover:text-white">
        <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
        Back to Events
      </Link>

      <div className="cx-card p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="px-3 py-1 rounded-md bg-[#F0ECFF] dark:bg-[#8064E9]/20 text-[#8064E9] text-xs font-medium">
            {ev.category}
          </span>
          <span className="text-sm font-medium text-[#858398]">
            Status: {isRegistered ? 'Registered' : 'Not registered'}
          </span>
        </div>

        <div>
          <h1 className="text-2xl font-semibold mb-3">{ev.title}</h1>
          <p className="text-sm text-[#858398] leading-relaxed">{ev.description}</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 p-4 rounded-xl bg-[#F8F7FC] dark:bg-[#13121D] border border-[#25233A]/10 dark:border-white/10 text-sm">
          <p className="flex items-center gap-2.5">
            <Calendar className="w-4 h-4 text-[#8064E9]" strokeWidth={1.5} />
            <span>{ev.date}</span>
          </p>
          <p className="flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-[#8064E9]" strokeWidth={1.5} />
            <span>{ev.time}</span>
          </p>
          <p className="flex items-center gap-2.5">
            <MapPin className="w-4 h-4 text-[#8064E9]" strokeWidth={1.5} />
            <span>{ev.venue}</span>
          </p>
          <p className="flex items-center gap-2.5">
            <Users className="w-4 h-4 text-[#8064E9]" strokeWidth={1.5} />
            <span>{ev.registeredUserIds.length} / {ev.capacity} registered</span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleAction}
            disabled={!isRegistered && isFull}
            className={isRegistered ? 'cx-btn-secondary' : 'cx-btn-primary'}
          >
            {isRegistered ? 'Cancel Registration' : isFull ? 'Capacity Full' : 'Confirm Registration'}
          </button>
          <Link to="/my-events" className="cx-btn-secondary">
            My Registered Events
          </Link>
        </div>
      </div>
    </div>
  );
}
