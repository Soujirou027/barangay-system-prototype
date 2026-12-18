# Barangay System: UI Prototype

**Group:** 3
**Name(s):** [John Vilmar Amarille
              Rodel P. Estorco
              Nico Marlon Encisa
              Lester Soriano
              Salic Mamao]
**Section:** [BSIT-3A]
**Barangay:** Brgy. Sampaguita (fictional)

A web-based UI prototype showing how **residents** request barangay documents and track them, and how **barangay staff** review those requests. It is a prototype only: forms do not save anything, there is no database or backend, and all names, records, and numbers are fictional sample data.

## How to open the prototype

No installation is needed. It is plain HTML, CSS, and a little JavaScript.

**Option A (simplest):** download or clone the repository, then double-click `home.html` to open it in a browser.

**Option B (recommended):** open the folder in VS Code, install the *Live Server* extension, right-click `home.html`, and choose **Open with Live Server**.

Start at `home.html`. Every other page is reachable from the top menu.

## Main user flows

**Resident flow (request a document and track it)**

1. `home.html`: click **Request a Document** (or pick a service in `services.html` and click **Request now**).
2. `makerequest.html`: choose a document, fill in the form, tick the confirmation box, and click **Submit Request**. When Blotter or Complaint is chosen, the Claim method and pick-up date fields are hidden because nothing is picked up.
3. `confirmation.html`: shows a sample reference number (REQ-012 onward), the full name, the chosen document, the status (Pending), and the next step.
4. `status.html`: click **Track My Request** to see the timeline (Submitted, Under Review, Approved, Released). Sample numbers to try: `REQ-001` (Pending), `REQ-002` (Approved), `REQ-003` (Released), and `REQ-999` (not found).

**Staff flow (review requests)**

1. `stafflogin.html`: reached from the **Staff Login** button. Any username and password work (sample only). **Forgot password?** opens `forgotpassword.html`.
2. `staff.html`: search and filter requests, click **View** to open the detail dialog, then **Approve**, **Reject**, or **Mark as Released** (simulated).

## Project files

| Type | Files |
|---|---|
| Pages | `home.html`, `services.html`, `makerequest.html`, `confirmation.html`, `status.html`, `stafflogin.html`, `forgotpassword.html`, `staff.html`, `officials.html`, `announcement.html`, `about.html`, `contact.html` |
| Shared styles | `general.css` (colors, header, buttons), `footer.css` |
| Page styles | `home.css`, `services.css`, `makerequest.css`, `confirmation.css`, `status.css`, `stafflogin.css`, `forgotpassword.css`, `staff.css`, `officials.css`, `announcement.css`, `about.css`, `contact.css` |
| Scripts | `status.js`, `staff.js`, `officials.js`, `announce.js`, plus a short inline script in `confirmation.html` and `makerequest.html` |
| Assets | `announcement-images/` |

## Notes and limitations

- Nothing is saved. A new request is carried to the confirmation and tracking pages through the page address (URL), so it does **not** appear in the Staff Panel.
- Reference numbers are generated in order using the browser's `localStorage`. To reset the counter, open the browser console (F12) and run `localStorage.clear()`.
- Staff actions (approve, reject, release) only change the sample data while the page is open.
- The login and password-reset forms accept any input and send nothing.
- All names, addresses, ID numbers, and records are fictional. Emergency hotline numbers are public national numbers.

## Functional Requirements and Requirement-to-Screen Checklist

### Resident

| ID | Functional requirement | Screen / section | File |
|---|---|---|---|
| FR-01 | The system shall display the barangay services offered, each with a short description. | Six service cards | `services.html` |
| FR-02 | The system shall allow residents to submit an online request for a barangay document or service. | Request form | `makerequest.html` |
| FR-03 | The system shall let residents choose from Barangay Clearance, Business Permit, Complaint, Blotter, Special Permit, Barangay Certificate, Certificate of Residency, and Certificate of Indigency. | Document type dropdown | `makerequest.html` |
| FR-04 | The system shall collect the resident's personal information, contact details, address, and valid ID details in the request form. | Form sections 2 to 4 | `makerequest.html` |
| FR-05 | The system shall hide the claim method and pick-up date for Blotter and Complaint requests. | Conditional form fields | `makerequest.html` |
| FR-06 | The system shall show a confirmation with a reference number, full name, document, status, and next step after a request is submitted. | Confirmation card | `confirmation.html` |
| FR-07 | The system shall allow residents to track a request using its reference number. | Track form | `status.html` |
| FR-08 | The system shall display the request status (Pending, Approved, or Released) as a timeline, and show a message when the reference number is not found. | Timeline and not-found message | `status.html` |
| FR-09 | The system shall display the barangay officials and let residents view a short bio or send them a message. | Official cards with View Bio and Message dialogs | `officials.html` |
| FR-10 | The system shall display barangay announcements. | Announcement carousel | `announcement.html` |
| FR-11 | The system shall allow residents to send an inquiry to the barangay. | Contact form | `contact.html` |
| FR-12 | The system shall display emergency hotline numbers on every page. | Footer | `footer.css` and each page footer |

### Staff

| ID | Functional requirement | Screen / section | File |
|---|---|---|---|
| FR-13 | The system shall provide a staff login. | Login form | `stafflogin.html` |
| FR-14 | The system shall allow staff to request a password reset. | Forgot password form and confirmation | `forgotpassword.html` |
| FR-15 | The system shall display all resident requests in a table and summary counts by status. | Request table and counts | `staff.html` |
| FR-16 | The system shall allow staff to search requests and filter them by status and document type. | Search box and filters | `staff.html` |
| FR-17 | The system shall allow staff to view the full details of a request. | Detail dialog | `staff.html` |
| FR-18 | The system shall allow staff to approve or reject a request. | Approve and Reject buttons | `staff.html` |
| FR-19 | The system shall allow staff to mark an approved request as released. | Mark as Released button | `staff.html` |

### General

| ID | Functional requirement | Screen / section | File |
|---|---|---|---|
| FR-20 | The system shall provide a consistent navigation menu to all main pages. | Header menu | `general.css` and each page |
