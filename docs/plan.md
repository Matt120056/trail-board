# Trail Board Plan

## MoSCoW

**Must**
- Add new trail maintenance jobs.
- Display a list of maintenance jobs.
- Allow users to mark jobs as completed using checkboxes

**Should**
- Include a category dropdown for each job (Clearing, Repair, Signage, Safety).
- Allow users to filter jobs by category.
- Display category labels beside each job.
- Allow users to delete jobs

**Could**
- Add colour-coded categories to make jobs easier to identify.

**Won't**
- Include user accounts or login features.
- Include GPS tracking or interactive trail maps.

## Wireframe (phone)

+------------------------------------------------+
| HEADER: Trail Board                            |
| Tagline: Enter The Wild!                       |
+------------------------------------------------+
| New job:                                       |
| [Clear blocked trail] [Category ▼]    [Add]    |
|                                                |
| FEATURE: Category Filter ▼                     |
| Options: All Categories                        |
|          Clearing                              |
|          Repair                                |
|          Signage                               |
|          Safety                                |
|                                                |
| Progress: 2 of 4 done                          |
|                                                |
| [ ] Clear fallen white pine from Trail 1       |
|     Category: Clearing                [Delete] |
|                                                |
| [x] Repaint trail markers                      |
|     Category: Signage                 [Delete] |
|                                                |
| [ ] Fix bridge railing on North Loop           |
|     Category: Repair                  [Delete] |
|                                                |
| [x] Check trail for hazards                    |
|     Category: Safety                  [Delete] |
+------------------------------------------------+
| FOOTER: Built by Matt Pheaton                  |
+------------------------------------------------+

## Accessibility (POUR)

- **Perceivable:** The app must use clear text, visible labels, checkboxes, and category colours so trail crew members can easily see and understand job information.
- **Operable:** The users can operate the app using buttons, dropdown menus, and checkboxes to add, complete, and delete maintenance jobs
- **Understandable:** The app uses simple instructions, clear labels like "New job," and easy to understand categories like Clearing, Repair, Signage, and Safety.
- **Robust:** The app will use standard HTML elements and accessible form controls so it can work with different browsers, devices, and assistive technologies.