import React from 'react';
import { Box, Typography, Divider } from '@mui/material';
import FolderIcon from '@mui/icons-material/Folder';
import TreeNode from './TreeNode';
import { useFileSystemContext } from '../../../context/FileSystemContext';

const Sidebar = ({ onContextMenu, onMobileClose }) => {
  const { state } = useFileSystemContext();
  const rootItem = state.items['root'];

  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.paper',
      }}
    >
      <Box sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <FolderIcon color="primary" />
          <Typography variant="h6" fontWeight={600}>
            Explorer
          </Typography>
        </Box>
      </Box>

      <Divider />

      <Box
        sx={{
          flex: 1,
          overflow: 'auto',
          p: 1,
          '&::-webkit-scrollbar': {
            width: '8px',
          },
          '&::-webkit-scrollbar-track': {
            bgcolor: 'transparent',
          },
          '&::-webkit-scrollbar-thumb': {
            bgcolor: 'action.hover',
            borderRadius: '4px',
            '&:hover': {
              bgcolor: 'action.selected',
            },
          },
        }}
      >
        {rootItem && (
          <TreeNode
            item={rootItem}
            level={0}
            onContextMenu={onContextMenu}
            onMobileClose={onMobileClose}
          />
        )}
      </Box>

      <Divider />
      <Box sx={{ p: 2 }}>
        <Typography variant="caption" color="text.secondary">
          {Object.keys(state.items).length - 1} items
        </Typography>
      </Box>
    </Box>
  );
};

export default Sidebar;
