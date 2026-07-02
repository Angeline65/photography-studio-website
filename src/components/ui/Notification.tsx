'use client';

import { Toaster } from 'react-hot-toast';

export default function Notification() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          background: '#1a1a1a',
          color: '#f5f0eb',
          border: '1px solid #2a2a2a',
          borderRadius: '12px',
          fontSize: '14px',
        },
        success: {
          iconTheme: {
            primary: '#c9a96e',
            secondary: '#0a0a0a',
          },
        },
        error: {
          iconTheme: {
            primary: '#ef4444',
            secondary: '#0a0a0a',
          },
        },
      }}
    />
  );
}
