import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  Snackbar,
  Alert,
  useTheme,
  useMediaQuery,
  Drawer,
  IconButton,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import Sidebar from './Sidebar/Sidebar';
import ContentPanel from './ContentPanel/ContentPanel';
import Toolbar from './Toolbar/Toolbar';
import ContextMenu from './ContextMenu/ContextMenu';
import { CreateModal, RenameModal, DeleteConfirm } from '../Modals';
import { useFileSystemContext, ACTIONS } from '../../context/FileSystemContext';
import { useContextMenu } from '../../hooks/useContextMenu';

const FileExplorer = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { state, dispatch } = useFileSystemContext();
  const { contextMenu, handleContextMenu, closeContextMenu } = useContextMenu();
  
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modals, setModals] = useState({
    create: { open: false, type: null, parentId: null },
    rename: { open: false, itemId: null },
    delete: { open: false, itemId: null },
  });

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Delete key
      if (e.key === 'Delete' && state.selectedItemId) {
        e.preventDefault();
        setModals((prev) => ({
          ...prev,
          delete: { open: true, itemId: state.selectedItemId },
        }));
      }

      // F2 key - Rename
      if (e.key === 'F2' && state.selectedItemId) {
        e.preventDefault();
        setModals((prev) => ({
          ...prev,
          rename: { open: true, itemId: state.selectedItemId },
        }));
      }

      // Alt+N - New File
      if (e.altKey && e.key === 'n' && !e.shiftKey) {
        e.preventDefault();
        setModals((prev) => ({
          ...prev,
          create: { open: true, type: 'file', parentId: state.currentFolderId },
        }));
      }

      // Alt+Shift+N - New Folder
      if (e.altKey && e.shiftKey && e.key === 'N') {
        e.preventDefault();
        setModals((prev) => ({
          ...prev,
          create: { open: true, type: 'folder', parentId: state.currentFolderId },
        }));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [state.selectedItemId, state.currentFolderId]);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleCloseNotification = () => {
    dispatch({ type: ACTIONS.HIDE_NOTIFICATION });
  };

  const sidebarContent = (
    <Sidebar
      onContextMenu={handleContextMenu}
      onMobileClose={() => setMobileOpen(false)}
    />
  );

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        bgcolor: 'background.default',
      }}
    >
      <Toolbar setModals={setModals} />

      {isMobile && (
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={handleDrawerToggle}
          sx={{
            position: 'fixed',
            top: 70,
            left: 16,
            zIndex: 1200,
            bgcolor: 'primary.main',
            color: 'white',
            '&:hover': {
              bgcolor: 'primary.dark',
            },
          }}
        >
          <MenuIcon />
        </IconButton>
      )}

      <Box
        sx={{
          display: 'flex',
          flex: 1,
          overflow: 'hidden',
        }}
      >
        {!isMobile && (
          <Paper
            elevation={0}
            sx={{
              width: 280,
              borderRight: 1,
              borderColor: 'divider',
              overflow: 'auto',
              bgcolor: 'background.paper',
            }}
          >
            {sidebarContent}
          </Paper>
        )}

        {isMobile && (
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{
              keepMounted: true, 
            }}
            sx={{
              '& .MuiDrawer-paper': {
                width: 280,
                boxSizing: 'border-box',
              },
            }}
          >
            {sidebarContent}
          </Drawer>
        )}

        <Box
          component="main"
          sx={{
            flex: 1,
            overflow: 'auto',
            bgcolor: 'background.default',
          }}
        >
          <ContentPanel
            onContextMenu={handleContextMenu}
            setModals={setModals}
          />
        </Box>
      </Box>

      {contextMenu.visible && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          itemId={contextMenu.itemId}
          onClose={closeContextMenu}
          setModals={setModals}
        />
      )}

      {modals.create.open && (
        <CreateModal
          type={modals.create.type}
          parentId={modals.create.parentId}
          onClose={() =>
            setModals((prev) => ({
              ...prev,
              create: { open: false, type: null, parentId: null },
            }))
          }
        />
      )}

      {modals.rename.open && (
        <RenameModal
          itemId={modals.rename.itemId}
          onClose={() =>
            setModals((prev) => ({
              ...prev,
              rename: { open: false, itemId: null },
            }))
          }
        />
      )}

      {modals.delete.open && (
        <DeleteConfirm
          itemId={modals.delete.itemId}
          onClose={() =>
            setModals((prev) => ({
              ...prev,
              delete: { open: false, itemId: null },
            }))
          }
        />
      )}

      <Snackbar
        open={state.notification.open}
        autoHideDuration={4000}
        onClose={handleCloseNotification}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={handleCloseNotification}
          severity={state.notification.severity}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {state.notification.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default FileExplorer;
