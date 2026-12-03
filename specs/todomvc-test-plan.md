# TodoMVC Test Plan

## Application

- Website: https://demo.playwright.dev/todomvc/
- Starting state: Use a fresh browser state with no saved todos.
- Todo text is entered in the **What needs to be done?** box and submitted with **Enter**.

## 1. Add a Single Todo

### Positive Scenario

**Scenario name:** Add one todo successfully

**Test steps:**
1. Open the TodoMVC page.
2. Click inside **What needs to be done?**.
3. Type `Buy groceries`.
4. Press **Enter**.

**Expected result:**
- `Buy groceries` appears in the todo list.
- The input box becomes empty and ready for another todo.
- The active todo count shows `1 item left`.

### Negative Scenario

**Scenario name:** Do not add an empty todo

**Test steps:**
1. Open the TodoMVC page with no todos.
2. Leave **What needs to be done?** empty.
3. Press **Enter**.
4. Repeat the same test using only spaces.

**Expected result:**
- No todo is added.
- The input box stays empty.
- The active todo count and the todo list remain unchanged.

## 2. Add Multiple Todos

### Positive Scenario

**Scenario name:** Add several todos in separate entries

**Test steps:**
1. Open the TodoMVC page with no todos.
2. Type `Buy groceries` and press **Enter**.
3. Type `Pay bills` and press **Enter**.
4. Type `Call dentist` and press **Enter**.

**Expected result:**
- All three todos appear in the list in entry order.
- The input box is empty after each entry.
- The active todo count shows `3 items left`.

### Negative/Edge Scenario

**Scenario name:** Duplicate todo text is handled without merging

**Test steps:**
1. Open the TodoMVC page with no todos.
2. Enter `Repeat task` and press **Enter**.
3. Enter `Repeat task` again and press **Enter**.

**Expected result:**
- Two separate todo rows are displayed.
- Both rows contain `Repeat task`.
- The active todo count shows `2 items left`.

## 3. Mark a Todo as Completed

### Positive Scenario

**Scenario name:** Complete an active todo

**Test steps:**
1. Add `Buy groceries`.
2. Select the checkbox beside `Buy groceries`.

**Expected result:**
- The checkbox is checked.
- The todo text is visually marked as completed.
- The active todo count decreases from `1` to `0`.
- The **Clear completed** button appears.

### Negative Scenario

**Scenario name:** Cannot complete a todo that is not on the page

**Test steps:**
1. Open the TodoMVC page with no todos.
2. Look for a checkbox for a todo.
3. Try pressing **Enter** in the empty input box.

**Expected result:**
- No todo or checkbox is created.
- No todo becomes completed.
- The active todo count remains absent or shows `0`.

## 4. Unmark a Completed Todo

### Positive Scenario

**Scenario name:** Return a completed todo to active

**Test steps:**
1. Add `Buy groceries`.
2. Select the todo checkbox to mark it completed.
3. Select the same checkbox again.

**Expected result:**
- The checkbox is unchecked.
- The completed visual style is removed.
- The todo is active again.
- The active todo count increases from `0` to `1`.
- The **Clear completed** button is no longer shown when no other completed todos remain.

### Negative Scenario

**Scenario name:** Unmarking an active todo has no extra effect

**Test steps:**
1. Add `Buy groceries`.
2. Make sure the todo is active and unchecked.
3. Leave the todo unchecked.

**Expected result:**
- The todo stays active.
- The active todo count remains `1 item left`.
- No completion state or count change occurs.

## 5. Delete a Todo

### Positive Scenario

**Scenario name:** Delete an active todo

**Test steps:**
1. Add `Buy groceries`.
2. Move the pointer over the `Buy groceries` row.
3. Select the **Delete** button shown as `×`.

**Expected result:**
- `Buy groceries` is removed from the list.
- The todo count updates.
- The input box remains available for the next todo.

### Negative Scenario

**Scenario name:** Move away without accidentally deleting

**Test steps:**
1. Add `Buy groceries`.
2. Move the pointer over the todo row.
3. Move the pointer away without selecting **Delete**.
4. Refresh the page.

**Expected result:**
- The todo remains in the list before refresh.
- No todo is deleted because only moving the pointer does not delete it.
- The todo remains available after refresh if browser storage is preserved.

## 6. Verify the Active Todos Count

### Positive Scenario

**Scenario name:** Active count changes with add, complete, and unmark actions

**Test steps:**
1. Start with no todos.
2. Add `Buy groceries`.
3. Add `Pay bills`.
4. Complete `Buy groceries`.
5. Unmark `Buy groceries`.
6. Complete `Buy groceries` again.

**Expected result:**
- After two adds, the count is `2 items left`.
- After completing one todo, the count is `1 item left`.
- After unmarking it, the count is `2 items left`.
- After completing it again, the count is `1 item left`.
- Completed todos are not counted as active.

### Negative Scenario

**Scenario name:** Active count does not become negative

**Test steps:**
1. Start with no todos.
2. Complete every available todo if a todo exists.
3. Try to complete or unmark further completed todos.

**Expected result:**
- The active count reaches `0 items left` and does not go below zero.
- Clearing completed todos does not create a negative or incorrect count.

## 7. Clear Completed Todos

### Positive Scenario

**Scenario name:** Clear all completed todos

**Test steps:**
1. Add `Buy groceries`.
2. Add `Pay bills`.
3. Add `Call dentist`.
4. Complete `Buy groceries`.
5. Complete `Call dentist`.
6. Select **Clear completed**.

**Expected result:**
- `Buy groceries` and `Call dentist` are removed.
- `Pay bills` remains in the list.
- The active todo count is `1 item left`.
- The **Clear completed** button disappears.

### Negative Scenario

**Scenario name:** Clear completed is unavailable with no completed todos

**Test steps:**
1. Start with no todos.
2. Add `Buy groceries` and leave it active.
3. Look for **Clear completed**.

**Expected result:**
- **Clear completed** is not displayed.
- `Buy groceries` remains in the list.
- The active todo count remains `1 item left`.

