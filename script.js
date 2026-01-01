// CodePad - VS Code Inspired Web Code Editor
// Konfigurasi OpenRouter AI
const CONFIG = {
  apiKey: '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',
  apiEndpoint: 'https://openrouter.ai/api/v1/chat/completions',
  model: 'qwen/qwen3-coder:free',
  maxTokens: 2048
};

// State aplikasi
const state = {
  files: {},
  activeFile: 'index.html',
  fileTree: [],
  aiHistory: [],
  isSaving: false,
  isDarkMode: true,
  activePanel: 'preview',
  activeMobilePanel: null
};

// DOM Elements
const dom = {
  // Sidebar & Explorer
  sidebar: document.getElementById('sidebar'),
  fileTree: document.getElementById('file-tree'),
  newFileBtn: document.getElementById('new-file'),
  newFolderBtn: document.getElementById('new-folder'),
  clearStorageBtn: document.getElementById('clear-storage'),
  menuToggle: document.getElementById('menu-toggle'),
  
  // Editor
  codeEditor: document.getElementById('code-editor'),
  lineNumbers: document.getElementById('line-numbers'),
  editorTabs: document.getElementById('editor-tabs'),
  formatCodeBtn: document.getElementById('format-code'),
  fullscreenEditorBtn: document.getElementById('fullscreen-editor'),
  
  // Preview
  previewFrame: document.getElementById('preview-frame'),
  refreshPreviewBtn: document.getElementById('refresh-preview'),
  fullscreenPreviewBtn: document.getElementById('fullscreen-preview'),
  
  // AI Panel
  aiToggle: document.getElementById('ai-toggle'),
  aiPanel: document.getElementById('ai-panel'),
  previewPanel: document.getElementById('preview-panel'),
  aiChat: document.getElementById('ai-chat'),
  aiInput: document.getElementById('ai-input'),
  aiSendBtn: document.getElementById('ai-send'),
  aiQuickActions: document.querySelectorAll('.ai-quick-action'),
  aiLoading: document.getElementById('ai-loading'),
  
  // Right Panel
  rightPanel: document.getElementById('right-panel'),
  panelTabs: document.querySelectorAll('.panel-tab'),
  
  // Status & UI
  activeFileSpan: document.getElementById('active-file'),
  saveStatus: document.getElementById('save-status'),
  themeToggle: document.getElementById('theme-toggle'),
  storageUsed: document.getElementById('storage-used'),
  
  // Mobile
  mobileNavBtns: document.querySelectorAll('.mobile-nav-btn'),
  mobilePanelOverlay: document.getElementById('mobile-panel-overlay'),
  mobilePanelTitle: document.getElementById('mobile-panel-title'),
  mobilePanelContent: document.getElementById('mobile-panel-content'),
  closeMobilePanel: document.getElementById('close-mobile-panel'),
  
  // Toast
  toast: document.getElementById('toast'),
  toastTitle: document.getElementById('toast-title'),
  toastMessage: document.getElementById('toast-message'),
  toastIcon: document.getElementById('toast-icon'),
  toastClose: document.getElementById('toast-close')
};

// Initialize aplikasi
function initApp() {
  loadFromLocalStorage();
  setupEventListeners();
  renderFileTree();
  renderEditorTabs();
  updateCodeEditor();
  updatePreview();
  updateActiveFileDisplay();
  updateStorageUsed();
  renderAiChat();
  
  // Auto save setiap 3 detik
  setInterval(autoSave, 3000);
  
  showToast('Selamat datang di CodePad!', 'info', 'Editor siap digunakan.');
}

