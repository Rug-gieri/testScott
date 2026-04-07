# Plan: Form Validation using Zod

Add robust validation for the Login and Password fields using Zod to ensure data integrity and improve the user experience with immediate feedback.

## User Review Required

> [!IMPORTANT]
> The current plan assumes standard validation rules (e.g., login must be an email and password must be at least 6 characters). Should these criteria be different?

## Proposed Changes

### Core Logic & State

#### [MODIFY] [page.tsx](file:///c:/Users/Rug/Documents/scott/scott/app/page.tsx)
-   Import `zod`.
-   Define a `loginSchema` using Zod.
-   Add `formData` and `formErrors` states using `useState`.
-   Implement a `handleLogin` function that:
    1.  Prevents the default button action.
    2.  Validates the `formData` against the `loginSchema`.
    3.  If valid, proceeds to the `home` view.
    4.  If invalid, populates the `formErrors` state with user-friendly messages.

### User Interface

#### [MODIFY] [page.tsx](file:///c:/Users/Rug/Documents/scott/scott/app/page.tsx)
-   Update the `<input>` elements in the login view to use `value` and `onChange` from the `formData` state.
-   Add conditional rendering to show error messages (small red text) below each invalid input.

#### [MODIFY] [globals.css](file:///c:/Users/Rug/Documents/scott/scott/app/globals.css)
-   Add a styling class for error messages (e.g., `.error-msg`).
-   Optional: style inputs with an error border (e.g., `.form-input.error`).

## Verification Plan

### Automated Tests
-   Since I don't have unit tests set up yet, I will verify by running the app and testing:
    1.  Empty inputs should trigger "Required" errors.
    2.  Invalid emails should trigger format errors.
    3.  Short passwords should trigger length errors.
    4.  Valid inputs should successfully switch the view to "home".

### Manual Verification
-   Directly test the chat landing page interaction after a successful login to ensure no regressions.
