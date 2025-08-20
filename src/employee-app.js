import {LitElement, html} from 'lit';
import {Router} from '@vaadin/router';
import './components/navigation.js';

class EmployeeApp extends LitElement {
  createRenderRoot() {
    return this;
  }

  firstUpdated() {
    const outlet = this.renderRoot.querySelector('#outlet');
    const router = new Router(outlet);
    router.setRoutes([
      {path: '/', redirect: '/employees'},
      {path: '/employees', component: 'staff-directory', action: () => import('./pages/staff-directory.js')},
      {path: '/employees/new', component: 'employee-editor', action: () => import('./pages/employee-editor.js')},
      {path: '/employees/:id/edit', component: 'employee-editor', action: () => import('./pages/employee-editor.js')},
    ]);
  }

  render() {
    return html`
      <main-nav></main-nav>
      <div id="outlet"></div>
    `;
  }
}

customElements.define('employee-app', EmployeeApp);