// Load data dari localStorage
function loadFromLocalStorage() {
  // Load files
  const savedFiles = localStorage.getItem('codepad-files');
  if (savedFiles) {
    state.files = JSON.parse(savedFiles);
  } else {
    // Default files jika pertama kali
    state.files = {
      'index.html': {
        name: 'index.html',
        content: `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Web Saya</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <header>
            <h1>Selamat Datang di Web Saya</h1>
            <p>Ini adalah halaman HTML yang dibuat dengan CodePad</p>
        </header>
        
        <main>
            <section class="card">
                <h2>Tentang</h2>
                <p>Halaman ini dibuat menggunakan editor code online yang terinspirasi dari VS Code.</p>
                <button id="demo-btn" class="btn">Klik Saya!</button>
                <p id="demo-text" class="hidden">Halo! Ini adalah contoh interaksi JavaScript.</p>
            </section>
            
            <section class="card">
                <h2>Fitur</h2>
                <ul>
                    <li>Editor code langsung di browser</li>
                    <li>Live preview</li>
                    <li>AI Assistant untuk membantu coding</li>
                    <li>Responsif di HP dan laptop</li>
                </ul>
            </section>
        </main>
        
        <footer>
            <p>Dibuat dengan ❤️ menggunakan CodePad</p>
        </footer>
    </div>
    
    <script src="script.js"></script>
</body>
</html>`,
        type: 'html'
      },
      'style.css': {
        name: 'style.css',
        content: `/* Style untuk halaman web */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

body {
    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
    color: #f0f0f0;
    min-height: 100vh;
    padding: 20px;
}

.container {
    max-width: 1000px;
    margin: 0 auto;
    padding: 20px;
}

header {
    text-align: center;
    margin-bottom: 40px;
    padding: 30px;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 15px;
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.1);
}

h1 {
    font-size: 2.5rem;
    margin-bottom: 10px;
    background: linear-gradient(90deg, #4cc9f0, #4361ee);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
}

h2 {
    font-size: 1.8rem;
    margin-bottom: 15px;
    color: #4cc9f0;
    border-bottom: 2px solid #4361ee;
    padding-bottom: 5px;
}

.card {
    background: rgba(255, 255, 255, 0.07);
    border-radius: 12px;
    padding: 25px;
    margin-bottom: 25px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    transition: transform 0.3s, box-shadow 0.3s;
}

.card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
}

.btn {
    background: linear-gradient(90deg, #4361ee, #3a0ca3);
    color: white;
    border: none;
    padding: 12px 24px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 1rem;
    margin-top: 15px;
    transition: all 0.3s;
}

.btn:hover {
    background: linear-gradient(90deg, #3a0ca3, #4361ee);
    transform: scale(1.05);
}

.hidden {
    display: none;
}

#demo-text {
    margin-top: 15px;
    padding: 15px;
    background: rgba(76, 201, 240, 0.1);
    border-radius: 8px;
    border-left: 4px solid #4cc9f0;
}

ul {
    list-style-type: none;
    padding-left: 20px;
}

li {
    margin-bottom: 10px;
    padding-left: 20px;
    position: relative;
}

li:before {
    content: '✓';
    color: #4cc9f0;
    position: absolute;
    left: 0;
}

footer {
    text-align: center;
    margin-top: 40px;
    padding: 20px;
    color: #888;
    font-size: 0.9rem;
}

/* Responsive */
@media (max-width: 768px) {
    h1 {
        font-size: 2rem;
    }
    
    .container {
        padding: 10px;
    }
    
    .card {
        padding: 20px;
    }
}`,
        type: 'css'
      },
      'script.js': {
        name: 'script.js',
        content: `// Script untuk halaman web
document.addEventListener('DOMContentLoaded', function() {
    console.log('Halaman web telah dimuat!');
    
    // Demo button functionality
    const demoBtn = document.getElementById('demo-btn');
    const demoText = document.getElementById('demo-text');
    
    if (demoBtn && demoText) {
        demoBtn.addEventListener('click', function() {
            demoText.classList.toggle('hidden');
            
            if (!demoText.classList.contains('hidden')) {
                demoBtn.textContent = 'Sembunyikan Pesan';
                // Tambahkan efek animasi
                demoText.style.opacity = '0';
                demoText.style.transform = 'translateY(-10px)';
                
                setTimeout(() => {
                    demoText.style.transition = 'opacity 0.5s, transform 0.5s';
                    demoText.style.opacity = '1';
                    demoText.style.transform = 'translateY(0)';
                }, 10);
            } else {
                demoBtn.textContent = 'Klik Saya!';
            }
        });
    }
    
    // Tambahkan interaksi ke semua kartu
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Log waktu akses
    const now = new Date();
    const timeString = now.toLocaleTimeString('id-ID');
    console.log(\`Akses pada: \${timeString}\`);
    
    // Tampilkan pesan selamat datang di console
    console.log('%c👋 Selamat datang di halaman web!', 'color: #4cc9f0; font-size: 16px; font-weight: bold;');
    console.log('%cCoba klik tombol "Klik Saya!" untuk melihat interaksi.', 'color: #4361ee;');
});`,
        type: 'js'
      }
    };
    saveToLocalStorage();
  }
  
  // Load file tree structure
  const savedTree = localStorage.getItem('codepad-file-tree');
  if (savedTree) {
    state.fileTree = JSON.parse(savedTree);
  } else {
    state.fileTree = Object.keys(state.files).map(name => ({
      name,
      type: name.split('.').pop()
    }));
  }
  
  // Load AI history
  const savedAiHistory = localStorage.getItem('codepad-ai-history');
  if (savedAiHistory) {
    state.aiHistory = JSON.parse(savedAiHistory);
  }
}

// Save ke localStorage
function saveToLocalStorage() {
  localStorage.setItem('codepad-files', JSON.stringify(state.files));
  localStorage.setItem('codepad-file-tree', JSON.stringify(state.fileTree));
  localStorage.setItem('codepad-ai-history', JSON.stringify(state.aiHistory));
}

// Update storage indicator
function updateStorageUsed() {
  const data = JSON.stringify(state.files) + JSON.stringify(state.aiHistory);
  const sizeInKB = (data.length / 1024).toFixed(2);
  dom.storageUsed.textContent = sizeInKB;
}

