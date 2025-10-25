/* eslint-disable no-unused-vars */
import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  alpha,
} from '@mui/material';
import FolderIcon from '@mui/icons-material/Folder';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import { useFileSystemContext } from '../../../context/FileSystemContext';
import { useFileSystem } from '../../../hooks/useFileSystem';
import { FILE_ICONS, FOLDER_ICONS, FILE_COLORS, formatFileSize, formatDate } from '../../../utils/constants';

const FileGrid = ({ items, onContextMenu, setModals }) => {
  const { state } = useFileSystemContext();
  const { openFile, navigateToFolder, selectItem } = useFileSystem();

  const handleItemClick = (item) => {
    selectItem(item.id);
    if (item.type === 'folder') {
      navigateToFolder(item.id);
    } else {
      openFile(item.id);
    }
  };

  const handleItemDoubleClick = (item) => {
    if (item.type === 'folder') {
      navigateToFolder(item.id);
    } else {
      openFile(item.id);
    }
  };

  const handleRightClick = (e, item) => {
    e.preventDefault();
    selectItem(item.id);
    onContextMenu(e, item.id);
  };

  if (state.viewMode === 'grid') {
    return (
      <Grid container spacing={2}>
        {items.map((item) => {
          const isFolder = item.type === 'folder';
          const isSelected = state.selectedItemId === item.id;
          
          const IconComponent = isFolder
            ? FOLDER_ICONS.closed
            : FILE_ICONS[item.metadata?.extension] || FILE_ICONS.default;
          
          const iconColor = isFolder
            ? FILE_COLORS.folder
            : FILE_COLORS[item.metadata?.extension] || FILE_COLORS.default;

          return (
            <Grid item xs={6} sm={4} md={3} lg={2} key={item.id}>
              <Card
                onClick={() => handleItemClick(item)}
                onDoubleClick={() => handleItemDoubleClick(item)}
                onContextMenu={(e) => handleRightClick(e, item)}
                sx={{
                  cursor: 'pointer',
                  border: 2,
                  borderColor: isSelected ? 'primary.main' : 'transparent',
                  bgcolor: isSelected ? alpha('#1976d2', 0.08) : 'background.paper',
                  transition: 'all 0.2s',
                  '&:hover': {
                    borderColor: isSelected ? 'primary.main' : 'action.hover',
                    bgcolor: isSelected ? alpha('#1976d2', 0.08) : 'action.hover',
                    transform: 'translateY(-2px)',
                    boxShadow: 2,
                  },
                }}
              >
                <CardContent
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    p: 2,
                    '&:last-child': { pb: 2 },
                  }}
                >
                  <Box sx={{ color: iconColor, mb: 1 }}>
                    <IconComponent size={48} />
                  </Box>
                  <Typography
                    variant="body2"
                    align="center"
                    noWrap
                    sx={{
                      width: '100%',
                      fontWeight: isSelected ? 600 : 400,
                    }}
                  >
                    {item.name}
                  </Typography>
                  {!isFolder && item.metadata && (
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ mt: 0.5 }}
                    >
                      {formatFileSize(item.metadata.size)}
                    </Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    );
  }

  return (
    <List sx={{ bgcolor: 'background.paper', borderRadius: 1 }}>
      {items.map((item) => {
        const isFolder = item.type === 'folder';
        const isSelected = state.selectedItemId === item.id;
        
        const IconComponent = isFolder
          ? FolderIcon
          : InsertDriveFileIcon;
        
        const iconColor = isFolder
          ? FILE_COLORS.folder
          : FILE_COLORS[item.metadata?.extension] || FILE_COLORS.default;

        return (
          <ListItem
            key={item.id}
            button
            selected={isSelected}
            onClick={() => handleItemClick(item)}
            onDoubleClick={() => handleItemDoubleClick(item)}
            onContextMenu={(e) => handleRightClick(e, item)}
            sx={{
              borderRadius: 1,
              mb: 0.5,
              '&.Mui-selected': {
                bgcolor: alpha('#1976d2', 0.12),
                '&:hover': {
                  bgcolor: alpha('#1976d2', 0.18),
                },
              },
            }}
          >
            <ListItemIcon sx={{ color: iconColor, minWidth: 48 }}>
              <IconComponent />
            </ListItemIcon>
            <ListItemText
              primary={item.name}
              secondary={
                !isFolder && item.metadata
                  ? `${formatFileSize(item.metadata.size)} • Modified ${formatDate(item.metadata.modified)}`
                  : isFolder
                  ? 'Folder'
                  : null
              }
              primaryTypographyProps={{
                fontWeight: isSelected ? 600 : 400,
              }}
            />
          </ListItem>
        );
      })}
    </List>
  );
};

export default FileGrid;
