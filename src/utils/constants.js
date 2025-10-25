import {
  FaFolder,
  FaFolderOpen,
  FaFile,
  FaFileCode,
  FaFileImage,
  FaFilePdf,
  FaFileWord,
  FaFileExcel,
  FaFileArchive,
  FaFileAlt,
  FaJs,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaPython,
  FaJava,
} from 'react-icons/fa';
import {
  SiTypescript,
  SiJson,
  SiMarkdown,
} from 'react-icons/si';

export const FILE_ICONS = {
  js: FaJs,
  jsx: FaReact,
  ts: SiTypescript,
  tsx: SiTypescript,
  html: FaHtml5,
  css: FaCss3Alt,
  json: SiJson,
  py: FaPython,
  java: FaJava,
  xml: FaFileCode,
  yml: FaFileCode,
  yaml: FaFileCode,
  
  png: FaFileImage,
  jpg: FaFileImage,
  jpeg: FaFileImage,
  gif: FaFileImage,
  svg: FaFileImage,
  ico: FaFileImage,
  
  pdf: FaFilePdf,
  doc: FaFileWord,
  docx: FaFileWord,
  xls: FaFileExcel,
  xlsx: FaFileExcel,
  txt: FaFileAlt,
  md: SiMarkdown,
  
  zip: FaFileArchive,
  rar: FaFileArchive,
  tar: FaFileArchive,
  gz: FaFileArchive,
  
  default: FaFile,
};

export const FOLDER_ICONS = {
  open: FaFolderOpen,
  closed: FaFolder,
};

export const FILE_COLORS = {
  js: '#f7df1e',
  jsx: '#61dafb',
  ts: '#3178c6',
  tsx: '#3178c6',
  html: '#e34c26',
  css: '#264de4',
  json: '#5a5a5a',
  py: '#3776ab',
  java: '#007396',
  png: '#4caf50',
  jpg: '#4caf50',
  jpeg: '#4caf50',
  gif: '#4caf50',
  svg: '#4caf50',
  pdf: '#f44336',
  doc: '#2196f3',
  docx: '#2196f3',
  xls: '#10793f',
  xlsx: '#10793f',
  md: '#000000',
  txt: '#757575',
  zip: '#ff9800',
  folder: '#ffa726',
  default: '#757575',
};

export const CONTEXT_MENU_ACTIONS = {
  NEW_FILE: 'new_file',
  NEW_FOLDER: 'new_folder',
  RENAME: 'rename',
  DELETE: 'delete',
  OPEN: 'open',
  PROPERTIES: 'properties',
};

export const KEYBOARD_SHORTCUTS = {
  DELETE: 'Delete',
  RENAME: 'F2',
  NEW_FILE: 'Alt+N',
  NEW_FOLDER: 'Alt+Shift+N',
  SEARCH: 'Ctrl+F',
};

export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
};

export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};