// Setup event listeners
function setupEventListeners() {
  // Sidebar & File Explorer
  dom.newFileBtn.addEventListener('click', createNewFile);
  dom.newFolderBtn.addEventListener('click', createNewFolder);
  dom.clearStorageBtn.addEventListener('click', clearStorage);
  dom.menuToggle.addEventListener('click', toggleSidebar);
  
  // Editor
  dom.codeEditor.addEventListener('input', handleEditorInput);
  dom.codeEditor.addEventListener('keydown', handleEditorKeydown);
  dom.formatCodeBtn.addEventListener('click', formatCode);
  dom.fullscreenEditorBtn.addEventListener('click', toggleFullscreenEditor);
  
  // Preview
  dom.refreshPreviewBtn.addEventListener('click', updatePreview);
  dom.fullscreenPreviewBtn.addEventListener('click', toggleFullscreenPreview);
  
  // AI Panel
  dom.aiToggle.addEventListener('click', toggleAiPanel);
  dom.aiSendBtn.addEventListener('click', sendAiMessage);
  dom.aiInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendAiMessage();
  });
  
  dom.aiQuickActions.forEach(btn => {
    btn.addEventListener('click', handleAiQuickAction);
  });
  
  // Panel Tabs
  dom.panelTabs.forEach(tab => {
    tab.addEventListener('click', () => switchPanel(tab.dataset.panel));
  });
  
  // Theme Toggle
  dom.themeToggle.addEventListener('click', toggleTheme);
  
  // Mobile Navigation
  dom.mobileNavBtns.forEach(btn => {
    btn.addEventListener('click', () => openMobilePanel(btn.dataset.action));
  });
  
  dom.closeMobilePanel.addEventListener('click', closeMobilePanel);
  
  // Toast Close
  dom.toastClose.addEventListener('click', hideToast);
  
  // Auto-hide toast setelah 5 detik
  dom.toast.addEventListener('animationend', (e) => {
    if (e.animationName === 'slideIn') {
      setTimeout(hideToast, 5000);
    }
  });
  
  // Responsive resize
  window.addEventListener('resize', handleResize);
}

// Render file tree
function renderFileTree() {
  dom.fileTree.innerHTML = '';
  
  state.fileTree.forEach((item, index) => {
    const fileItem = document.createElement('div');
    fileItem.className = `file-item ${state.activeFile === item.name ? 'active' : ''}`;
    fileItem.dataset.index = index;
    
    // Determine icon
    let icon = 'fa-file';
    if (item.type === 'html') icon = 'fa-html5';
    else if (item.type === 'css') icon = 'fa-css3-alt';
    else if (item.type === 'js') icon = 'fa-js';
    else if (item.type === 'folder') icon = 'fa-folder';
    
    fileItem.innerHTML = `
      <div class="file-icon">
        <i class="fab ${icon} ${item.type === 'html' ? 'text-orange-500' : item.type === 'css' ? 'text-blue-500' : item.type === 'js' ? 'text-yellow-500' : 'text-gray-400'}"></i>
      </div>
      <div class="file-name">${item.name}</div>
      <div class="file-actions space-x-1">
        ${item.type !== 'folder' ? `<button class="rename-file text-gray-400 hover:text-blue-400"><i class="fas fa-edit"></i></button>` : ''}
        <button class="delete-file text-gray-400 hover:text-red-400"><i class="fas fa-trash"></i></button>
      </div>
    `;
    
    // Event listeners untuk file item
    fileItem.addEventListener('click', (e) => {
      if (!e.target.closest('.file-actions')) {
        if (item.type === 'folder') {
          toggleFolder(item.name);
        } else {
          switchFile(item.name);
        }
      }
    });
    
    // Event listeners untuk tombol aksi
    const renameBtn = fileItem.querySelector('.rename-file');
    const deleteBtn = fileItem.querySelector('.delete-file');
    
    if (renameBtn) {
      renameBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        renameFile(item.name);
      });
    }
    
    if (deleteBtn) {
      deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteFile(item.name);
      });
    }
    
    dom.fileTree.appendChild(fileItem);
  });
}

// Render editor tabs
function renderEditorTabs() {
  dom.editorTabs.innerHTML = '';
  
  Object.keys(state.files).forEach(fileName => {
    const isActive = state.activeFile === fileName;
    const tab = document.createElement('div');
    tab.className = `editor-tab ${isActive ? 'active' : ''}`;
    tab.dataset.file = fileName;
    
    // Determine icon
    let icon = 'fa-file';
    const fileType = fileName.split('.').pop();
    if (fileType === 'html') icon = 'fa-html5';
    else if (fileType === 'css') icon = 'fa-css3-alt';
    else if (fileType === 'js') icon = 'fa-js';
    
    tab.innerHTML = `
      <i class="fab ${icon} mr-2 ${fileType === 'html' ? 'text-orange-500' : fileType === 'css' ? 'text-blue-500' : fileType === 'js' ? 'text-yellow-500' : ''}"></i>
      ${fileName}
      <span class="close-btn ml-2"><i class="fas fa-times text-xs"></i></span>
    `;
    
    // Event listeners
    tab.addEventListener('click', (e) => {
      if (!e.target.closest('.close-btn')) {
        switchFile(fileName);
      }
    });
    
    const closeBtn = tab.querySelector('.close-btn');
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeTab(fileName);
    });
    
    dom.editorTabs.appendChild(tab);
  });
}

// Update code editor dengan konten file aktif
function updateCodeEditor() {
  const file = state.files[state.activeFile];
  if (!file) return;
  
  dom.codeEditor.value = file.content;
  updateLineNumbers();
  applySyntaxHighlighting();
  
  // Update tab aktif
  document.querySelectorAll('.editor-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.file === state.activeFile);
  });
  
  // Update file item aktif
  document.querySelectorAll('.file-item').forEach(item => {
    const fileName = state.fileTree[item.dataset.index]?.name;
    item.classList.toggle('active', fileName === state.activeFile);
  });
  
  updateActiveFileDisplay();
}

