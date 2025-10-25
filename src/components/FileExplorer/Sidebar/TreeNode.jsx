import React, { memo } from 'react';
import {
  Box,
  Typography,
  Collapse,
  IconButton,
  alpha,
} from '@mui/material';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useFileSystemContext, ACTIONS } from '../../../context/FileSystemContext';
import { useFileSystem } from '../../../hooks/useFileSystem';
import { FOLDER_ICONS, FILE_ICONS, FILE_COLORS } from '../../../utils/constants';

const TreeNode = memo(({ item, level, onContextMenu, onMobileClose }) => {
  const { state, dispatch } = useFileSystemContext();
  const { navigateToFolder, selectItem, openFile } = useFileSystem();

  const isFolder = item.type === 'folder';
  const isExpanded = state.expandedFolders.includes(item.id);
  const isSelected = state.selectedItemId === item.id;
  const isCurrent = state.currentFolderId === item.id;

  const handleToggle = (e) => {
    e.stopPropagation();
    if (isFolder) {
      dispatch({ type: ACTIONS.TOGGLE_FOLDER, payload: item.id });
    }
  };

  const handleClick = () => {
    selectItem(item.id);
    
    if (isFolder) {
      navigateToFolder(item.id);
      if (onMobileClose) {
        onMobileClose();
      }
    } else {
      openFile(item.id);
      if (onMobileClose) {
        onMobileClose();
      }
    }
  };

  const handleRightClick = (e) => {
    e.preventDefault();
    selectItem(item.id);
    onContextMenu(e, item.id);
  };

  const FolderIconComponent = isExpanded ? FOLDER_ICONS.open : FOLDER_ICONS.closed;
  const extension = item.metadata?.extension || 'default';
  const FileIconComponent = FILE_ICONS[extension] || FILE_ICONS.default;
  const IconComponent = isFolder ? FolderIconComponent : FileIconComponent;
  const iconColor = isFolder ? FILE_COLORS.folder : FILE_COLORS[extension] || FILE_COLORS.default;

  return (
    <>
      <Box
        onClick={handleClick}
        onContextMenu={handleRightClick}
        sx={{
          display: 'flex',
          alignItems: 'center',
          py: 0.5,
          px: 1,
          pl: `${level * 16 + 8}px`,
          cursor: 'pointer',
          borderRadius: 1,
          bgcolor: isSelected ? 'action.selected' : 'transparent',
          borderLeft: isCurrent && isFolder ? 2 : 0,
          borderColor: 'primary.main',
          '&:hover': {
            bgcolor: isSelected
              ? 'action.selected'
              : alpha('#000', 0.04),
          },
          transition: 'all 0.2s',
        }}
      >
        {isFolder && (
          <IconButton
            size="small"
            onClick={handleToggle}
            sx={{
              p: 0.25,
              mr: 0.5,
              visibility: item.children?.length > 0 ? 'visible' : 'hidden',
            }}
          >
            {isExpanded ? (
              <ExpandMoreIcon fontSize="small" />
            ) : (
              <ChevronRightIcon fontSize="small" />
            )}
          </IconButton>
        )}

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            mr: 1,
            ml: isFolder ? 0 : 3,
            color: iconColor,
          }}
        >
          <IconComponent size={18} />
        </Box>

        <Typography
          variant="body2"
          noWrap
          sx={{
            flex: 1,
            fontWeight: isCurrent && isFolder ? 600 : 400,
            fontSize: '0.875rem',
          }}
        >
          {item.name}
        </Typography>
      </Box>

      {isFolder && item.children && item.children.length > 0 && (
        <Collapse in={isExpanded} timeout="auto" unmountOnExit>
          {item.children.map((childId) => {
            const childItem = state.items[childId];
            return childItem ? (
              <TreeNode
                key={childId}
                item={childItem}
                level={level + 1}
                onContextMenu={onContextMenu}
                onMobileClose={onMobileClose}
              />
            ) : null;
          })}
        </Collapse>
      )}
    </>
  );
});

TreeNode.displayName = 'TreeNode';

export default TreeNode;
