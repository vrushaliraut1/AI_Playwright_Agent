// spec: specs/todomvc-test-plan.md

import { test, expect } from './fixtures';

test.describe('TodoMVC', () => {
  test.describe('Add a Single Todo', () => {
    test('Add one todo successfully', async ({ todoPage }) => {
      await todoPage.newTodo.click();
      await todoPage.add('Buy groceries');

      await expect(todoPage.row('Buy groceries')).toBeVisible();
      await expect(todoPage.newTodo).toBeEmpty();
      await todoPage.expectCount('1 item left');
    });

    test('Do not add an empty todo', async ({ todoPage }) => {
      await todoPage.newTodo.press('Enter');
      await todoPage.newTodo.fill('   ');
      await todoPage.newTodo.press('Enter');

      await expect(todoPage.todoItems).toHaveCount(0);
      await todoPage.newTodo.fill('');
      await expect(todoPage.newTodo).toBeEmpty();
      await todoPage.expectCountAbsentOrZero();
    });
  });

  test.describe('Add Multiple Todos', () => {
    test('Add several todos in separate entries', async ({ todoPage }) => {
      await todoPage.add('Buy groceries');
      await expect(todoPage.newTodo).toBeEmpty();

      await todoPage.add('Pay bills');
      await expect(todoPage.newTodo).toBeEmpty();

      await todoPage.add('Call dentist');
      await expect(todoPage.newTodo).toBeEmpty();

      await expect(todoPage.todoItems).toHaveText([
        'Buy groceries',
        'Pay bills',
        'Call dentist',
      ]);
      await expect(todoPage.newTodo).toBeEmpty();
      await todoPage.expectCount('3 items left');
    });

    test('Duplicate todo text is handled without merging', async ({ todoPage }) => {
      await todoPage.add('Repeat task');
      await todoPage.add('Repeat task');

      await expect(todoPage.row('Repeat task')).toHaveCount(2);
      await todoPage.expectCount('2 items left');
    });
  });

  test.describe('Mark a Todo as Completed', () => {
    test('Complete an active todo', async ({ todoPage }) => {
      await todoPage.add('Buy groceries');
      await todoPage.toggle('Buy groceries');

      await expect(todoPage.checkbox('Buy groceries')).toBeChecked();
      await expect(todoPage.row('Buy groceries')).toHaveClass(/completed/);
      await todoPage.expectCount('0 items left');
      await expect(todoPage.clearCompleted).toBeVisible();
    });

    test('Cannot complete a todo that is not on the page', async ({ todoPage }) => {
      await expect(todoPage.todoItems).toHaveCount(0);
      await todoPage.newTodo.press('Enter');

      await expect(todoPage.todoItems).toHaveCount(0);
      await expect(todoPage.page.getByRole('checkbox')).toHaveCount(0);
      await todoPage.expectCountAbsentOrZero();
    });
  });

  test.describe('Unmark a Completed Todo', () => {
    test('Return a completed todo to active', async ({ todoPage }) => {
      await todoPage.add('Buy groceries');
      await todoPage.toggle('Buy groceries');
      await todoPage.toggle('Buy groceries');

      await expect(todoPage.checkbox('Buy groceries')).not.toBeChecked();
      await expect(todoPage.row('Buy groceries')).not.toHaveClass(/completed/);
      await todoPage.expectCount('1 item left');
      await expect(todoPage.clearCompleted).not.toBeVisible();
    });

    test('Unmarking an active todo has no extra effect', async ({ todoPage }) => {
      await todoPage.add('Buy groceries');

      await expect(todoPage.checkbox('Buy groceries')).not.toBeChecked();
      await todoPage.expectCount('1 item left');
      await expect(todoPage.row('Buy groceries')).not.toHaveClass(/completed/);
    });
  });

  test.describe('Delete a Todo', () => {
    test('Delete an active todo', async ({ todoPage }) => {
      await todoPage.add('Buy groceries');
      await todoPage.delete('Buy groceries');

      await expect(todoPage.row('Buy groceries')).toHaveCount(0);
      await expect(todoPage.newTodo).toBeVisible();
      await todoPage.expectCountAbsentOrZero();
    });

    test('Move away without accidentally deleting', async ({ todoPage, page }) => {
      await todoPage.add('Buy groceries');
      await todoPage.row('Buy groceries').hover();
      await todoPage.newTodo.hover();
      await expect(todoPage.row('Buy groceries')).toBeVisible();

      await page.reload();

      await expect(todoPage.row('Buy groceries')).toBeVisible();
    });
  });

  test.describe('Verify the Active Todos Count', () => {
    test('Active count changes with add, complete, and unmark actions', async ({ todoPage }) => {
      await todoPage.add('Buy groceries');
      await todoPage.add('Pay bills');
      await todoPage.expectCount('2 items left');

      await todoPage.toggle('Buy groceries');
      await todoPage.expectCount('1 item left');

      await todoPage.toggle('Buy groceries');
      await todoPage.expectCount('2 items left');

      await todoPage.toggle('Buy groceries');
      await todoPage.expectCount('1 item left');
    });

    test('Active count does not become negative', async ({ todoPage }) => {
      await todoPage.add('Buy groceries');
      await todoPage.toggle('Buy groceries');
      await todoPage.expectCount('0 items left');

      await todoPage.toggle('Buy groceries');
      await todoPage.toggle('Buy groceries');
      await todoPage.clearCompleted.click();

      await todoPage.expectCountAbsentOrZero();
      await expect(todoPage.todoItems).toHaveCount(0);
    });
  });

  test.describe('Clear Completed Todos', () => {
    test('Clear all completed todos', async ({ todoPage }) => {
      await todoPage.add('Buy groceries');
      await todoPage.add('Pay bills');
      await todoPage.add('Call dentist');
      await todoPage.toggle('Buy groceries');
      await todoPage.toggle('Call dentist');

      await todoPage.clearCompleted.click();

      await expect(todoPage.row('Buy groceries')).toHaveCount(0);
      await expect(todoPage.row('Call dentist')).toHaveCount(0);
      await expect(todoPage.row('Pay bills')).toBeVisible();
      await todoPage.expectCount('1 item left');
      await expect(todoPage.clearCompleted).not.toBeVisible();
    });

    test('Clear completed is unavailable with no completed todos', async ({ todoPage }) => {
      await todoPage.add('Buy groceries');

      await expect(todoPage.clearCompleted).not.toBeVisible();
      await expect(todoPage.row('Buy groceries')).toBeVisible();
      await todoPage.expectCount('1 item left');
    });
  });
});