// Update line numbers
function updateLineNumbers() {
  const lines = dom.codeEditor.value.split('\n').length;
  let lineNumbersHTML = '';
  
  for (let i = 1; i <= lines; i++) {
    lineNumbersHTML += `<div>${i}</div>`;
  }
  
  dom.lineNumbers.innerHTML = lineNumbersHTML;
}

// Apply basic syntax highlighting
function applySyntaxHighlighting() {
  // Ini adalah implementasi sederhana
  // Di aplikasi nyata, Anda mungkin ingin menggunakan library seperti Prism.js
  const fileType = state.activeFile.split('.').pop();
  const editor = dom.codeEditor;
  
  // Hanya styling visual sederhana
  if (fileType === 'html') {
    editor.style.color = '#d4d4d4';
  } else if (fileType === 'css') {
    editor.style.color = '#ce9178';
  } else if (fileType === 'js') {
    editor.style.color = '#dcdcaa';
  }
}

// Update live preview
function updatePreview() {
  const htmlFile = state.files['index.html']?.content || '';
  const cssFile = state.files['style.css']?.content || '';
  const jsFile = state.files['script.js']?.content || '';
  
  const previewHTML = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>${cssFile}</style>
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body>
      ${htmlFile}
      <script>${jsFile}</script>
    </body>
    </html>
  `;
  
  dom.previewFrame.srcdoc = previewHTML;
}

// Update active file display
function updateActiveFileDisplay() {
  dom.activeFileSpan.textContent = state.activeFile;
}

// Create new file
function createNewFile() {
  const fileName = prompt('Nama file (contoh: script.js):', 'newfile.js');
  if (!fileName) return;
  
  // Validasi ekstensi
  const validExtensions = ['html', 'css', 'js'];
  const extension = fileName.split('.').pop();
  
  if (!validExtensions.includes(extension)) {
    showToast('Format file tidak didukung', 'error', 'Gunakan .html, .css, atau .js');
    return;
  }
  
  // Tambahkan ke state
  state.files[fileName] = {
    name: fileName,
    content: getDefaultContent(fileName),
    type: extension
  };
  
  state.fileTree.push({
    name: fileName,
    type: extension
  });
  
  saveToLocalStorage();
  renderFileTree();
  renderEditorTabs();
  switchFile(fileName);
  showToast('File berhasil dibuat', 'success', `${fileName} telah ditambahkan`);
}

// Get default content for new file
function getDefaultContent(fileName) {
  const extension = fileName.split('.').pop();
  
  switch(extension) {
    case 'html':
      return `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dokumen Baru</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <h1>Halaman HTML Baru</h1>
    <p>Mulai menulis kode HTML Anda di sini.</p>
    
    <script src="script.js"></script>
</body>
</html>`;
      
    case 'css':
      return `/* Style CSS baru */
body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 20px;
    background-color: #f5f5f5;
    color: #333;
}

h1 {
    color: #2c3e50;
    border-bottom: 2px solid #3498db;
    padding-bottom: 10px;
}

p {
    line-height: 1.6;
    margin: 15px 0;
}`;
      
    case 'js':
      return `// JavaScript baru
console.log('File JavaScript berhasil dimuat!');

// Fungsi contoh
function contohFungsi() {
    const sekarang = new Date();
    console.log(\`Waktu sekarang: \${sekarang.toLocaleTimeString()}\`);
}

// Panggil fungsi
contohFungsi();

// Event listener contoh
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM telah dimuat sepenuhnya');
});`;
      
    default:
      return '';
  }
}

// Create new folder
function createNewFolder() {
  const folderName = prompt('Nama folder:', 'folder-baru');
  if (!folderName) return;
  
  state.fileTree.push({
    name: folderName,
    type: 'folder'
  });
  
  saveToLocalStorage();
  renderFileTree();
  showToast('Folder berhasil dibuat', 'success', `${folderName} telah ditambahkan`);
}

// Toggle folder (untuk ekspansi)
function toggleFolder(folderName) {
  // Implementasi sederhana - bisa dikembangkan untuk nested folders
  showToast('Folder', 'info', `Fitur folder nesting dalam pengembangan`);
}

// Switch file
function switchFile(fileName) {
  if (!state.files[fileName]) return;
  
  state.activeFile = fileName;
  updateCodeEditor();
  updatePreview();
  
  // Tutup sidebar di mobile
  if (window.innerWidth < 768) {
    dom.sidebar.classList.add('-translate-x-full');
  }
}

// Rename file
function renameFile(oldName) {
  const newName = prompt('Nama baru:', oldName);
  if (!newName || newName === oldName) return;
  
  // Periksa apakah file ada
  if (state.files[oldName]) {
    // Pindahkan file
    state.files[newName] = {
      ...state.files[oldName],
      name: newName
    };
    delete state.files[oldName];
    
    // Update file tree
    const index = state.fileTree.findIndex(item => item.name === oldName);
    if (index !== -1) {
      state.fileTree[index].name = newName;
    }
    
    // Update active file jika perlu
    if (state.activeFile === oldName) {
      state.activeFile = newName;
    }
  }
  
  saveToLocalStorage();
  renderFileTree();
  renderEditorTabs();
  updateCodeEditor();
  showToast('File berhasil diubah nama', 'success', `${oldName} → ${newName}`);
}

