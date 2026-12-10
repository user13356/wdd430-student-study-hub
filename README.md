This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

Project Team members:

Cas Perche (Project Coordinator)

Benedicta Etim (Project Facilitator)

Artur Calderon (Project Manager)

Corbin Van Scheltema (Project Developer) (Team Leader)

Obicheozo Lily Nkeiruka (Project Code Reviewer)


## Getting Started

First, run the development server:

```bash
npm run dev

```


1. Base URL: /api/notes

The Notes API allows logged-in users to create, view, update and delete their personal study notes.

API endpoints
Method

Endpoint

Description

GET

/api/notes

Retrieve the logged-in user's notes

POST

/api/notes

Create a new note

PUT

/api/notes/[id]

Update an existing note

DELETE

/api/notes/[id]

Delete a note

2. GET – Retrieve Notes
Endpoint: /api/notes

Method: GET

Purpose: Retrieves all notes belonging to the logged-in user.

3. POST – Create a Note
Endpoint: /api/notes

Method: POST

Purpose: Creates a new study note.

4. PUT – Update a Note
Endpoint: /api/notes/[id]

Method: PUT

Purpose: Updates the title or content of an existing note.

5. DELETE – Delete a Note
Endpoint: /api/notes/[id]

Method: DELETE

Purpose: Deletes a selected note belonging to the logged-in user.



Local URL
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

Online URL
Open [https://wdd430-student-study-hub.vercel.app/](https://wdd430-student-study-hub.vercel.app/) with your browser to see the result.


You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

6. Known Issues
Category management is not yet available.
Notes do not yet include a note number.
Additional input validation and error messages are still needed.
Loading indicators need to be added when saving, editing and deleting notes.


7. Future Opportunities
Add category management to help students organise their notes.
Add note numbers to make notes easier to identify.
Continue improving the mobile and tablet experience.
Add more features based on student needs and feedback.


