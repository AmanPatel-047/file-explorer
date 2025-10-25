import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  Alert,
} from '@mui/material';
import CreateNewFolderIcon from '@mui/icons-material/CreateNewFolder';
import NoteAddIcon from '@mui/icons-material/NoteAdd';
import { useFileSystem } from '../../hooks/useFileSystem';

const CreateModal = ({ type, parentId, onClose }) => {
  const { createNewItem } = useFileSystem();
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const result = createNewItem(parentId, name, type);
    
    if (result.success) {
      onClose();
    } else {
      setError(result.errors[0]);
    }
  };

  const isFolder = type === 'folder';

  return (
    <Dialog open={true} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        {isFolder ? (
          <CreateNewFolderIcon color="primary" />
        ) : (
          <NoteAddIcon color="primary" />
        )}
        <span>Create New {isFolder ? 'Folder' : 'File'}</span>
      </DialogTitle>

      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Enter a name for the new {isFolder ? 'folder' : 'file'}
              {!isFolder && ' (include file extension, e.g., .txt, .js)'}
            </Typography>
          </Box>

          <TextField
            autoFocus
            fullWidth
            label={`${isFolder ? 'Folder' : 'File'} Name`}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError('');
            }}
            placeholder={isFolder ? 'New Folder' : 'document.txt'}
            error={!!error}
            helperText={error}
          />

          {!isFolder && (
            <Alert severity="info" sx={{ mt: 2 }}>
              <Typography variant="caption">
                <strong>Supported extensions:</strong> .txt, .js, .jsx, .ts, .tsx, .json, .md, .html, .css, .pdf, .doc, .docx, etc.
              </Typography>
            </Alert>
          )}
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose}>Cancel</Button>
          <Button
            type="submit"
            variant="contained"
            disabled={!name.trim()}
          >
            Create
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default CreateModal;
