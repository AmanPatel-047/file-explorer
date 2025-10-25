# 🗂️ React File Explorer

Professional file explorer with CRUD operations, search, and responsive design.

## 🚀 Quick Start

npm install
npm run dev

text

Open `http://localhost:5173/`

## ✨ Features

- ✅ Create, rename, delete files/folders
- ✅ Tree navigation with expand/collapse
- ✅ File viewer & editor
- ✅ Real-time search
- ✅ Context menu (right-click)
- ✅ Keyboard shortcuts
- ✅ Grid/List view
- ✅ Fully responsive

## ⌨️ Shortcuts

| Key | Action |
|-----|--------|
| `Delete` | Delete item |
| `F2` | Rename |
| `Alt+N` | New file |
| `Alt+Shift+N` | New folder |

## 🛠️ Tech Stack

React 19 • Material-UI • Context API • React Icons • UUID

## 📁 Structure

src/
├── components/FileExplorer/
│ ├── Sidebar/ # Tree view
│ ├── ContentPanel/ # File grid & viewer
│ ├── Toolbar/ # Search & breadcrumb
│ └── ContextMenu/ # Right-click menu
├── context/ # State management
├── hooks/ # Custom hooks
└── utils/ # Helpers & validation

text

## 🎯 Usage

**Create:** Toolbar buttons or `Alt+N` / `Alt+Shift+N`  
**Rename:** Select + `F2` or right-click  
**Delete:** Select + `Delete` or right-click  
**Search:** Type in search bar  
**Navigate:** Click folders or breadcrumb  

## 🧪 Testing

- [x] Create/rename/delete files & folders
- [x] Navigate tree & breadcrumb
- [x] Search functionality
- [x] Context menu
- [x] Keyboard shortcuts
- [x] Responsive (mobile/tablet/desktop)


## 📝 Notes

- State-based (no backend)
- Normalized data structure for O(1) operations
- Mock data in `utils/mockData.js`

## 👤 Author

Aman Patel
ap.amanpatel07@gmail.com

