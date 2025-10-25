import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import { useFileSystem } from '../../hooks/useFileSystem';

const RenameModal = ({ itemId, onClose }) => {
  const { items, renameItemById } = useFileSystem();
  const item = items[itemId];
  
  const [name, setName] = useState(item?.name || '');
  const [error, setError] = useState('');

  useEffect(() => {
    if (item) {
      setName(item.name);
    }
  }, [item]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (name === item.name) {
      onClose();
      return;
    }
    
    const result = renameItemById(itemId, name);
    
    if (result.success) {
      onClose();
    } else {
      setError(result.errors[0]);
    }
  };

  if (!item) return null;

  const isFolder = item.type === 'folder';

  return (
    <Dialog open={true} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <EditIcon color="primary" />
        <span>Rename {isFolder ? 'Folder' : 'File'}</span>
      </DialogTitle>

      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Current name: <strong>{item.name}</strong>
            </Typography>
          </Box>

          <TextField
            autoFocus
            fullWidth
            label="New Name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError('');
            }}
            error={!!error}
            helperText={error}
            onFocus={(e) => {
              if (!isFolder && name.includes('.')) {
                const dotIndex = name.lastIndexOf('.');
                e.target.setSelectionRange(0, dotIndex);
              } else {
                e.target.select();
              }
            }}
          />
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose}>Cancel</Button>
          <Button
            type="submit"
            variant="contained"
            disabled={!name.trim() || name === item.name}
          >
            Rename
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default RenameModal;
