import { useState, useEffect } from 'react';
import { supabase } from "./lib/supabase";
import { AppProvider, useApp } from './context/AppContext';
import Toast from './components/Toast';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import Habits from './components/Habits';
import Social from './components/Social';
import Compare from './components/Compare';
import Leaderboards from './components/Leaderboards';
import Challenges from './components/Challenges';
import CalendarView from './components/CalendarView';
import Analytics from './components/Analytics';
import FocusJournal from './components/FocusJournal';
import Reports from './components/Reports';
import SettingsView from './components/SettingsView';
import * as Icons from 'lucide-react';

function AppShell() {
  const { db, activeTab, setActiveTab, toasts, syncAuthUser } = useApp();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showCreateHabitModal, setShowCreateHabitModal] = useState(false);

  // Sync theme on app launch
  useEffect(() => {
    const userTheme = db.user.theme || 'dark';
    document.documentElement.setAttribute('data-theme', userTheme);
  }, [db.user.theme]);

  // Auth state sync
  useEffect(() => {
    const handleSync = (session) => {
      if (session?.user) {
        syncAuthUser({
          id: session.user.id,
          email: session.user.email,
          username: session.user.user_metadata?.username,
          fullName: session.user.user_metadata?.full_name,
          avatar: session.user.user_metadata?.avatar_url
        });
      }
    };

    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsAuthenticated(!!session);
      handleSync(session);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setIsAuthenticated(!!session);
        handleSync(session);
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, [syncAuthUser]);

  if (!isAuthenticated) {
    return <Auth onAuthSuccess={() => setIsAuthenticated(true)} />;
  }

  // Sidebar Items
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Icons.LayoutDashboard },
    { id: 'habits', label: 'Habits', icon: Icons.BookmarkCheck },
    { id: 'social', label: 'Social Feed', icon: Icons.Users },
    { id: 'compare', label: 'Compare Tab', icon: Icons.ArrowLeftRight },
    { id: 'leaderboards', label: 'Leaderboards', icon: Icons.Trophy },
    { id: 'challenges', label: 'Challenges', icon: Icons.Award },
    { id: 'calendar', label: 'Logs & Grid', icon: Icons.CalendarRange },
    { id: 'analytics', label: 'Insights & AI', icon: Icons.TrendingUp },
    { id: 'focus', label: 'Focus & Mood', icon: Icons.Clock },
    { id: 'reports', label: 'Reports', icon: Icons.FileSpreadsheet },
    { id: 'settings', label: 'Settings', icon: Icons.Settings }
  ];

  return (
    <div className="app-container">
      
      {/* Sidebar - Desktop Layout */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">L</div>
          <span>lock in</span>
        </div>

        <ul className="sidebar-menu">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.id}
                className={`sidebar-item ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </li>
            );
          })}
        </ul>

        {/* User Card Widget */}
        <div className="sidebar-footer" onClick={() => setActiveTab('settings')} style={{ cursor: 'pointer' }}>
          <img src={db.user.avatar} alt="Avatar" className="sidebar-avatar" />
          <div className="sidebar-user-info">
            <span className="sidebar-user-name">{db.user.fullName}</span>
            <span className="sidebar-user-level">{db.user.level}</span>
          </div>
        </div>
      </aside>

      {/* Mobile Nav Bar - Hidden on Desktop */}
      <nav className="mobile-nav">
        {[
          { id: 'dashboard', label: 'Home', icon: Icons.LayoutDashboard },
          { id: 'habits', label: 'Habits', icon: Icons.BookmarkCheck },
          { id: 'social', label: 'Social', icon: Icons.Users },
          { id: 'compare', label: 'Compare', icon: Icons.ArrowLeftRight },
          { id: 'focus', label: 'Focus', icon: Icons.Clock }
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              className={`mobile-nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </div>
          );
        })}
      </nav>

      {/* Main Content Layout */}
      <main className="main-content">
        
        {/* Render Views */}
        {activeTab === 'dashboard' && (
          <Dashboard onCreateHabitClick={() => setShowCreateHabitModal(true)} />
        )}
        
        {activeTab === 'habits' && (
          <Habits
            showModal={showCreateHabitModal}
            onCloseModal={() => setShowCreateHabitModal(!showCreateHabitModal)}
          />
        )}
        
        {activeTab === 'social' && <Social />}
        
        {activeTab === 'compare' && <Compare />}
        
        {activeTab === 'leaderboards' && <Leaderboards />}
        
        {activeTab === 'challenges' && <Challenges />}
        
        {activeTab === 'calendar' && <CalendarView />}
        
        {activeTab === 'analytics' && <Analytics />}
        
        {activeTab === 'focus' && <FocusJournal />}
        
        {activeTab === 'reports' && <Reports />}
        
        {activeTab === 'settings' && (
          <SettingsView onLogOut={async () => {
            await supabase.auth.signOut();
            setIsAuthenticated(false);
          }} />
        )}
      </main>

      {/* Modal logic trigger helper for mobile view */}
      {showCreateHabitModal && activeTab !== 'habits' && (
        <Habits
          showModal={showCreateHabitModal}
          onCloseModal={() => setShowCreateHabitModal(false)}
        />
      )}

      {/* Toast Alert System overlay */}
      <Toast toasts={toasts} />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
