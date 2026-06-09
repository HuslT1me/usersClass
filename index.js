const rootSelector = '[data-js-form]';

class FormValidation {
  selectors = {
    root: rootSelector,
    input: '[data-js-form-input]',
    buttonSubmit: '[data-js-button-submit]',
  };

  stateFields = {
    email: {
      value: '',
      error: null,
      touched: false,
    },
    password: {
      value: '',
      error: null,
      touched: false,
    },
  };

  constructor() {
    this.rootElement = document.querySelector(rootSelector);

    if (!this.rootElement) {
      throw new Error('Form root element not found');
    }

    this.inputCollection = [
      ...this.rootElement.querySelectorAll(this.selectors.input),
    ];
    this.buttonSubmit = this.rootElement.querySelector(
      this.selectors.buttonSubmit,
    );

    this.init();
  }

  getInputValue() {
    this.inputCollection.forEach((input) => {

    });
  }

  validateForm() {
    return this.inputCollection.every((input) => this.validateInput(input));
  }

  validateInput(input) {
    const name = input.dataset.name;

    // if (name === 'email') {
    //   return this.validateEmail(input.value);
    // }

    return input.value.length > 6;
  }

  validateEmail(value) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(value);
  }

  toggleSubmitState() {
    this.buttonSubmit.disabled = !this.validateForm();
  }

  checkInputsState() {
    this.inputCollection.forEach((input) => {
      const name = input.getAttribute('name');
      input.addEventListener('input', () => this.toggleSubmitState());
      this.updateStateField(name, input.value);
    });
  }

  updateStateField(field, value) {
    field.value = value;

    field.touched = true;
  }

  init() {
    this.toggleSubmitState();
    this.checkInputsState();
  }
}


new FormValidation();


