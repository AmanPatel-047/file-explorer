/* eslint-disable no-unused-vars */
import React, { useEffect } from 'react';
import {
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Divider,
} from '@mui/material';
import CreateNewFolderIcon from '@mui/icons-material/CreateNewFolder';
import NoteAddIcon from '@mui/icons-material/NoteAdd';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import { useFileSystemContext } from '../../../context/FileSystemContext';

const ContextMenu = ({ x, y, itemId, onClose, setModals }) => {
  const { state } = useFileSystemContext();
  const item = state.items[itemId];

  const isFolder = item?.type === 'folder';
  const isRoot = itemId === 'root';

  const handleNewFile = () => {
    setModals((prev) => ({
      ...prev,
      create: { open: true, type: 'file', parentId: itemId },
    }));
    onClose();
  };

  const handleNewFolder = () => {
    setModals((prev) => ({
      ...prev,
      create: { open: true, type: 'folder', parentId: itemId },
    }));
    onClose();
  };

  const handleRename = () => {
    setModals((prev) => ({
      ...prev,
      rename: { open: true, itemId },
    }));
    onClose();
  };

  const handleDelete = () => {
    setModals((prev) => ({
      ...prev,
      delete: { open: true, itemId },
    }));
    onClose();
  };

  return (
    <Menu
      open={true}
      onClose={onClose}
      anchorReference="anchorPosition"
      anchorPosition={{ top: y, left: x }}
      MenuListProps={{
        sx: { py: 1 },
      }}
    >
      {isFolder && (
        <>
          <MenuItem onClick={handleNewFile}>
            <ListItemIcon>
              <NoteAddIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>New File</ListItemText>
          </MenuItem>
          <MenuItem onClick={handleNewFolder}>
            <ListItemIcon>
              <CreateNewFolderIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>New Folder</ListItemText>
          </MenuItem>
          <Divider />
        </>
      )}

      {!isRoot && (
        <MenuItem onClick={handleRename}>
          <ListItemIcon>
            <EditIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Rename</ListItemText>
        </MenuItem>
      )}

      {!isRoot && (
        <MenuItem onClick={handleDelete}>
          <ListItemIcon>
            <DeleteIcon fontSize="small" color="error" />
          </ListItemIcon>
          <ListItemText sx={{ color: 'error.main' }}>Delete</ListItemText>
        </MenuItem>
      )}

      <Divider />
      <MenuItem disabled>
        <ListItemIcon>
          {isFolder ? (
            <FolderOpenIcon fontSize="small" />
          ) : (
            <InsertDriveFileIcon fontSize="small" />
          )}
        </ListItemIcon>
        <ListItemText>Properties</ListItemText>
      </MenuItem>
    </Menu>
  );
};

export default ContextMenu;
