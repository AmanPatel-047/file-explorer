import { v4 as uuidv4 } from 'uuid';

export const getAllChildren = (items, folderId) => {
  const folder = items[folderId];
  if (!folder || folder.type !== 'folder') return [];

  let allChildren = [];

  if (folder.children) {
    folder.children.forEach((childId) => {
      allChildren.push(childId);
      if (items[childId]?.type === 'folder') {
        allChildren = [...allChildren, ...getAllChildren(items, childId)];
      }
    });
  }
  return allChildren;
};

export const getBreadcrumbPath = (items, itemId) => {
  const path = [];
  let currentId = itemId;

  while (currentId) {
    const item = items[currentId];
    if (item) {
      path.unshift({ id: item.id, name: item.name, type: item.type });
      currentId = item.parentId;
    } else {
      break;
    }
  }

  return path;
};

export const createItem = (items, parentId, name, type) => {
  const id = uuidv4();
  const newItem = {
    id,
    name,
    type,
    parentId,
    ...(type === 'folder'
      ? { children: [] }
      : {
          content: '',
          metadata: {
            size: 0,
            extension: name.includes('.') ? name.split('.').pop().toLowerCase() : 'txt',
            created: new Date().toISOString(),
            modified: new Date().toISOString(),
          },
        }),
  };

  const parent = items[parentId];
  if (parent && parent.type === 'folder') {
    return {
      ...items,
      [id]: newItem,
      [parentId]: {
        ...parent,
        children: [...(parent.children || []), id],
      },
    };
  }

  return items;
};

export const deleteItem = (items, itemId) => {
  const item = items[itemId];
  if (!item || itemId === 'root') return items;

  const childrenToDelete = item.type === 'folder' ? getAllChildren(items, itemId) : [];
  const allToDelete = [itemId, ...childrenToDelete];

  const parent = items[item.parentId];
  const newItems = { ...items };

  if (parent && parent.children) {
    newItems[parent.id] = {
      ...parent,
      children: parent.children.filter((id) => id !== itemId),
    };
  }

  allToDelete.forEach((id) => {
    delete newItems[id];
  });

  return newItems;
};

export const renameItem = (items, itemId, newName) => {
  const item = items[itemId];
  if (!item || itemId === 'root') return items;

  const updates = {
    name: newName,
  };

  if (item.type === 'file') {
    updates.metadata = {
      ...item.metadata,
      extension: newName.includes('.') ? newName.split('.').pop().toLowerCase() : item.metadata.extension,
      modified: new Date().toISOString(),
    };
  }

  return {
    ...items,
    [itemId]: {
      ...item,
      ...updates,
    },
  };
};

export const updateFileContent = (items, fileId, content) => {
  const file = items[fileId];
  if (!file || file.type !== 'file') return items;

  return {
    ...items,
    [fileId]: {
      ...file,
      content,
      metadata: {
        ...file.metadata,
        size: new Blob([content]).size,
        modified: new Date().toISOString(),
      },
    },
  };
};

export const searchItems = (items, query) => {
  if (!query.trim()) return [];

  const lowerQuery = query.toLowerCase();
  return Object.values(items).filter(
    (item) => item.id !== 'root' && item.name.toLowerCase().includes(lowerQuery)
  );
};

export const getFolderContents = (items, folderId) => {
  const folder = items[folderId];
  if (!folder || folder.type !== 'folder') return [];

  return (folder.children || [])
    .map((childId) => items[childId])
    .filter(Boolean)
    .sort((a, b) => {
      if (a.type !== b.type) {
        return a.type === 'folder' ? -1 : 1;
      }
      return a.name.localeCompare(b.name);
    });
};

export const getItemCount = (items, folderId) => {
  const folder = items[folderId];
  if (!folder || folder.type !== 'folder') return { files: 0, folders: 0 };

  let files = 0;
  let folders = 0;

  (folder.children || []).forEach((childId) => {
    const child = items[childId];
    if (child) {
      if (child.type === 'file') files++;
      else folders++;
    }
  });

  return { files, folders };
};
