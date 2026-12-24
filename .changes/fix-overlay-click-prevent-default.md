### Fixed

- Modal, Drawer and Confirmation no longer cancel clicks inside their panel. Labels of checkboxes and radios, links and submit buttons placed in the panel work again (the overlay's click handler returned `false`, which makes Angular call `preventDefault()`).
- Table: clicking a header with `sortable: false` no longer cancels the click, so checkboxes or links in a header template work.
