/* eslint-disable no-unused-vars */
/* eslint-disable no-case-declarations */
/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useReducer, useContext, useEffect } from 'react';
import { initialFileSystem } from '../utils/mockData';
import {
  createItem,
  deleteItem,
  renameItem,
  updateFileContent,
  searchItems,
  getFolderContents,
} from '../utils/fileSystemHelpers';

const FileSystemContext = createContext();

export const ACTIONS = {
  CREATE_ITEM: 'CREATE_ITEM',
  DELETE_ITEM: 'DELETE_ITEM',
  RENAME_ITEM: 'RENAME_ITEM',
  UPDATE_CONTENT: 'UPDATE_CONTENT',
  SET_CURRENT_FOLDER: 'SET_CURRENT_FOLDER',
  SET_SELECTED_ITEM: 'SET_SELECTED_ITEM',
  TOGGLE_FOLDER: 'TOGGLE_FOLDER',
  EXPAND_FOLDER: 'EXPAND_FOLDER',
  COLLAPSE_FOLDER: 'COLLAPSE_FOLDER',
  SET_SEARCH_QUERY: 'SET_SEARCH_QUERY',
  OPEN_FILE: 'OPEN_FILE',
  CLOSE_FILE: 'CLOSE_FILE',
  SET_VIEW_MODE: 'SET_VIEW_MODE',
  SHOW_NOTIFICATION: 'SHOW_NOTIFICATION',
  HIDE_NOTIFICATION: 'HIDE_NOTIFICATION',
};

const initialState = {
  items: initialFileSystem.items,
  currentFolderId: 'root',
  selectedItemId: null,
  expandedFolders: ['root', 'documents', 'projects'],
  searchQuery: '',
  openFileId: null,
  viewMode: 'grid', 
  notification: {
    open: false,
    message: '',
    severity: 'info', 
  },
};

const fileSystemReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.CREATE_ITEM:
      return {
        ...state,
        items: createItem(
          state.items,
          action.payload.parentId,
          action.payload.name,
          action.payload.itemType
        ),
        notification: {
          open: true,
          message: `${action.payload.itemType === 'folder' ? 'Folder' : 'File'} "${action.payload.name}" created successfully`,
          severity: 'success',
        },
      };

    case ACTIONS.DELETE_ITEM:
      const itemToDelete = state.items[action.payload];
      const newItems = deleteItem(state.items, action.payload);
      return {
        ...state,
        items: newItems,
        selectedItemId: state.selectedItemId === action.payload ? null : state.selectedItemId,
        openFileId: state.openFileId === action.payload ? null : state.openFileId,
        notification: {
          open: true,
          message: `"${itemToDelete?.name}" deleted successfully`,
          severity: 'success',
        },
      };

    case ACTIONS.RENAME_ITEM:
      return {
        ...state,
        items: renameItem(state.items, action.payload.itemId, action.payload.newName),
        notification: {
          open: true,
          message: `Renamed to "${action.payload.newName}"`,
          severity: 'success',
        },
      };

    case ACTIONS.UPDATE_CONTENT:
      return {
        ...state,
        items: updateFileContent(state.items, action.payload.fileId, action.payload.content),
      };

    case ACTIONS.SET_CURRENT_FOLDER:
      return {
        ...state,
        currentFolderId: action.payload,
      };

    case ACTIONS.SET_SELECTED_ITEM:
      return {
        ...state,
        selectedItemId: action.payload,
      };

    case ACTIONS.TOGGLE_FOLDER:
      const isExpanded = state.expandedFolders.includes(action.payload);
      return {
        ...state,
        expandedFolders: isExpanded
          ? state.expandedFolders.filter((id) => id !== action.payload)
          : [...state.expandedFolders, action.payload],
      };

    case ACTIONS.EXPAND_FOLDER:
      if (!state.expandedFolders.includes(action.payload)) {
        return {
          ...state,
          expandedFolders: [...state.expandedFolders, action.payload],
        };
      }
      return state;

    case ACTIONS.COLLAPSE_FOLDER:
      return {
        ...state,
        expandedFolders: state.expandedFolders.filter((id) => id !== action.payload),
      };

    case ACTIONS.SET_SEARCH_QUERY:
      return {
        ...state,
        searchQuery: action.payload,
      };

    case ACTIONS.OPEN_FILE:
      return {
        ...state,
        openFileId: action.payload,
        selectedItemId: action.payload,
      };

    case ACTIONS.CLOSE_FILE:
      return {
        ...state,
        openFileId: null,
      };

    case ACTIONS.SET_VIEW_MODE:
      return {
        ...state,
        viewMode: action.payload,
      };

    case ACTIONS.SHOW_NOTIFICATION:
      return {
        ...state,
        notification: {
          open: true,
          message: action.payload.message,
          severity: action.payload.severity || 'info',
        },
      };

    case ACTIONS.HIDE_NOTIFICATION:
      return {
        ...state,
        notification: {
          ...state.notification,
          open: false,
        },
      };

    default:
      return state;
  }
};

export const FileSystemProvider = ({ children }) => {
  const [state, dispatch] = useReducer(fileSystemReducer, initialState);

  useEffect(() => {
    if (state.notification.open) {
      const timer = setTimeout(() => {
        dispatch({ type: ACTIONS.HIDE_NOTIFICATION });
      }, 4000);

      return () => clearTimeout(timer);
    }
  }, [state.notification.open]);

  const value = {
    state,
    dispatch,
    ACTIONS,
  };

  return <FileSystemContext.Provider value={value}>{children}</FileSystemContext.Provider>;
};

export const useFileSystemContext = () => {
  const context = useContext(FileSystemContext);
  if (!context) {
    throw new Error('useFileSystemContext must be used within FileSystemProvider');
  }
  return context;
};
