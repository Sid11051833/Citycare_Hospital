# CityCare Hospital – Updated React + Tailwind Project

## Run locally
1. Extract the ZIP file.
2. Open the `hospital-react` folder in VS Code.
3. Open Terminal in that folder.
4. Run `npm install`.
5. Run `npm run dev` and open the localhost URL printed by Vite.

## Demo administrator login
- Email: `admin@hospital.com`
- Password: `admin123`

## Updated features
- Redesigned responsive home page and navigation
- Doctor directory with profile photos, specialties, experience and availability
- Admin dashboard with summary cards and recent appointments
- Patient dashboard with upcoming visits
- Appointment booking, editing, cancellation and status filtering
- Patient registration and extended patient record details (blood group, allergies and medical notes)
- Search/filter for doctors, patients and appointments
- Redesigned login and signup pages
- Light/dark theme toggle (theme preference saved in browser)
- Responsive layouts and horizontally scrollable data tables on small screens

## Files updated
- `tailwind.config.js`
- `src/index.css`
- `src/components/Navbar.jsx`
- `src/components/Layout.jsx`
- `src/components/Table.jsx`
- `src/components/Field.jsx`
- `src/components/CrudManager.jsx`
- `src/pages/Home.jsx` and `src/pages/Home.css`
- `src/pages/DoctorList.jsx`
- `src/pages/AdminDashboard.jsx`
- `src/pages/UserDashboard.jsx`
- `src/pages/PatientList.jsx`
- `src/pages/PatientDetails.jsx`
- `src/pages/MyAppointments.jsx`
- `src/pages/Login.jsx`
- `src/pages/Register.jsx`
- `src/pages/AppointmentBooking.jsx`
- `src/utils/fields.js`

## Important demo limitation
This starter project stores demo accounts, patients and appointments in the browser's `localStorage`. It is suitable for a local college/demo project, not for real patient data or production healthcare use. For a real deployment, connect a secure backend, database, server-side authentication and appropriate privacy/security controls. Doctor photos are loaded from Unsplash and require an internet connection.
