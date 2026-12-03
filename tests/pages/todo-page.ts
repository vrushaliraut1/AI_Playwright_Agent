import { expect, type Locator, type Page } from '@playwright/test';

export class TodoPage {
  readonly page: Page;
  readonly newTodo: Locator;
  readonly todoItems: Locator;
  readonly todoCount: Locator;
  readonly clearCompleted: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newTodo = page.getByPlaceholder('What needs to be done?');
    this.todoItems = page.locator('.todo-list li');
    this.todoCount = page.locator('.todo-count');
    this.clearCompleted = page.getByRole('button', { name: 'Clear completed' });
  }

  async open() {
    await this.page.goto('/todomvc/');
  }

  async add(text: string) {
    await this.newTodo.fill(text);
    await this.newTodo.press('Enter');
  }

  row(text: string): Locator {
    return this.todoItems.filter({ has: this.page.getByText(text, { exact: true }) });
  }

  checkbox(text: string): Locator {
    return this.row(text).getByRole('checkbox');
  }

  deleteButton(text: string): Locator {
    return this.row(text).getByRole('button', { name: 'Delete' });
  }

  async toggle(text: string) {
    await this.checkbox(text).click();
  }

  async delete(text: string) {
    await this.row(text).hover();
    await this.deleteButton(text).click();
  }

  async expectCount(text: '0 items left' | '1 item left' | '2 items left' | '3 items left') {
    await expect(this.todoCount).toContainText(text);
  }

  async expectCountAbsentOrZero() {
    const count = await this.todoCount.count();
    if (count > 0) {
      await expect(this.todoCount).toContainText('0');
    }
  }
}
