# Bookmark API

A simple NestJS API for managing bookmarks.

## Endpoints

| Method | Endpoint        | Description               | Request Body          |
|--------|----------------|---------------------------|-----------------------|
| GET    | /bookmarks     | Get all bookmarks         | -                     |
| GET    | /bookmarks/:id | Get a bookmark by id      | -                     |
| POST   | /bookmarks     | Create a new bookmark     | CreateBookmarkDto     |
| PUT    | /bookmarks/:id | Update a bookmark by id   | UpdateBookmarkDto     |
| DELETE | /bookmarks/:id | Delete a bookmark by id   | -                     |

**Note:**  
- `:id` should be replaced with the bookmark's unique identifier.
- `CreateBookmarkDto` and `UpdateBookmarkDto` represent the expected JSON payloads for creating and updating bookmarks respectively.