# Project Instructions

## Admin Panel

The Admin Panel is a bonus feature that provides full CRUD (Create, Read, Update, Delete) operations for managing the json-server resources.

### Access

- **URL**: `/admin`
- **Link**: A subtle "Admin" link is available in the footer of all pages

### Features

The Admin Panel allows you to manage the following resources:

1. **Programs** - Academic programs (Bachelor/Master)
2. **News** - News articles
3. **Events** - University events
4. **Admissions** - Admission information
5. **Faculties** - School/Faculty information

### How to Use

1. **Navigate to Admin Panel**: Click the "Admin" link in the footer or go to `/admin` directly

2. **Select a Resource**: Use the sidebar to select which resource you want to manage (Programs, News, Events, Admissions, or Faculties)

3. **View Items**: The main area displays a table/list of all items for the selected resource

4. **Create New Item**: 
   - Click the "+ Create New" button
   - Fill in the form fields (required fields are marked with *)
   - Click "Create" to save

5. **Edit Item**:
   - Click the "Edit" button next to any item in the list
   - Modify the fields in the form
   - Click "Update" to save changes
   - Note: Only the most important fields are editable in the form. Other fields are preserved when updating.

6. **Delete Item**:
   - Click the "Delete" button next to any item
   - Confirm the deletion in the popup dialog

### Technical Details

- **API Base URL**: `http://localhost:3001`
- **Endpoints**: Uses the same json-server endpoints as the rest of the application
- **Methods**: 
  - `GET` - List items
  - `POST` - Create new item
  - `PUT` - Update existing item (preserves fields not in form)
  - `DELETE` - Delete item

### Form Fields by Resource

- **Programs**: Title*, Level, School, Description
- **News**: Title*, Date, Summary
- **Events**: Title*, Date, Location, Summary
- **Admissions**: Title*, Level, Deadline
- **Faculties**: Name*, Slug, Description

*Required fields

### Notes

- The Admin Panel uses the same styling and theme system as the rest of the application
- Loading and error states are handled automatically
- Changes are immediately reflected in the list after create/update/delete operations
- The form preserves existing data fields that are not shown in the form when editing

