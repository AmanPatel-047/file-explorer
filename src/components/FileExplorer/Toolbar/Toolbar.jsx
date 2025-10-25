import React from 'react';
import {
  AppBar,
  Box,
  Button,
  Toolbar as MuiToolbar,
  Typography,
  IconButton,
  Tooltip,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import CreateNewFolderIcon from '@mui/icons-material/CreateNewFolder';
import NoteAddIcon from '@mui/icons-material/NoteAdd';
import ViewModuleIcon from '@mui/icons-material/ViewModule';
import ViewListIcon from '@mui/icons-material/ViewList';
import { FaFolder } from 'react-icons/fa';
import SearchBar from './SearchBar';
import Breadcrumb from './Breadcrumb';
import { useFileSystemContext, ACTIONS } from '../../../context/FileSystemContext';

const Toolbar = ({ setModals }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { state, dispatch } = useFileSystemContext();

  const handleNewFile = () => {
    setModals((prev) => ({
      ...prev,
      create: { open: true, type: 'file', parentId: state.currentFolderId },
    }));
  };

  const handleNewFolder = () => {
    setModals((prev) => ({
      ...prev,
      create: { open: true, type: 'folder', parentId: state.currentFolderId },
    }));
  };

  const toggleViewMode = () => {
    const newMode = state.viewMode === 'grid' ? 'list' : 'grid';
    dispatch({ type: ACTIONS.SET_VIEW_MODE, payload: newMode });
  };

  return (
    <AppBar
      position="static"
      elevation={1}
      sx={{
        bgcolor: 'background.paper',
        color: 'text.primary',
        borderBottom: 1,
        borderColor: 'divider',
      }}
    >
      <MuiToolbar>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mr: 3 }}>
          <FaFolder size={24} color={theme.palette.primary.main} />
          <Typography
            variant="h6"
            component="div"
            sx={{
              fontWeight: 700,
              display: { xs: 'none', sm: 'block' },
            }}
          >
            File Explorer
          </Typography>
        </Box>

        {!isMobile && (
          <Box sx={{ display: 'flex', gap: 1, mr: 2 }}>
            <Tooltip title="New File (Alt+N)">
              <Button
                startIcon={<NoteAddIcon />}
                onClick={handleNewFile}
                size="small"
                variant="outlined"
              >
                New File
              </Button>
            </Tooltip>
            <Tooltip title="New Folder (Alt+Shift+N)">
              <Button
                startIcon={<CreateNewFolderIcon />}
                onClick={handleNewFolder}
                size="small"
                variant="outlined"
              >
                New Folder
              </Button>
            </Tooltip>
          </Box>
        )}

        {isMobile && (
          <Box sx={{ display: 'flex', gap: 0.5, mr: 1 }}>
            <Tooltip title="New File">
              <IconButton onClick={handleNewFile} size="small" color="primary">
                <NoteAddIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="New Folder">
              <IconButton onClick={handleNewFolder} size="small" color="primary">
                <CreateNewFolderIcon />
              </IconButton>
            </Tooltip>
          </Box>
        )}

        <SearchBar />

        <Tooltip title={`Switch to ${state.viewMode === 'grid' ? 'List' : 'Grid'} View`}>
          <IconButton onClick={toggleViewMode} sx={{ ml: 1 }}>
            {state.viewMode === 'grid' ? <ViewListIcon /> : <ViewModuleIcon />}
          </IconButton>
        </Tooltip>
      </MuiToolbar>

      <Box
        sx={{
          px: 2,
          py: 1,
          borderTop: 1,
          borderColor: 'divider',
          bgcolor: 'background.default',
        }}
      >
        <Breadcrumb />
      </Box>
    </AppBar>
  );
};

export default Toolbar;
