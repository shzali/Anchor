### 25th December 2026

- Added a progress bar which fills as tasks are set to COMPLETE.

### 23rd December 2026

- Added validation for login fields (uses Zod)
- Added error messages in login fields if one or more fields are missing

### 20th Decemober 2026

- Added validation for signup fields (uses Zod)
- Added testing for validation in signup api
- Added error messages in signup fields if one or more fields are invalid

### 16th December 2026

- Application now (mostly) works with the added authentication. Users can only view their own data.

### 11th December 2026

- Added spinners to login and logout buttons when they are clicked.

### 10th December 2026

- Added a functioning 'log out' button.
- Session data placed in React Context, to easily access session data anywhere in the code.

### 9th December 2026

- Two new routes: /login and /signup
- A functioning signin/signup system (but does not yet have validation)

### 4th December 2026

- When 'Add Category' is clicked, the combobox will automatically be prepopulated with the categories that have already been added, if any.
- Creating a category will automatically add it to the combobox.
- If the combobox has been edited, but the user exits the dialog without updating, then the combobox will be reset to the categories that are present.

### 30th November 2026

- A combobox is used to add categories (removing categories not yet implemented).
- Adding a category will persist in DB.

### 27th November 2026

- Can edit the description of a task, which will persist
- Can delete a task, which will persist
- Fixed bug where changing status of task would not save to DB
- Made changes to the visuals of adding categories (unfinished)

### 17th October 2026

- Removed the double-click functionality for changing a task's status, replaced it with simply clicking on the status badge.
- Added bulk saving to database if the statuses of multiple tasks are changed in quick succession.

### 14th October 2026

- Added some tests for creating a task.
- Task now gets saved to database as soon as it is created.

### 11th October 2026

- Integrated Jest, and added tests for retrieving data.

### 3rd October 2026

- Improved the display of categories and tasks
- Status now indicated by coloured badge instead of the coloured background of the task.
- Date now includes the day name and month name.

### 1st October 2026

- Reduced width of interface.
- Fixed bug where creating a category would suddenly add all categories to the page.

### 30th September 2026

- Can now add categories and tasks and save them.
- Correct status of task shown when loading from database.

### 26th September 2026

- Moving between dates will load the data for that date, if there is any.

### 25th September 2026

- Changing task status now persists.
- Fixed bug where a category in the 'Create Category' dialog would not be shown immediately after it was created.

### 24th September 2026

- Brought back functionality to single-click a task to change its status, and double-click it to edit it (currently local saves only).

### 23rd September 2026

- Can add a task to a category, and will persist.

### 14th September 2026

- For a particular day, you can add a category and it will be displayed on the screen.

### 30th August - 3rd September 2026

- Added database integration
- Cannot create nor save tasks yet, but when the page is loaded (showing today's date), tasks and categories for today will be fetched and displayed
- Currently adding functionality to add categories and create new ones
- Modified schema and model relations - added some more relations, while having removed some other unnecessary ones

### 22nd August 2026

- Can now update the description of a task.
- Refactored code into different components in their separate files, to clean and organise the codebase.

### 21st August 2026

- Double clicking on a task will bring up a dialog to edit the task (editing functionality does not work yet).

### 20th August 2026

- For mobile devices, tasks are displayed as a vertical list by category.
- Clicking on a task will change its 'status' (denoted by its colour). The status of a task can be: pending (uncoloured), complete (green), partially complete (yellow) or incomplete (red).
- Can add a new task to a category

### 19th August 2026

- Reinitialised project to have shadcn configured from the beginning. Adding shadcn to the existing Next.js project would not work properly.
- First making the design for smaller screens. Experimenting with design.

### 17th August 2026

- First commit.
- Can cycle between dates.
- Can add tasks.