// Delete file
function deleteFile(fileName) {
  if (!confirm(`Hapus "${fileName}"?`)) return;
  
  // Hapus dari files
  if (state.files[fileName]) {
    delete state.files[fileName];
  }
  
  // Hapus dari file tree
  state.fileTree = state.fileTree.filter(item => item.name !== fileName);
  
  // Jika file aktif dihapus, pindah ke file lain
  if (state.activeFile === fileName) {
    const remainingFiles = Object.keys(state.files);
    state.activeFile = remainingFiles.length > 0 ? remainingFiles[0] : null;
  }
  
  saveToLocalStorage();
  renderFileTree();
  renderEditorTabs();
  
  if (state.activeFile) {
    updateCodeEditor();
  } else {
    dom.codeEditor.value = '';
    dom.lineNumbers.innerHTML = '';
  }
  
  showToast('File berhasil dihapus', 'success', `${fileName} telah dihapus`);
}

// Close tab
function closeTab(fileName) {
  // Jangan tutup jika hanya ada satu file
  if (Object.keys(state.files).length <= 1) {
    showToast('Tidak bisa menutup tab', 'error', 'Harus ada minimal satu file terbuka');
    return;
  }
  
  // Jika tab aktif yang ditutup, pindah ke tab lain
  if (state.activeFile === fileName) {
    const files = Object.keys(state.files);
    const currentIndex = files.indexOf(fileName);
    const nextIndex = currentIndex === files.length - 1 ? currentIndex - 1 : currentIndex + 1;
    state.activeFile = files[nextIndex];
  }
  
  deleteFile(fileName);
}

// Clear storage
function clearStorage() {
  if (!confirm('Hapus semua data dan reset ke default?')) return;
  
  localStorage.clear();
  showToast('Storage telah dibersihkan', 'info', 'Aplikasi akan dimuat ulang');
  
  setTimeout(() => {
    location.reload();
  }, 1500);
}

// Toggle sidebar (mobile)
function toggleSidebar() {
  dom.sidebar.classList.toggle('-translate-x-full');
}

// Handle editor input
function handleEditorInput() {
  updateLineNumbers();
  state.files[state.activeFile].content = dom.codeEditor.value;
  
  // Update save status
  updateSaveStatus('saving');
  
  // Update preview jika file yang diedit adalah html, css, atau js
  const fileType = state.activeFile.split('.').pop();
  if (['html', 'css', 'js'].includes(fileType)) {
    updatePreview();
  }
}

// Handle editor keydown (auto-indent, etc.)
function handleEditorKeydown(e) {
  // Auto-indent saat tekan Enter
  if (e.key === 'Enter') {
    e.preventDefault();
    
    const editor = dom.codeEditor;
    const start = editor.selectionStart;
    const end = editor.selectionEnd;
    const value = editor.value;
    
    // Cari baris sebelumnya
    let lineStart = start;
    while (lineStart > 0 && value[lineStart - 1] !== '\n') {
      lineStart--;
    }
    
    const previousLine = value.substring(lineStart, start);
    const indentMatch = previousLine.match(/^(\s*)/);
    const indent = indentMatch ? indentMatch[1] : '';
    
    // Insert newline dengan indentasi
    const newText = value.substring(0, start) + '\n' + indent + value.substring(end);
    editor.value = newText;
    
    // Set cursor position
    const newCursorPos = start + 1 + indent.length;
    editor.setSelectionRange(newCursorPos, newCursorPos);
    
    handleEditorInput();
  }
  
  // Tab untuk indent
  if (e.key === 'Tab') {
    e.preventDefault();
    
    const editor = dom.codeEditor;
    const start = editor.selectionStart;
    const end = editor.selectionEnd;
    
    // Jika ada teks yang diseleksi, indent seluruh seleksi
    if (start !== end) {
      const value = editor.value;
      const before = value.substring(0, start);
      const selection = value.substring(start, end);
      const after = value.substring(end);
      
      // Tambahkan indentasi ke setiap baris dalam seleksi
      const indentedSelection = selection.replace(/^/gm, '  ');
      editor.value = before + indentedSelection + after;
      
      // Sesuaikan posisi seleksi
      editor.setSelectionRange(start, start + indentedSelection.length);
    } else {
      // Insert tab di posisi kursor
      editor.setRangeText('  ', start, end, 'end');
    }
    
    handleEditorInput();
  }
}

// Format code
function formatCode() {
  const fileType = state.activeFile.split('.').pop();
  let content = dom.codeEditor.value;
  
  // Format sederhana berdasarkan tipe file
  if (fileType === 'html') {
    // Format HTML sederhana
    content = content
      .replace(/></g, '>\n<')
      .replace(/(<\/\w+>)/g, '$1\n')
      .replace(/(<[^/>]+>)/g, '$1\n');
  } else if (fileType === 'css') {
    // Format CSS sederhana
    content = content
      .replace(/{/g, ' {\n  ')
      .replace(/;/g, ';\n  ')
      .replace(/}/g, '\n}\n\n')
      .replace(/\s+/g, ' ')
      .replace(/  +/g, ' ');
  } else if (fileType === 'js') {
    // Format JS sederhana
    content = content
      .replace(/;/g, ';\n')
      .replace(/{/g, ' {\n')
      .replace(/}/g, '\n}\n')
      .replace(/\n\n+/g, '\n\n');
  }
  
  dom.codeEditor.value = content;
  handleEditorInput();
  showToast('Kode diformat', 'success', 'Formatting sederhana diterapkan');
}

