import { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_USERS } from '../data/seedData';

const AuthContext = createContext(null);

const USERS_KEY = 'campusx_users';
const SESSION_KEY = 'campusx_session';

async function sha256(text) {
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem(USERS_KEY);
    const parsed = saved ? JSON.parse(saved) : INITIAL_USERS;
    const filtered = parsed.filter((u) => u.email.toLowerCase() !== 'admin@campusx.edu');
    const adminSeed = INITIAL_USERS.find((u) => u.email === 'rithvikamiriyala@gmail.com');
    const hasAdmin = filtered.some((u) => u.email.toLowerCase() === 'rithvikamiriyala@gmail.com');
    return hasAdmin
      ? filtered.map((u) =>
          u.email.toLowerCase() === 'rithvikamiriyala@gmail.com'
            ? { ...u, role: 'ADMIN', active: true, passwordHash: adminSeed.passwordHash }
            : u
        )
      : [...filtered, adminSeed];
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem(SESSION_KEY);
    if (!saved) return null;
    const parsed = JSON.parse(saved);
    if (parsed?.email?.toLowerCase() === 'admin@campusx.edu') {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }
    return parsed;
  });

  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  }, [currentUser]);

  const login = async (email, password) => {
    const normalized = email.trim().toLowerCase();
    const user = users.find((u) => u.email.toLowerCase() === normalized);
    if (!user) {
      throw new Error('No account found for that email address.');
    }
    if (!user.active) {
      throw new Error('This account has been deactivated by an administrator.');
    }
    const hashed = await sha256(password);
    if (user.passwordHash !== hashed) {
      throw new Error('Incorrect email or password.');
    }
    const activeSessionUser = { ...user, active: true };
    setCurrentUser(activeSessionUser);
    return activeSessionUser;
  };

  const register = async ({ fullName, email, password, branch, academicYear }) => {
    const normalized = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
      throw new Error('Please enter a valid email address.');
    }
    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters.');
    }
    if (users.some((u) => u.email.toLowerCase() === normalized)) {
      throw new Error('An account with this email already exists.');
    }

    const passwordHash = await sha256(password);
    const initials = fullName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || '')
      .join('');

    const newUser = {
      id: `u-${Date.now()}`,
      fullName: fullName.trim(),
      email: normalized,
      passwordHash,
      role: 'STUDENT',
      branch,
      academicYear,
      bio: '',
      skills: [],
      achievements: [],
      certifications: [],
      githubUrl: '',
      linkedinUrl: '',
      avatarInitials: initials || 'CX',
      active: true,
      createdAt: new Date().toISOString(),
    };

    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    return newUser;
  };

  const resetPassword = async (email, newPassword) => {
    const normalized = email.trim().toLowerCase();
    const idx = users.findIndex((u) => u.email.toLowerCase() === normalized);
    if (idx === -1) {
      throw new Error('No account found with that email.');
    }
    if (newPassword.length < 6) {
      throw new Error('New password must be at least 6 characters.');
    }
    const passwordHash = await sha256(newPassword);
    setUsers((prev) =>
      prev.map((u, i) => (i === idx ? { ...u, passwordHash } : u))
    );
  };

  const updateProfile = (updates) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...updates };
    setCurrentUser(updated);
    setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
  };

  const toggleUserStatus = (userId) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, active: !u.active } : u))
    );
  };

  const logout = () => {
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        users,
        currentUser,
        login,
        register,
        resetPassword,
        updateProfile,
        toggleUserStatus,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
