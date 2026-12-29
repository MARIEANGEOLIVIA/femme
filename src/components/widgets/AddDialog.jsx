import { useState } from 'react';
import { Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, TextField } from '@mui/material';
import AddRoundedIcon from '@mui/icons-material/AddRounded';

// Bouton d'ajout et son formulaire.
// fields : [{ name, label, initial, options, props }], `props` étant passé à TextField.
export default function AddDialog({ label, fields, onSubmit }) {
  const [values, setValues] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const open = () => {
    setValues(Object.fromEntries(fields.map((f) => [f.name, f.initial ?? ''])));
    setError('');
  };
  const close = () => setValues(null);

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSubmit(values);
      close();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={open}>{label}</Button>
      <Dialog open={Boolean(values)} onClose={close} fullWidth maxWidth="xs">
        {values && (
          <Box component="form" onSubmit={submit}>
            <DialogTitle>{label}</DialogTitle>
            <DialogContent sx={{ display: 'grid', gap: 2 }}>
              {error && <Alert severity="error">{error}</Alert>}
              {fields.map(({ name, label: fieldLabel, type, required, options, props }, i) => (
                <TextField
                  key={name}
                  label={fieldLabel}
                  type={type}
                  required={required}
                  select={Boolean(options)}
                  autoFocus={i === 0}
                  value={values[name]}
                  onChange={(e) => setValues({ ...values, [name]: e.target.value })}
                  slotProps={{ inputLabel: type === 'date' || type === 'time' ? { shrink: true } : undefined }}
                  sx={{ mt: i === 0 && !error ? 1 : 0 }}
                  {...props}
                >
                  {options?.map(([value, text]) => <MenuItem key={value} value={value}>{text}</MenuItem>)}
                </TextField>
              ))}
            </DialogContent>
            <DialogActions sx={{ px: 3, pb: 2.5 }}>
              <Button onClick={close}>Annuler</Button>
              <Button type="submit" variant="contained" disabled={saving}>{saving ? 'Enregistrement…' : 'Enregistrer'}</Button>
            </DialogActions>
          </Box>
        )}
      </Dialog>
    </>
  );
}