// Toggle fullscreen editor
function toggleFullscreenEditor() {
  const editorContainer = document.getElementById('editor-container');
  const isFullscreen = document.fullscreenElement === editorContainer;
  
  if (!isFullscreen) {
    if (editorContainer.requestFullscreen) {
      editorContainer.requestFullscreen();
    }
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  }
}

// Toggle fullscreen preview
function toggleFullscreenPreview() {
  const previewPanel = dom.previewPanel;
  const isFullscreen = document.fullscreenElement === previewPanel;
  
  if (!isFullscreen) {
    if (previewPanel.requestFullscreen) {
      previewPanel.requestFullscreen();
    }
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    }
  }
}

// Auto save
function autoSave() {
  if (state.isSaving) return;
  
  state.isSaving = true;
  saveToLocalStorage();
  updateSaveStatus('saved');
  
  setTimeout(() => {
    state.isSaving = false;
  }, 500);
}

// Update save status
function updateSaveStatus(status) {
  const statusEl = dom.saveStatus;
  
  if (status === 'saving') {
    statusEl.innerHTML = '<i class="fas fa-sync-alt animate-spin"></i> Menyimpan...';
    statusEl.className = 'text-yellow-400';
  } else if (status === 'saved') {
    statusEl.innerHTML = '<i class="fas fa-check-circle"></i> Tersimpan';
    statusEl.className = 'text-green-400';
    statusEl.classList.add('pulse-save');
    
    // Hapus animasi setelah selesai
    setTimeout(() => {
      statusEl.classList.remove('pulse-save');
    }, 500);
  }
}

// Toggle AI panel
function toggleAiPanel() {
  if (window.innerWidth < 1024) {
    // Di mobile, buka panel AI
    openMobilePanel('ai');
  } else {
    // Di desktop, toggle panel kanan
    dom.rightPanel.classList.toggle('hidden');
    if (!dom.rightPanel.classList.contains('hidden')) {
      switchPanel('ai');
    }
  }
}

// Switch panel (preview/ai)
function switchPanel(panelName) {
  state.activePanel = panelName;
  
  // Update tab aktif
  dom.panelTabs.forEach(tab => {
    tab.classList.toggle('active', tab.dataset.panel === panelName);
  });
  
  // Tampilkan panel yang sesuai
  if (panelName === 'preview') {
    dom.previewPanel.classList.remove('hidden');
    dom.aiPanel.classList.add('hidden');
  } else {
    dom.previewPanel.classList.add('hidden');
    dom.aiPanel.classList.remove('hidden');
    
    // Fokus ke input AI
    setTimeout(() => {
      dom.aiInput.focus();
    }, 100);
  }
}

