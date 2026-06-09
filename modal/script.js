const root = '[data-js-modal]';

class Modal {
  selectors = {
    rootSelector: root,
    overlay: '[data-js-modal-overlay]',
    modalWindow: '[data-js-modal-window]',
    buttonOpenTrigger: '[data-js-modal-open-trigger]',
    buttonCloseTrigger: '[data-js-modal-close-trigger]',
  };

  state = {
    isOpen: 'is-open',
  };

  constructor(rootElement) {
    this.rootElement = rootElement;
    this.buttonOpenTrigger = document.querySelector(this.selectors.buttonOpenTrigger);
    this.modalWindow = this.rootElement.querySelector(this.selectors.modalWindow);
    this.overlay = this.rootElement.querySelector(this.selectors.overlay);
    this.buttonCloseTrigger = this.rootElement.querySelector(this.selectors.buttonCloseTrigger);
    this.bindEvents();
  }

  openModal = () => {
    this.rootElement.classList.add(this.state.isOpen);

    this.focusableElements = [
      ...this.modalWindow.querySelectorAll(
        'button, input, select, textarea, a[href]'
      ),
    ];

    this.buttonCloseTrigger.focus();
  };

  closeModal = () => {
    this.rootElement.classList.remove(this.state.isOpen);

    this.buttonOpenTrigger.focus();
  };

  focusOnModal = (event) => {
    if (event.key !== 'Tab') return;

    if (!this.rootElement.classList.contains(this.state.isOpen)) return;

    const currentElement = document.activeElement;
    const firstElementOfCollection = this.focusableElements[0];
    const lastElementOfCollection = this.focusableElements[this.focusableElements.length - 1];

    if (!this.modalWindow.contains(currentElement)) return;

    if (event.shiftKey) {
      if (currentElement === firstElementOfCollection) {
        event.preventDefault();
        lastElementOfCollection.focus();
      }

      return;
    }

    if (currentElement === lastElementOfCollection) {
      event.preventDefault();
      firstElementOfCollection.focus();
    }
  };

  onKeyDown = (event) => {
    if (event.key === 'Escape') {
      this.closeModal();
    }
  };

  bindEvents() {
    this.buttonOpenTrigger.addEventListener('click', this.openModal);
    this.buttonCloseTrigger.addEventListener('click', this.closeModal);
    this.overlay.addEventListener('click', (e) => {
      if (e.target === this.overlay) this.closeModal();
    });
    document.addEventListener('keydown', this.onKeyDown);
    document.addEventListener('keydown', this.focusOnModal);
  }
}

class ModalCollection {
  constructor() {
    this.init();
  }

  init() {
    document.querySelectorAll(root).forEach((modal) => new Modal(modal));
  }
}

new ModalCollection();
