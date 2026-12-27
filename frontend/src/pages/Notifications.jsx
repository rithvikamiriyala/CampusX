import { Bell, CheckCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import EmptyState from '../components/ui/EmptyState';

export default function Notifications() {
  const { currentUser } = useAuth();
  const { notifications, markNotificationRead, markAllNotificationsRead } = useData();
  const { addToast } = useToast();

  const mine = notifications.filter((n) => n.userId === currentUser.id);

  return (
    <div className="max-w-3xl space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Notifications</h1>
          <p className="text-sm text-[#858398]">Event updates, project requests, and reminders</p>
        </div>
        {mine.some((n) => !n.read) && (
          <button
            onClick={() => {
              markAllNotificationsRead(currentUser.id);
              addToast('All notifications marked as read');
            }}
            className="cx-btn-secondary"
          >
            <CheckCheck className="w-4 h-4" strokeWidth={1.5} />
            Mark all as read
          </button>
        )}
      </div>

      {mine.length === 0 ? (
        <EmptyState
          icon={Bell}
          title="No notifications"
          description="You are all caught up on campus updates."
        />
      ) : (
        <div className="space-y-3">
          {mine.map((n) => (
            <div
              key={n.id}
              onClick={() => markNotificationRead(n.id)}
              className={`cx-card p-4 cursor-pointer flex items-start justify-between gap-4 ${
                !n.read ? 'border-l-2 border-l-[#8064E9]' : 'opacity-80'
              }`}
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium text-[#8064E9]">{n.category}</span>
                  {!n.read && <span className="w-2 h-2 rounded-full bg-[#8064E9]" />}
                </div>
                <p className="text-sm font-medium">{n.title}</p>
                <p className="text-xs text-[#858398] mt-0.5">{n.message}</p>
              </div>
              <span className="text-xs text-[#858398] shrink-0">
                {n.read ? 'Read' : 'Unread'}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
