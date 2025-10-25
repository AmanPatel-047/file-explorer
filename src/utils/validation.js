/* eslint-disable no-control-regex */
export const validateName = (name, type = 'file') => {
  const errors = [];

  if (!name || !name.trim()) {
    errors.push('Name cannot be empty');
  }

  if (name.length > 255) {
    errors.push('Name must be less than 255 characters');
  }

  const invalidChars = /[<>:"/\\|?*\x00-\x1f]/g;
  if (invalidChars.test(name)) {
    errors.push('Name contains invalid characters: < > : " / \\ | ? *');
  }

  const reservedNames = [
    'CON', 'PRN', 'AUX', 'NUL',
    'COM1', 'COM2', 'COM3', 'COM4', 'COM5', 'COM6', 'COM7', 'COM8', 'COM9',
    'LPT1', 'LPT2', 'LPT3', 'LPT4', 'LPT5', 'LPT6', 'LPT7', 'LPT8', 'LPT9',
  ];
  const nameWithoutExt = name.split('.')[0].toUpperCase();
  if (reservedNames.includes(nameWithoutExt)) {
    errors.push('This is a reserved system name');
  }

  if (type === 'file' && !name.includes('.')) {
    errors.push('File name should have an extension (e.g., .txt, .js, .pdf)');
  }

  if (type === 'folder' && name.includes('.')) {
    errors.push('Folder names should not contain extensions');
  }

  if (name.endsWith(' ') || name.endsWith('.')) {
    errors.push('Name cannot end with a space or dot');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const checkDuplicateName = (items, parentId, name, excludeId = null) => {
  const parent = items[parentId];
  if (!parent || !parent.children) return false;

  return parent.children.some((childId) => {
    const child = items[childId];
    return child && child.name === name && child.id !== excludeId;
  });
};

export const sanitizeFileName = (name) => {
  return name
    .replace(/[<>:"/\\|?*\x00-\x1f]/g, '_')
    .replace(/\s+/g, ' ') 
    .trim();
};
