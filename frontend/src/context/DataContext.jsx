import { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_ANNOUNCEMENTS,
  INITIAL_EVENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_OPPORTUNITIES,
  INITIAL_POSTS,
  INITIAL_PROJECTS,
  INITIAL_RESOURCES,
} from '../data/seedData';

const DataContext = createContext(null);

function usePersistedState(key, initialValue) {
  const [state, setState] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : initialValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state));
  }, [key, state]);

  return [state, setState];
}

export function DataProvider({ children }) {
  const [events, setEvents] = usePersistedState('campusx_events', INITIAL_EVENTS);
  const [resources, setResources] = usePersistedState('campusx_resources', INITIAL_RESOURCES);

  useEffect(() => {
    const seedMap = Object.fromEntries(INITIAL_RESOURCES.map((r) => [r.id, r.fileUrl]));
    setResources((prev) => {
      let changed = false;
      const next = prev.map((r) => {
        if (seedMap[r.id] && r.fileUrl !== seedMap[r.id]) {
          changed = true;
          return { ...r, fileUrl: seedMap[r.id] };
        }
        return r;
      });
      return changed ? next : prev;
    });
  }, []);
  const [projects, setProjects] = usePersistedState('campusx_projects', INITIAL_PROJECTS);
  const [opportunities, setOpportunities] = usePersistedState('campusx_opportunities', INITIAL_OPPORTUNITIES);
  const [posts, setPosts] = usePersistedState('campusx_posts', INITIAL_POSTS);
  const [announcements, setAnnouncements] = usePersistedState('campusx_announcements', INITIAL_ANNOUNCEMENTS);
  const [notifications, setNotifications] = usePersistedState('campusx_notifications', INITIAL_NOTIFICATIONS);
  const [bookmarkedResourceIds, setBookmarkedResourceIds] = usePersistedState('campusx_bm_res', ['res-1']);
  const [savedOpportunityIds, setSavedOpportunityIds] = usePersistedState('campusx_bm_opp', ['opp-1']);

  const pushNotification = (userId, category, title, message) => {
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        userId,
        category,
        title,
        message,
        read: false,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
  };

  // Events
  const registerForEvent = (eventId, userId) => {
    const ev = events.find((e) => e.id === eventId);
    if (!ev) throw new Error('Event not found.');
    if (ev.registeredUserIds.includes(userId)) {
      throw new Error('You are already registered for this event.');
    }
    if (ev.registeredUserIds.length >= ev.capacity) {
      throw new Error('This event has reached full capacity.');
    }
    setEvents((prev) =>
      prev.map((e) =>
        e.id === eventId
          ? { ...e, registeredUserIds: [...e.registeredUserIds, userId] }
          : e
      )
    );
    pushNotification(
      userId,
      'Event',
      `Registration confirmed: ${ev.title}`,
      `${ev.date} • ${ev.venue}`
    );
  };

  const cancelEventRegistration = (eventId, userId) => {
    const ev = events.find((e) => e.id === eventId);
    setEvents((prev) =>
      prev.map((e) =>
        e.id === eventId
          ? { ...e, registeredUserIds: e.registeredUserIds.filter((id) => id !== userId) }
          : e
      )
    );
    if (ev) {
      pushNotification(
        userId,
        'Event',
        `Registration cancelled: ${ev.title}`,
        'Your seat has been released.'
      );
    }
  };

  const saveEvent = (eventData) => {
    if (eventData.id) {
      setEvents((prev) => prev.map((e) => (e.id === eventData.id ? { ...e, ...eventData } : e)));
    } else {
      setEvents((prev) => [
        {
          ...eventData,
          id: `ev-${Date.now()}`,
          registeredUserIds: [],
          status: 'UPCOMING',
        },
        ...prev,
      ]);
    }
  };

  const deleteEvent = (eventId) => {
    setEvents((prev) => prev.filter((e) => e.id !== eventId));
  };

  // Study Hub
  const addResource = (resource) => {
    setResources((prev) => [
      {
        ...resource,
        id: `res-${Date.now()}`,
        uploadedAt: new Date().toISOString().slice(0, 10),
        approved: false,
        downloads: 0,
      },
      ...prev,
    ]);
  };

  const approveResource = (resourceId) => {
    setResources((prev) =>
      prev.map((r) => (r.id === resourceId ? { ...r, approved: true } : r))
    );
  };

  const deleteResource = (resourceId) => {
    setResources((prev) => prev.filter((r) => r.id !== resourceId));
  };

  const incrementDownload = (resourceId) => {
    setResources((prev) =>
      prev.map((r) => (r.id === resourceId ? { ...r, downloads: r.downloads + 1 } : r))
    );
  };

  const toggleResourceBookmark = (resourceId) => {
    setBookmarkedResourceIds((prev) =>
      prev.includes(resourceId) ? prev.filter((id) => id !== resourceId) : [...prev, resourceId]
    );
  };

  // Projects
  const createProject = (projectData, user) => {
    setProjects((prev) => [
      {
        ...projectData,
        id: `proj-${Date.now()}`,
        ownerId: user.id,
        ownerName: user.fullName,
        members: [{ id: user.id, name: user.fullName, role: 'Project Lead', branch: user.branch }],
        joinRequests: [],
        createdAt: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
  };

  const requestJoinProject = (projectId, user, message) => {
    const project = projects.find((p) => p.id === projectId);
    if (!project) return;
    if (project.members.some((m) => m.id === user.id)) {
      throw new Error('You are already a member of this project.');
    }
    if (project.joinRequests.some((r) => r.userId === user.id && r.status === 'PENDING')) {
      throw new Error('You already have a pending join request.');
    }
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? {
              ...p,
              joinRequests: [
                ...p.joinRequests,
                {
                  id: `jr-${Date.now()}`,
                  userId: user.id,
                  userName: user.fullName,
                  branch: user.branch,
                  message: message || 'Interested in contributing to this project.',
                  status: 'PENDING',
                },
              ],
            }
          : p
      )
    );
    pushNotification(
      project.ownerId,
      'Project',
      `New join request from ${user.fullName}`,
      `${user.fullName} requested to join ${project.title}.`
    );
  };

  const handleJoinRequest = (projectId, requestId, action) => {
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id !== projectId) return p;
        const req = p.joinRequests.find((r) => r.id === requestId);
        const updatedRequests = p.joinRequests.map((r) =>
          r.id === requestId ? { ...r, status: action } : r
        );
        const updatedMembers =
          action === 'ACCEPTED' && req
            ? [...p.members, { id: req.userId, name: req.userName, role: 'Contributor', branch: req.branch }]
            : p.members;
        if (req) {
          pushNotification(
            req.userId,
            'Project',
            `Project request ${action.toLowerCase()}`,
            `Your request to join ${p.title} was ${action.toLowerCase()}.`
          );
        }
        return { ...p, joinRequests: updatedRequests, members: updatedMembers };
      })
    );
  };

  // Opportunities
  const toggleSaveOpportunity = (oppId) => {
    setSavedOpportunityIds((prev) =>
      prev.includes(oppId) ? prev.filter((id) => id !== oppId) : [...prev, oppId]
    );
  };

  const addOpportunity = (opp) => {
    setOpportunities((prev) => [
      { ...opp, id: `opp-${Date.now()}`, isSample: false },
      ...prev,
    ]);
  };

  const deleteOpportunity = (oppId) => {
    setOpportunities((prev) => prev.filter((o) => o.id !== oppId));
  };

  // Community
  const createPost = (postData, user) => {
    setPosts((prev) => [
      {
        ...postData,
        id: `post-${Date.now()}`,
        authorId: user.id,
        authorName: user.fullName,
        authorBranch: `${user.branch} • ${user.academicYear}`,
        createdAt: new Date().toISOString(),
        likes: [],
        comments: [],
        reports: [],
      },
      ...prev,
    ]);
  };

  const toggleLikePost = (postId, userId) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== postId) return p;
        const liked = p.likes.includes(userId);
        return {
          ...p,
          likes: liked ? p.likes.filter((id) => id !== userId) : [...p.likes, userId],
        };
      })
    );
  };

  const addComment = (postId, user, text) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: `c-${Date.now()}`,
                  authorId: user.id,
                  authorName: user.fullName,
                  text,
                  createdAt: new Date().toISOString(),
                },
              ],
            }
          : p
      )
    );
  };

  const deletePost = (postId) => {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
  };

  const reportPost = (postId, userId, reason) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              reports: [...p.reports, { id: `rep-${Date.now()}`, userId, reason, createdAt: new Date().toISOString() }],
            }
          : p
      )
    );
  };

  const dismissPostReports = (postId) => {
    setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, reports: [] } : p)));
  };

  // Announcements & Notifications
  const addAnnouncement = (title, body) => {
    setAnnouncements((prev) => [
      { id: `ann-${Date.now()}`, title, body, createdAt: new Date().toISOString().slice(0, 10) },
      ...prev,
    ]);
  };

  const deleteAnnouncement = (id) => {
    setAnnouncements((prev) => prev.filter((a) => a.id !== id));
  };

  const markNotificationRead = (id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = (userId) => {
    setNotifications((prev) =>
      prev.map((n) => (n.userId === userId ? { ...n, read: true } : n))
    );
  };

  return (
    <DataContext.Provider
      value={{
        events,
        resources,
        projects,
        opportunities,
        posts,
        announcements,
        notifications,
        bookmarkedResourceIds,
        savedOpportunityIds,
        registerForEvent,
        cancelEventRegistration,
        saveEvent,
        deleteEvent,
        addResource,
        approveResource,
        deleteResource,
        incrementDownload,
        toggleResourceBookmark,
        createProject,
        requestJoinProject,
        handleJoinRequest,
        toggleSaveOpportunity,
        addOpportunity,
        deleteOpportunity,
        createPost,
        toggleLikePost,
        addComment,
        deletePost,
        reportPost,
        dismissPostReports,
        addAnnouncement,
        deleteAnnouncement,
        markNotificationRead,
        markAllNotificationsRead,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  return useContext(DataContext);
}
