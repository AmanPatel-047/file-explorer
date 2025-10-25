import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  IconButton,
  Divider,
  TextField,
  Button,
  Chip,
  Grid,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import { useFileSystem } from '../../../hooks/useFileSystem';
import { FILE_ICONS, FILE_COLORS, formatFileSize, formatDate } from '../../../utils/constants';

const FileViewer = ({ file }) => {
  const { closeFile, updateContent } = useFileSystem();
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState(file.content || '');

  const IconComponent = FILE_ICONS[file.metadata?.extension] || FILE_ICONS.default;
  const iconColor = FILE_COLORS[file.metadata?.extension] || FILE_COLORS.default;

  const handleSave = () => {
    updateContent(file.id, editedContent);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedContent(file.content || '');
    setIsEditing(false);
  };

  return (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.default',
      }}
    >
      <Paper
        elevation={0}
        sx={{
          p: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{ color: iconColor }}>
            <IconComponent size={32} />
          </Box>
          <Box>
            <Typography variant="h6" fontWeight={600}>
              {file.name}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {formatFileSize(file.metadata.size)} • Modified {formatDate(file.metadata.modified)}
            </Typography>
          </Box>
        </Box>
        
        <Box sx={{ display: 'flex', gap: 1 }}>
          {!isEditing ? (
            <IconButton onClick={() => setIsEditing(true)} color="primary">
              <EditIcon />
            </IconButton>
          ) : (
            <>
              <Button
                startIcon={<SaveIcon />}
                onClick={handleSave}
                variant="contained"
                size="small"
              >
                Save
              </Button>
              <Button onClick={handleCancel} variant="outlined" size="small">
                Cancel
              </Button>
            </>
          )}
          <IconButton onClick={closeFile}>
            <CloseIcon />
          </IconButton>
        </Box>
      </Paper>

      <Paper
        elevation={0}
        sx={{
          p: 2,
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="caption" color="text.secondary">
              Type
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {file.metadata.extension.toUpperCase()} File
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="caption" color="text.secondary">
              Size
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatFileSize(file.metadata.size)}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="caption" color="text.secondary">
              Created
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatDate(file.metadata.created)}
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="caption" color="text.secondary">
              Modified
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatDate(file.metadata.modified)}
            </Typography>
          </Grid>
        </Grid>
      </Paper>

      <Box
        sx={{
          flex: 1,
          overflow: 'auto',
          p: 3,
        }}
      >
        {isEditing ? (
          <TextField
            multiline
            fullWidth
            value={editedContent}
            onChange={(e) => setEditedContent(e.target.value)}
            variant="outlined"
            rows={25}
            sx={{
              '& .MuiInputBase-root': {
                fontFamily: 'monospace',
                fontSize: '0.875rem',
              },
            }}
          />
        ) : (
          <Paper
            elevation={0}
            sx={{
              p: 3,
              bgcolor: 'background.paper',
              border: 1,
              borderColor: 'divider',
              borderRadius: 2,
            }}
          >
            <Typography
              component="pre"
              sx={{
                fontFamily: 'monospace',
                fontSize: '0.875rem',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
                m: 0,
              }}
            >
              {file.content || 'This file is empty'}
            </Typography>
          </Paper>
        )}
      </Box>
    </Box>
  );
};

export default FileViewer;
