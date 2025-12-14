import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import { useGetConfig } from '../generated/hooks/config/config.hooks';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  // Using the generated hook to get config data
  // For this example, we'll pass userId 1 as an example
  const { data: configData, isLoading, isError, error } = useGetConfig({ userId: 1 });

  return (
    <>
      <h1>Vite + React with API</h1>

      {/* Display user config information */}
      <div className="user-config-section">
        <h2>User Configuration</h2>
        {isLoading ? (
          <p>Loading user configuration...</p>
        ) : isError ? (
          <p>Error loading configuration: {error?.message}</p>
        ) : configData ? (
          <div className="config-display">
            {(Array.isArray(configData) ? configData : [configData]).map((config, index) => (
              <div key={index} className="config-item">
                <h3>User ID: {config.userId}</h3>
                <p><strong>Theme:</strong> {config.theme}</p>
                <p><strong>Language:</strong> {config.language}</p>

                <h4>Notification Settings:</h4>
                <ul>
                  <li>Email: {config.notifications.email ? 'On' : 'Off'}</li>
                  <li>Push: {config.notifications.push ? 'On' : 'Off'}</li>
                  <li>SMS: {config.notifications.sms ? 'On' : 'Off'}</li>
                </ul>

                <h4>Preferences:</h4>
                <ul>
                  <li>Night Mode: {config.preferences.nightMode ? 'On' : 'Off'}</li>
                  <li>Font Size: {config.preferences.fontSize}</li>
                  <li>Animations: {config.preferences.animations ? 'On' : 'Off'}</li>
                  <li>Timezone: {config.preferences.timezone}</li>
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <p>No configuration data available.</p>
        )}
      </div>
    </>
  );
}

export default App
