/**
 * image-slot.js — Custom HTML element for drag-and-drop image loading
 * Usage: <image-slot id="poster-qr" shape="rect" placeholder="Drop QR code"></image-slot>
 */

class ImageSlot extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const shape = this.getAttribute('shape') || 'rect';
    const placeholder = this.getAttribute('placeholder') || 'Drop image here';
    
    // Render the slot
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-block;
          position: relative;
          width: 100%;
          height: 100%;
        }
        .container {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #FBF7F0;
          border: 2px dashed #ccc;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        .container.dragover {
          background: #e8e0d8;
          border-color: #0B0B0B;
        }
        .placeholder {
          text-align: center;
          color: #999;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 14px;
          pointer-events: none;
          user-select: none;
        }
        img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: none;
        }
        img.active {
          display: block;
        }
        input[type="file"] {
          display: none;
        }
      </style>
      
      <div class="container">
        <div class="placeholder">${placeholder}</div>
        <img alt="Dropped image" />
      </div>
      
      <input type="file" accept="image/*" />
    `;

    // Get references
    this.container = this.shadowRoot.querySelector('.container');
    this.placeholder = this.shadowRoot.querySelector('.placeholder');
    this.img = this.shadowRoot.querySelector('img');
    this.fileInput = this.shadowRoot.querySelector('input[type="file"]');

    // Click to open file picker
    this.container.addEventListener('click', () => this.fileInput.click());

    // Handle file selection
    this.fileInput.addEventListener('change', (e) => this.handleFile(e.target.files[0]));

    // Drag and drop
    this.container.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.container.classList.add('dragover');
    });

    this.container.addEventListener('dragleave', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.container.classList.remove('dragover');
    });

    this.container.addEventListener('drop', (e) => {
      e.preventDefault();
      e.stopPropagation();
      this.container.classList.remove('dragover');
      
      const files = e.dataTransfer.files;
      if (files.length > 0) {
        this.handleFile(files[0]);
      }
    });
  }

  handleFile(file) {
    if (!file || !file.type.startsWith('image/')) {
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      this.img.src = e.target.result;
      this.img.classList.add('active');
      this.placeholder.style.display = 'none';
      
      // Store in localStorage for persistence
      try {
        localStorage.setItem(`image-slot-${this.id}`, e.target.result);
      } catch (err) {
        // localStorage might be disabled, silently fail
      }
    };
    reader.readAsDataURL(file);
  }

  // Restore saved image on page load
  restoreSavedImage() {
    if (!this.id) return;
    
    try {
      const saved = localStorage.getItem(`image-slot-${this.id}`);
      if (saved) {
        this.img.src = saved;
        this.img.classList.add('active');
        this.placeholder.style.display = 'none';
      }
    } catch (err) {
      // localStorage might be disabled
    }
  }

  // Public method to set image programmatically
  setImage(src) {
    this.img.src = src;
    this.img.classList.add('active');
    this.placeholder.style.display = 'none';
    try {
      localStorage.setItem(`image-slot-${this.id}`, src);
    } catch (err) {
      // silently fail
    }
  }

  // Public method to clear the slot
  clear() {
    this.img.src = '';
    this.img.classList.remove('active');
    this.placeholder.style.display = 'block';
    if (this.id) {
      try {
        localStorage.removeItem(`image-slot-${this.id}`);
      } catch (err) {
        // silently fail
      }
    }
  }
}

// Register the custom element
customElements.define('image-slot', ImageSlot);