// Send AI message
async function sendAiMessage() {
  const message = dom.aiInput.value.trim();
  if (!message) return;
  
  // Clear input
  dom.aiInput.value = '';
  
  // Add user message to chat
  addAiMessage('user', message);
  
  // Show loading
  dom.aiLoading.classList.remove('hidden');
  
  try {
    // Get current code context
    const currentFile = state.files[state.activeFile];
    const codeContext = currentFile ? `\n\nKode saat ini (${state.activeFile}):\n\`\`\`\n${currentFile.content}\n\`\`\`` : '';
    
    // Prepare messages for API
    const messages = [
      {
        role: 'system',
        content: 'Kamu adalah asisten coding yang ahli. Bantu pengguna dengan generate, refactor, debug, atau menjelaskan kode. Gunakan bahasa Indonesia yang natural dan jelas.'
      },
      ...state.aiHistory.slice(-5), // Last 5 messages for context
      {
        role: 'user',
        content: message + codeContext
      }
    ];
    
    // Call OpenRouter API
    const response = await fetch(CONFIG.apiEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${CONFIG.apiKey}`,
        'HTTP-Referer': window.location.origin,
        'X-Title': 'CodePad Editor'
      },
      body: JSON.stringify({
        model: CONFIG.model,
        messages: messages,
        max_tokens: CONFIG.maxTokens,
        temperature: 0.7
      })
    });
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }
    
    const data = await response.json();
    const aiResponse = data.choices[0].message.content;
    
    // Add AI response to chat
    addAiMessage('assistant', aiResponse);
    
    // Save to history
    state.aiHistory.push(
      { role: 'user', content: message },
      { role: 'assistant', content: aiResponse }
    );
    
    // Trim history jika terlalu panjang
    if (state.aiHistory.length > 20) {
      state.aiHistory = state.aiHistory.slice(-20);
    }
    
    saveToLocalStorage();
    
  } catch (error) {
    console.error('AI Error:', error);
    addAiMessage('assistant', `Maaf, terjadi kesalahan: ${error.message}. Coba lagi nanti atau periksa koneksi internet Anda.`);
    
    // Fallback response untuk demo
    setTimeout(() => {
      const fallbackResponse = getFallbackAiResponse(message);
      addAiMessage('assistant', fallbackResponse);
    }, 1000);
  } finally {
    // Hide loading
    dom.aiLoading.classList.add('hidden');
  }
}

// Add AI message to chat UI
function addAiMessage(role, content) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `ai-message ${role}`;
  
  // Format konten
  let formattedContent = content
    .replace(/\`\`\`(\w+)?\n([\s\S]*?)\n\`\`\`/g, '<pre><code>$2</code></pre>')
    .replace(/\`([^\`]+)\`/g, '<code>$1</code>')
    .replace(/\n/g, '<br>');
  
  messageDiv.innerHTML = `
    <div class="font-medium mb-1">${role === 'user' ? '👤 Anda' : '🤖 AI Assistant'}</div>
    <div>${formattedContent}</div>
  `;
  
  dom.aiChat.appendChild(messageDiv);
  
  // Scroll ke bawah
  dom.aiChat.scrollTop = dom.aiChat.scrollHeight;
}

// Get fallback AI response (untuk demo)
function getFallbackAiResponse(message) {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('generate') || lowerMessage.includes('buat')) {
    return `Saya akan membantu membuat kode untuk Anda. Berikut contoh kode yang dapat Anda gunakan:

\`\`\`javascript
// Fungsi untuk menghitung faktorial
function factorial(n) {
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

// Contoh penggunaan
console.log(factorial(5)); // Output: 120
\`\`\`

Ingin kode untuk kasus spesifik lainnya?`;
  } else if (lowerMessage.includes('debug') || lowerMessage.includes('error')) {
    return `Untuk debugging kode, coba langkah-langkah berikut:

1. Periksa console untuk pesan error
2. Gunakan \`console.log()\` untuk melacak nilai variabel
3. Pastikan semua tanda kurung dan titik koma tertutup
4. Cek tipe data variabel dengan \`typeof\`

Contoh kode debugging:
\`\`\`javascript
function contohDebug() {
  const data = [1, 2, 3];
  console.log('Data array:', data);
  console.log('Panjang array:', data.length);
  
  // Debug setiap iterasi
  data.forEach((item, index) => {
    console.log(\`Index \${index}: \${item}\`);
  });
}
\`\`\``;
  } else if (lowerMessage.includes('refactor')) {
    return `Refactoring kode dapat meningkatkan keterbacaan dan performa. Contoh:

**Sebelum:**
\`\`\`javascript
function hitungTotal(harga, jumlah) {
  let total = 0;
  for (let i = 0; i < jumlah; i++) {
    total += harga;
  }
  return total;
}
\`\`\`

**Sesudah:**
\`\`\`javascript
function hitungTotal(harga, jumlah) {
  return harga * jumlah; // Lebih efisien dan mudah dibaca
}
\`\`\`

Ingin saya refactor kode spesifik Anda?`;
  } else {
    return `Saya memahami pertanyaan Anda: "${message}"

Sebagai AI Assistant di CodePad, saya dapat membantu Anda dengan:
- Generate kode HTML, CSS, atau JavaScript
- Debugging dan menemukan error
- Refactoring kode untuk optimasi
- Menjelaskan konsep pemrograman

Coba tanyakan hal spesifik tentang kode Anda, atau gunakan tombol quick action di bawah!`;
  }
}

// Handle AI quick action
function handleAiQuickAction(e) {
  const action = e.currentTarget.dataset.action;
  const currentFile = state.files[state.activeFile];
  let prompt = '';
  
  switch(action) {
    case 'generate':
      prompt = `Generate kode ${state.activeFile.split('.').pop()} untuk: `;
      break;
    case 'refactor':
      prompt = `Refactor kode berikut agar lebih efisien dan mudah dibaca:\n\n${currentFile.content}\n\nBerikan versi yang sudah direfactor dengan penjelasan:`;
      break;
    case 'explain':
      prompt = `Jelaskan kode berikut:\n\n${currentFile.content}\n\nBerikan penjelasan baris per baris:`;
      break;
    case 'debug':
      prompt = `Periksa dan debug kode berikut jika ada error:\n\n${currentFile.content}\n\nIdentifikasi masalah dan berikan solusi:`;
      break;
  }
  
  dom.aiInput.value = prompt;
  dom.aiInput.focus();
  
  // Jika di mobile, pastikan panel AI terbuka
  if (window.innerWidth < 1024) {
    openMobilePanel('ai');
  } else {
    switchPanel('ai');
  }
}

// Render AI chat history
function renderAiChat() {
  dom.aiChat.innerHTML = '';
  
  // Add welcome message
  const welcomeMsg = document.createElement('div');
  welcomeMsg.className = 'ai-message assistant';
  welcomeMsg.innerHTML = `
    <div class="font-medium mb-1">🤖 AI Assistant</div>
    <div>Halo! Saya AI Assistant di CodePad. Saya dapat membantu Anda dengan:
    <ul class="mt-2 space-y-1">
      <li>• Generate kode HTML, CSS, atau JavaScript</li>
      <li>• Debugging dan menemukan error</li>
      <li>• Refactoring kode untuk optimasi</li>
      <li>• Menjelaskan konsep pemrograman</li>
    </ul>
    <p class="mt-3">Coba tanyakan sesuatu atau gunakan tombol quick action!</p>
    </div>
  `;
  dom.aiChat.appendChild(welcomeMsg);
  
  // Render history
  state.aiHistory.forEach(msg => {
    addAiMessage(msg.role, msg.content);
  });
}

// Toggle theme
function toggleTheme() {
  state.isDarkMode = !state.isDarkMode;
  
  if (state.isDarkMode) {
    document.body.classList.add('bg-gray-900', 'text-gray-200');
    document.body.classList.remove('bg-gray-100', 'text-gray-800');
    dom.themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
  } else {
    document.body.classList.remove('bg-gray-900', 'text-gray-200');
    document.body.classList.add('bg-gray-100', 'text-gray-800');
    dom.themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  }
  
  showToast('Tema diubah', 'info', state.isDarkMode ? 'Dark mode aktif' : 'Light mode aktif');
}

// Open mobile panel
function openMobilePanel(panel) {
  state.activeMobilePanel = panel;
  
  // Update navbar buttons
  dom.mobileNavBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.action === panel);
  });
  
  // Set panel content berdasarkan tipe
  let title = '';
  let content = '';
  
  if (panel === 'files') {
    title = 'File Explorer';
    content = dom.sidebar.innerHTML;
  } else if (panel === 'editor') {
    title = 'Code Editor';
    content = dom.codeEditor.parentElement.parentElement.innerHTML;
  } else if (panel === 'preview') {
    title = 'Live Preview';
    content = dom.previewPanel.innerHTML;
  } else if (panel === 'ai') {
    title = 'AI Assistant';
    content = dom.aiPanel.innerHTML;
  }
  
  dom.mobilePanelTitle.textContent = title;
  dom.mobilePanelContent.innerHTML = content;
  
  // Tambahkan event listeners untuk konten yang baru dimuat
  if (panel === 'ai') {
    // Tunggu sebentar agar DOM ter-render
    setTimeout(() => {
      const aiInput = dom.mobilePanelContent.querySelector('#ai-input');
      const aiSend = dom.mobilePanelContent.querySelector('#ai-send');
      const aiActions = dom.mobilePanelContent.querySelectorAll('.ai-quick-action');
      
      if (aiInput && aiSend) {
        aiSend.addEventListener('click', sendAiMessage);
        aiInput.addEventListener('keypress', (e) => {
          if (e.key === 'Enter') sendAiMessage();
        });
      }
      
      aiActions.forEach(btn => {
        btn.addEventListener('click', handleAiQuickAction);
      });
    }, 100);
  }
  
  // Show panel
  dom.mobilePanelOverlay.classList.remove('hidden');
}

