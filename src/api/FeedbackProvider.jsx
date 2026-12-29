import { useCallback, useState } from 'react';
import { Alert, Snackbar } from '@mui/material';
import { FeedbackContext } from './feedback';

export default function FeedbackProvider({ children }) {
  const [message, setMessage] = useState('');
  const [open, setOpen] = useState(false);

  const attempt = useCallback(async (action, onError) => {
    try {
      await action();
      return true;
    } catch (error) {
      setMessage(error.message);
      setOpen(true);
      onError?.();
      return false;
    }
  }, []);

  return (
    <FeedbackContext.Provider value={attempt}>
      {children}
      <Snackbar open={open} autoHideDuration={5000} onClose={() => setOpen(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity="error" variant="filled" onClose={() => setOpen(false)}>{message}</Alert>
      </Snackbar>
    </FeedbackContext.Provider>
  );
}
