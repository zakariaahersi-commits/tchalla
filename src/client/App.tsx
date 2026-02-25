import { AppProvider, useApp } from './state';
import LandingPage from './pages/LandingPage';
import IntakePage from './pages/IntakePage';
import DashboardPage from './pages/DashboardPage';
import DecisionPage from './pages/DecisionPage';
import './App.css';

function AppRouter() {
  const { state, dispatch } = useApp();

  const renderPage = () => {
    switch (state.page) {
      case 'intake':
        return <IntakePage />;
      case 'dashboard':
        return <DashboardPage />;
      case 'decision':
        return <DecisionPage />;
      default:
        return <LandingPage />;
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div
          className="header-brand"
          onClick={() =>
            dispatch({ type: 'SET_PAGE', page: state.challenge ? 'dashboard' : 'landing' })
          }
        >
          <h1>SHIPPA</h1>
          <span className="header-tag">BETA</span>
        </div>
        {state.challenge && (
          <div className="header-nav">
            <button onClick={() => dispatch({ type: 'SET_PAGE', page: 'dashboard' })}>
              Dashboard
            </button>
          </div>
        )}
      </header>
      <main className="app-main">{renderPage()}</main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}
