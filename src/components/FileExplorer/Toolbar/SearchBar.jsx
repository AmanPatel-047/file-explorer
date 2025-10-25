import React, { useState, useEffect } from 'react';
import {
  Box,
  InputBase,
  IconButton,
  Paper,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Popper,
  ClickAwayListener,
  alpha,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import { useFileSystem } from '../../../hooks/useFileSystem';
import { FILE_ICONS, FOLDER_ICONS, FILE_COLORS } from '../../../utils/constants';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [anchorEl, setAnchorEl] = useState(null);
  const { search, openFile, navigateToFolder, items } = useFileSystem();

  useEffect(() => {
    if (query.trim()) {
      const searchResults = search(query);
      setResults(searchResults);
    } else {
      setResults([]);
    }
  }, [query, search]);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    setAnchorEl(e.currentTarget);
  };

  const handleClear = () => {
    setQuery('');
    setResults([]);
    setAnchorEl(null);
  };

  const handleSelectItem = (item) => {
    if (item.type === 'file') {
      openFile(item.id);
    } else {
      navigateToFolder(item.id);
    }
    handleClear();
  };

  const open = Boolean(anchorEl) && results.length > 0;

  const getItemPath = (item) => {
    const path = [];
    let currentId = item.parentId;
    
    while (currentId && currentId !== 'root') {
      const parent = items[currentId];
      if (parent) {
        path.unshift(parent.name);
        currentId = parent.parentId;
      } else {
        break;
      }
    }
    
    return path.length > 0 ? path.join(' / ') : 'Root';
  };

  return (
    <ClickAwayListener onClickAway={() => setAnchorEl(null)}>
      <Box sx={{ position: 'relative', flex: 1, maxWidth: 400 }}>
        <Paper
          elevation={0}
          sx={{
            display: 'flex',
            alignItems: 'center',
            px: 2,
            py: 0.5,
            bgcolor: (theme) => alpha(theme.palette.common.black, 0.04),
            border: 1,
            borderColor: 'divider',
            borderRadius: 2,
            '&:focus-within': {
              borderColor: 'primary.main',
              bgcolor: 'background.paper',
            },
          }}
        >
          <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} />
          <InputBase
            placeholder="Search files and folders..."
            value={query}
            onChange={handleInputChange}
            sx={{ flex: 1 }}
            inputProps={{ 'aria-label': 'search' }}
          />
          {query && (
            <IconButton size="small" onClick={handleClear}>
              <CloseIcon fontSize="small" />
            </IconButton>
          )}
        </Paper>

        <Popper
          open={open}
          anchorEl={anchorEl}
          placement="bottom-start"
          style={{ zIndex: 1300, width: anchorEl?.offsetWidth || 400 }}
        >
          <Paper
            elevation={8}
            sx={{
              mt: 1,
              maxHeight: 400,
              overflow: 'auto',
              border: 1,
              borderColor: 'divider',
            }}
          >
            <List dense>
              {results.map((item) => {
                const isFolder = item.type === 'folder';
                const IconComponent = isFolder
                  ? FOLDER_ICONS.closed
                  : FILE_ICONS[item.metadata?.extension] || FILE_ICONS.default;
                const iconColor = isFolder
                  ? FILE_COLORS.folder
                  : FILE_COLORS[item.metadata?.extension] || FILE_COLORS.default;

                return (
                  <ListItem
                    key={item.id}
                    button
                    onClick={() => handleSelectItem(item)}
                    sx={{
                      '&:hover': {
                        bgcolor: 'action.hover',
                      },
                    }}
                  >
                    <ListItemIcon sx={{ minWidth: 40, color: iconColor }}>
                      <IconComponent size={20} />
                    </ListItemIcon>
                    <ListItemText
                      primary={item.name}
                      secondary={getItemPath(item)}
                      primaryTypographyProps={{
                        variant: 'body2',
                        fontWeight: 500,
                      }}
                      secondaryTypographyProps={{
                        variant: 'caption',
                        noWrap: true,
                      }}
                    />
                  </ListItem>
                );
              })}
            </List>
          </Paper>
        </Popper>
      </Box>
    </ClickAwayListener>
  );
};

export default SearchBar;
