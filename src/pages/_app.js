import '../styles/globals.css';
import { AuthProvider } from '../context/AuthContext';
import { Toaster } from 'react-hot-toast';

export default function App({ Component, pageProps }) {
  return (
    <AuthProvider>
      <Toaster position="top-right" toastOptions={{ style: { background: '#262929', color: '#f9f9fb', border: '1px solid #3a3d4a' } }} />
      <Component {...pageProps} />
    </AuthProvider>
  );
}
