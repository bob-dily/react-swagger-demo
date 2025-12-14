import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from 'react-query'
import axios from 'axios'
import './index.css'
import App from './App.tsx'

// Configure axios defaults with base URL from environment
// Using REACT_APP_API_BASE_URL as defined in .env file
const baseURL = import.meta.env.REACT_APP_API_BASE_URL || 'http://localhost:3000';

axios.defaults.baseURL = baseURL;

const queryClient = new QueryClient()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
)
