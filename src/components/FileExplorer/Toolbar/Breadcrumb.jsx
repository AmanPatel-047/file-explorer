import React from 'react';
import { Breadcrumbs, Link, Typography, Box } from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import HomeIcon from '@mui/icons-material/Home';
import FolderIcon from '@mui/icons-material/Folder';
import { useFileSystemContext } from '../../../context/FileSystemContext';
import { useFileSystem } from '../../../hooks/useFileSystem';
import { getBreadcrumbPath } from '../../../utils/fileSystemHelpers';

const Breadcrumb = () => {
  const { state } = useFileSystemContext();
  const { navigateToFolder } = useFileSystem();

  const path = getBreadcrumbPath(state.items, state.currentFolderId);

  const handleClick = (folderId) => {
    navigateToFolder(folderId);
  };

  return (
    <Breadcrumbs
      separator={<NavigateNextIcon fontSize="small" />}
      aria-label="breadcrumb"
      sx={{ fontSize: '0.875rem' }}
    >
      {path.map((item, index) => {
        const isLast = index === path.length - 1;
        const isRoot = item.id === 'root';

        return isLast ? (
          <Box
            key={item.id}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
              color: 'text.primary',
            }}
          >
            {isRoot ? <HomeIcon fontSize="small" /> : <FolderIcon fontSize="small" />}
            <Typography variant="body2" fontWeight={600}>
              {item.name}
            </Typography>
          </Box>
        ) : (
          <Link
            key={item.id}
            underline="hover"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
              cursor: 'pointer',
              color: 'text.secondary',
              '&:hover': {
                color: 'primary.main',
              },
            }}
            onClick={() => handleClick(item.id)}
          >
            {isRoot ? <HomeIcon fontSize="small" /> : <FolderIcon fontSize="small" />}
            <Typography variant="body2">{item.name}</Typography>
          </Link>
        );
      })}
    </Breadcrumbs>
  );
};

export default Breadcrumb;
