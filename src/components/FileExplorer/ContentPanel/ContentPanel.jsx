import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import FileGrid from './FileGrid';
import FileViewer from './FileViewer';
import { useFileSystem } from '../../../hooks/useFileSystem';

const ContentPanel = ({ onContextMenu, setModals }) => {
  const { openFileId, getCurrentFolderContents, items } = useFileSystem();

  const contents = getCurrentFolderContents();
  const openFile = openFileId ? items[openFileId] : null;

  if (openFile) {
    return <FileViewer file={openFile} />;
  }

  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        p: 3,
      }}
    >
      {contents.length === 0 ? (
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'text.secondary',
          }}
        >
          <FolderOpenIcon sx={{ fontSize: 80, mb: 2, opacity: 0.3 }} />
          <Typography variant="h6" gutterBottom>
            This folder is empty
          </Typography>
          <Typography variant="body2">
            Create new files or folders to get started
          </Typography>
        </Box>
      ) : (
        <FileGrid
          items={contents}
          onContextMenu={onContextMenu}
          setModals={setModals}
        />
      )}
    </Box>
  );
};

export default ContentPanel;