// Close mobile panel
function closeMobilePanel() {
  dom.mobilePanelOverlay.classList.add('hidden');
  state.activeMobilePanel = null;
  
  // Reset navbar buttons
  dom.mobileNavBtns.forEach(btn => {
    btn.classList.remove('active');
  });
}

// Handle resize
function handleResize() {
  // Jika lebar layar > md, pastikan sidebar terlihat
  if (window.innerWidth >= 768) {
    dom.sidebar.classList.remove('-translate-x-full');
  }
  
  // Jika lebar layar < lg, sembunyikan panel kanan
  if (window.innerWidth < 1024) {
    dom.rightPanel.classList.add('hidden');
  }
}

// Show toast notification
function showToast(title, type, message) {
  dom.toastTitle.textContent = title;
  dom.toastMessage.textContent = message;
  
  // Set icon berdasarkan tipe
  let icon = 'fa-info-circle';
  let iconColor = 'text-blue-400';
  
  switch(type) {
    case 'success':
      icon = 'fa-check-circle';
      iconColor = 'text-green-400';
      break;
    case 'error':
      icon = 'fa-exclamation-circle';
      iconColor = 'text-red-400';
      break;
    case 'warning':
      icon = 'fa-exclamation-triangle';
      iconColor = 'text-yellow-400';
      break;
    case 'info':
      icon = 'fa-info-circle';
      iconColor = 'text-blue-400';
      break;
  }
  
  dom.toastIcon.innerHTML = `<i class="fas ${icon} ${iconColor}"></i>`;
  
  // Show toast dengan animasi
  dom.toast.classList.remove('hidden');
  dom.toast.classList.remove('toast-hide');
  dom.toast.classList.add('toast-show');
}

// Hide toast
function hideToast() {
  dom.toast.classList.remove('toast-show');
  dom.toast.classList.add('toast-hide');
  
  // Sembunyikan setelah animasi selesai
  setTimeout(() => {
    dom.toast.classList.add('hidden');
    dom.toast.classList.remove('toast-hide');
  }, 300);
}

// Initialize aplikasi saat DOM siap
document.addEventListener('DOMContentLoaded', initApp);

// Fullscreen change event
document.addEventListener('fullscreenchange', function() {
  const fullscreenBtn = document.querySelector('#fullscreen-editor i');
  const isFullscreen = !!document.fullscreenElement;
  
  if (fullscreenBtn) {
    fullscreenBtn.className = isFullscreen ? 'fas fa-compress-alt' : 'fas fa-expand-alt';
  }
});