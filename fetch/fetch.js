const rootSelector = '[data-js-users]';

class Users {
  selectors = {
    rootElement: rootSelector,
    usersList: '[data-js-users-list]',
    searchInput: '[data-js-search]',

    loading: '[data-js-loading]',
    error: '[data-js-error]',
    empty: '[data-js-empty]',
  };

  constructor() {
    this.rootElement = document.querySelector(this.selectors.rootElement);
    this.usersListElement = this.rootElement.querySelector(this.selectors.usersList);
    this.searchInputElement = this.rootElement.querySelector(this.selectors.searchInput);

    this.loadingElement = this.rootElement.querySelector(this.selectors.loading);
    this.errorElement = this.rootElement.querySelector(this.selectors.error);
    this.emptyElement = this.rootElement.querySelector(this.selectors.empty);

    this._renderScheduled = false;

    this.state = this.createReactiveState({
      users: [],
      searchQuery: '',
      isLoading: false,
      error: null,
    });

    this.loadUsers();
    this.bindEvents();
  }

  async loadUsers() {
    try {
      this.state.isLoading = true;

      const response = await fetch('https://jsonplaceholder.typicode.com/users');

      if (!response.ok) {
        throw new Error('No users');
      }

      this.state.users = await response.json();

    } catch (error) {
      this.state.error = error.message;

    } finally {
      this.state.isLoading = false;
    }
  }

  createReactiveState(initialState) {
    return new Proxy(initialState, {
      get: (target, prop) => {
        return target[prop];
      },
      set: (target, prop, newValue) => {
        target[prop] = newValue;
        this.scheduleRender();
        return true;
      },
    });
  }

  scheduleRender() {
    if (this._renderScheduled) return;

    this._renderScheduled = true;

    queueMicrotask(() => {
      this._renderScheduled = false;
      this.render();
    });
  }

  render() {
    if (this.state.isLoading) {
      this.setView('loading');
      return;
    }

    if (this.state.error) {
      this.setView('error');
      return;
    }

    const users = this.filteredUsers();

    if (users.length === 0) {
      this.setView('empty')
      this.updateUI([])
      return;
    }

    this.setView('users');
    this.updateUI(users);
  }

  setView(view) {
    this.loadingElement.hidden = view !== 'loading';
    this.errorElement.hidden = view !== 'error';
    this.emptyElement.hidden = view !== 'empty';
    this.usersListElement.hidden = view !== 'users';
  }

  onSearchInput = (event) => {
    this.state.searchQuery = event.target.value;
  };

  filteredUsers() {
    const query = this.state.searchQuery.trim().toLowerCase();

    if (!query) {
      return this.state.users;
    }

    return this.state.users.filter((user) => user.name.toLowerCase().includes(query),
    );
  }

  updateUI(users = []) {
    let html = '';

    if (users.length === 0) {
      this.usersListElement.innerHTML = '';
      return;
    }

    for (const user of users) {
      html += `
      <li class="rounded-xl bg-white p-5 shadow-sm">
        <h2 class="text-lg font-semibold">
          ${user.name}
        </h2>

        <p class="mt-2 text-gray-600">
          ${user.email}
        </p>

        <p class="mt-1 text-sm text-gray-500">
          ${user.company.name}
        </p>
      </li>`;
    }

    this.usersListElement.innerHTML = html;
  }

  bindEvents() {
    this.searchInputElement.addEventListener('input', (e) => this.onSearchInput(e));
  }
}

new Users();