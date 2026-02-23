import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

const STORAGE_KEY = "codelab_users";
const SESSION_KEY = "codelab_session";

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
      return {};
    }
  });

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const session = localStorage.getItem(SESSION_KEY);
      return session ? JSON.parse(session) : null;
    } catch {
      return null;
    }
  });

  // Persist users
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  }, [users]);

  // Persist session
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  }, [currentUser]);

  // Sync currentUser from users (keeps retries/progress fresh)
  const getUser = (username) => users[username] || null;

  const register = ({ username, email, password, avatar }) => {
    if (users[username]) {
      return { success: false, error: "Username already exists." };
    }
    const emailExists = Object.values(users).some((u) => u.email === email);
    if (emailExists) {
      return { success: false, error: "Email is already registered." };
    }
    const newUser = {
      username,
      email,
      password,
      avatar: avatar || "🧑‍💻",
      joinedAt: new Date().toISOString(),
      retries: {}, // { [challengeId]: number }
      completed: [], // [challengeId]
      score: 0,
    };
    setUsers((prev) => ({ ...prev, [username]: newUser }));
    setCurrentUser(newUser);
    return { success: true };
  };

  const login = (username, password) => {
    const user = users[username];
    if (!user) return { success: false, error: "Username not found." };
    if (user.password !== password)
      return { success: false, error: "Incorrect password." };
    setCurrentUser(user);
    return { success: true };
  };

  const logout = () => setCurrentUser(null);

  const useAttempt = (challengeId) => {
    if (!currentUser) return;
    const prev = users[currentUser.username]?.retries?.[challengeId] ?? 0;
    const updated = {
      ...users[currentUser.username],
      retries: {
        ...users[currentUser.username].retries,
        [challengeId]: prev + 1,
      },
    };
    setUsers((u) => ({ ...u, [currentUser.username]: updated }));
    setCurrentUser(updated);
  };

  const markCompleted = (challengeId) => {
    if (!currentUser) return;
    const user = users[currentUser.username];
    if (user.completed.includes(challengeId)) return;
    const updated = {
      ...user,
      completed: [...user.completed, challengeId],
      score: user.score + 10,
    };
    setUsers((u) => ({ ...u, [currentUser.username]: updated }));
    setCurrentUser(updated);
  };

  const getAttemptsUsed = (challengeId) => {
    if (!currentUser) return 0;
    return users[currentUser.username]?.retries?.[challengeId] ?? 0;
  };

  const getAttemptsLeft = (challengeId) => {
    return Math.max(0, 5 - getAttemptsUsed(challengeId));
  };

  const isCompleted = (challengeId) => {
    if (!currentUser) return false;
    return (
      users[currentUser.username]?.completed?.includes(challengeId) ?? false
    );
  };

  const refillAttempts = (challengeId) => {
    if (!currentUser) return { success: false, error: 'Not logged in.' };
    const user = users[currentUser.username];
    if ((user.score ?? 0) < 10) {
      return { success: false, error: 'Not enough points! You need at least 10 points to refill attempts.' };
    }
    const updated = {
      ...user,
      score: user.score - 10,
      retries: {
        ...user.retries,
        [challengeId]: 0,
      },
    };
    setUsers((u) => ({ ...u, [currentUser.username]: updated }));
    setCurrentUser(updated);
    return { success: true };
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthenticated: !!currentUser,
        register,
        login,
        logout,
        useAttempt,
        markCompleted,
        getAttemptsUsed,
        getAttemptsLeft,
        isCompleted,
        refillAttempts,
        getUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
