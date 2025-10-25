import { useCallback } from 'react';
import { useFileSystemContext, ACTIONS } from '../context/FileSystemContext';
import { validateName, checkDuplicateName } from '../utils/validation';
import { getFolderContents, searchItems } from '../utils/fileSystemHelpers';

export const useFileSystem = () => {
  const { state, dispatch } = useFileSystemContext();

  const createNewItem = useCallback(
    (parentId, name, type) => {
      const validation = validateName(name, type);
      if (!validation.isValid) {
        dispatch({
          type: ACTIONS.SHOW_NOTIFICATION,
          payload: {
            message: validation.errors[0],
            severity: 'error',
          },
        });
        return { success: false, errors: validation.errors };
      }

      if (checkDuplicateName(state.items, parentId, name)) {
        const errorMsg = `A ${type} with the name "${name}" already exists in this location`;
        dispatch({
          type: ACTIONS.SHOW_NOTIFICATION,
          payload: {
            message: errorMsg,
            severity: 'error',
          },
        });
        return { success: false, errors: [errorMsg] };
      }

      dispatch({
        type: ACTIONS.CREATE_ITEM,
        payload: { parentId, name, itemType: type },
      });

      if (!state.expandedFolders.includes(parentId)) {
        dispatch({ type: ACTIONS.EXPAND_FOLDER, payload: parentId });
      }

      return { success: true };
    },
    [state.items, state.expandedFolders, dispatch]
  );

  const deleteItemById = useCallback(
    (itemId) => {
      const item = state.items[itemId];
      if (!item || itemId === 'root') {
        dispatch({
          type: ACTIONS.SHOW_NOTIFICATION,
          payload: {
            message: 'Cannot delete root folder',
            severity: 'error',
          },
        });
        return { success: false };
      }

      dispatch({ type: ACTIONS.DELETE_ITEM, payload: itemId });
      return { success: true };
    },
    [state.items, dispatch]
  );

  const renameItemById = useCallback(
    (itemId, newName) => {
      const item = state.items[itemId];
      if (!item || itemId === 'root') {
        dispatch({
          type: ACTIONS.SHOW_NOTIFICATION,
          payload: {
            message: 'Cannot rename root folder',
            severity: 'error',
          },
        });
        return { success: false };
      }

      const validation = validateName(newName, item.type);
      if (!validation.isValid) {
        dispatch({
          type: ACTIONS.SHOW_NOTIFICATION,
          payload: {
            message: validation.errors[0],
            severity: 'error',
          },
        });
        return { success: false, errors: validation.errors };
      }

      if (checkDuplicateName(state.items, item.parentId, newName, itemId)) {
        const errorMsg = `A ${item.type} with the name "${newName}" already exists in this location`;
        dispatch({
          type: ACTIONS.SHOW_NOTIFICATION,
          payload: {
            message: errorMsg,
            severity: 'error',
          },
        });
        return { success: false, errors: [errorMsg] };
      }

      dispatch({
        type: ACTIONS.RENAME_ITEM,
        payload: { itemId, newName },
      });
      return { success: true };
    },
    [state.items, dispatch]
  );

  const openFile = useCallback(
    (fileId) => {
      const file = state.items[fileId];
      if (file && file.type === 'file') {
        dispatch({ type: ACTIONS.OPEN_FILE, payload: fileId });
        return { success: true };
      }
      return { success: false };
    },
    [state.items, dispatch]
  );

  const closeFile = useCallback(() => {
    dispatch({ type: ACTIONS.CLOSE_FILE });
  }, [dispatch]);

  const navigateToFolder = useCallback(
    (folderId) => {
      const folder = state.items[folderId];
      if (folder && folder.type === 'folder') {
        dispatch({ type: ACTIONS.SET_CURRENT_FOLDER, payload: folderId });
        if (!state.expandedFolders.includes(folderId)) {
          dispatch({ type: ACTIONS.EXPAND_FOLDER, payload: folderId });
        }
        return { success: true };
      }
      return { success: false };
    },
    [state.items, state.expandedFolders, dispatch]
  );

  const toggleFolder = useCallback(
    (folderId) => {
      dispatch({ type: ACTIONS.TOGGLE_FOLDER, payload: folderId });
    },
    [dispatch]
  );

  const selectItem = useCallback(
    (itemId) => {
      dispatch({ type: ACTIONS.SET_SELECTED_ITEM, payload: itemId });
    },
    [dispatch]
  );

  const search = useCallback(
    (query) => {
      dispatch({ type: ACTIONS.SET_SEARCH_QUERY, payload: query });
      return searchItems(state.items, query);
    },
    [state.items, dispatch]
  );

  const getCurrentFolderContents = useCallback(() => {
    return getFolderContents(state.items, state.currentFolderId);
  }, [state.items, state.currentFolderId]);

  const updateContent = useCallback(
    (fileId, content) => {
      dispatch({
        type: ACTIONS.UPDATE_CONTENT,
        payload: { fileId, content },
      });
    },
    [dispatch]
  );

  return {
    items: state.items,
    currentFolderId: state.currentFolderId,
    selectedItemId: state.selectedItemId,
    expandedFolders: state.expandedFolders,
    searchQuery: state.searchQuery,
    openFileId: state.openFileId,
    viewMode: state.viewMode,

    createNewItem,
    deleteItemById,
    renameItemById,
    openFile,
    closeFile,
    navigateToFolder,
    toggleFolder,
    selectItem,
    search,
    getCurrentFolderContents,
    updateContent,
  };
};
