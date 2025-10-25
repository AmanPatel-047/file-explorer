import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Alert,
  Box,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import WarningIcon from '@mui/icons-material/Warning';
import { useFileSystem } from '../../hooks/useFileSystem';
import { getItemCount } from '../../utils/fileSystemHelpers';

const DeleteConfirm = ({ itemId, onClose }) => {
  const { items, deleteItemById } = useFileSystem();
  const item = items[itemId];

  const handleDelete = () => {
    deleteItemById(itemId);
    onClose();
  };

  if (!item) return null;

  const isFolder = item.type === 'folder';
  const itemCount = isFolder ? getItemCount(items, itemId) : null;
  const hasChildren = itemCount && (itemCount.files > 0 || itemCount.folders > 0);

  return (
    <Dialog open={true} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'error.main' }}>
        <DeleteIcon />
        <span>Delete {isFolder ? 'Folder' : 'File'}</span>
      </DialogTitle>

      <DialogContent>
        <Typography variant="body1" gutterBottom>
          Are you sure you want to delete <strong>"{item.name}"</strong>?
        </Typography>

        {hasChildren && (
          <Alert severity="warning" icon={<WarningIcon />} sx={{ mt: 2 }}>
            <Typography variant="body2" fontWeight={600} gutterBottom>
              This folder contains:
            </Typography>
            <Box component="ul" sx={{ m: 0, pl: 2 }}>
              {itemCount.folders > 0 && (
                <li>{itemCount.folders} folder{itemCount.folders > 1 ? 's' : ''}</li>
              )}
              {itemCount.files > 0 && (
                <li>{itemCount.files} file{itemCount.files > 1 ? 's' : ''}</li>
              )}
            </Box>
            <Typography variant="body2" sx={{ mt: 1 }}>
              All items inside will be permanently deleted.
            </Typography>
          </Alert>
        )}

        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
          This action cannot be undone.
        </Typography>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} variant="outlined">
          Cancel
        </Button>
        <Button
          onClick={handleDelete}
          variant="contained"
          color="error"
          startIcon={<DeleteIcon />}
        >
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteConfirm;
