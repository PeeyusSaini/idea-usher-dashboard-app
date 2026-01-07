# Angular Dashboard Application

A secure dashboard application built using **Angular 18 (Standalone APIs + SSR support)**.  
This project demonstrates clean Angular architecture, authentication, protected routes, debounced search, pagination, route resolvers, and a global loader implemented via HTTP interceptors.

---

🧠 Design Decisions

I followed a feature-based folder structure to keep the code modular, scalable, and easy to maintain as the application grows.

All components are built as standalone components, aligning with the latest Angular best practices and reducing unnecessary module complexity.

Authentication is handled through a dedicated AuthService and protected using Route Guards, ensuring that only authenticated users can access restricted pages.

Since the project supports SSR, I used isPlatformBrowser() to safely access browser-only APIs such as localStorage, preventing server-side execution errors.

API communication is managed via Angular services and RxJS streams, allowing a clean separation of UI and business logic.

A Route Resolver is used for the user-detail page so data is fully loaded before navigation completes, preventing UI flicker and undefined states.

A global loader is implemented through an HTTP interceptor, ensuring consistent loading indicators without duplicating logic in components.

Debounced search is implemented using RxJS to improve performance and avoid unnecessary filtering on every keystroke.

Pagination is reactive, keeping the UI state predictable and improving usability when combined with search filtering.

A Page-Not-Found route is included to gracefully handle incorrect URLs and improve user experience.

I used strict typing and Angular strict mode, ensuring type-safe, reliable, and maintainable code.

The UI is intentionally kept clean and minimal, focusing on usability, clarity, and assignment-aligned functionality rather than heavy styling.

### 🔐 Authentication
- Login using:
username: admin
password: admin123

- Token stored in browser storage
- SSR-safe (`isPlatformBrowser`)
- AuthGuard blocks unauthorized access
- Logout redirects to login
- Login page auto-redirects if already authenticated

---

### 👥 Users Dashboard
- Users fetched from a public REST API
- Displayed in a responsive table
- Smooth UX with loader + pagination + search
- Component optimized using `trackBy`

---

### 🔍 Debounced Search (RxJS)
Search is implemented using **BehaviorSubject + RxJS operators**:

- `debounceTime()` prevents filtering on every keystroke
- `distinctUntilChanged()` ignores same input
- Search runs only after typing stops

Search filters:
- name
- email
- company name
- address

---

### 📄 User Details Page
- Route: `/users/:id`
- Protected with AuthGuard
- Uses **Route Resolver** to fetch user before rendering
- Strongly typed using a User model
- Clean label/value layout

---

### ⚡ Global Loader
Handled using an **HTTP Interceptor**, meaning:

| Event | Loader |
|------|--------|
| Request starts | ON |
| Request ends | OFF |

This avoids duplicated loader logic.

---

### ❌ Page Not Found
A dedicated **404 Page** is shown when users type an invalid route.

Wildcard route is placed last.

---

### 🧠 RxJS Used For
- Authentication state
- Search filtering
- Pagination
- Loader control
- Data combination

Operators include:
`BehaviorSubject`, `combineLatest`, `map`, `debounceTime`, `distinctUntilChanged`, `catchError`, `startWith`.

---

## 📁 Folder Structure

src/app
│
├── core
│ ├── guards
│ ├── interceptors
│ ├── models
│ └── services
│
├── features
│ ├── auth
│ ├── users
│ └── not-found
│
└── shared
└── loader
---

## 🧩 Architecture Choices

- Feature-based modular structure
- Core folder for global logic
- Shared UI components
- Strong typing with models
- Guards & Resolvers instead of inline logic
- Interceptors for cross-cutting concerns
- Standalone Components (Angular 18)
- SSR-aware code patterns

---

## 🔐 Routing

/login → Public
/users → Protected
/users/:id → Protected + Resolver
/anything-else → 404 Page

---

## 📌 Pagination
- Client-side
- Page size: 5
- Page resets on search
- RxJS driven

---

## ⚙️ Install Dependencies

npm install

---

## ▶️ Run Development Server

npm start

or

ng serve

---

## 🌐 Run SSR Dev Mode

npm run dev:ssr

---

## 👤 Default Credentials

admin / admin123

---

## 🏁 Summary

This project demonstrates:

✔ Secure route handling  
✔ Reactive search with debouncing  
✔ Loader via interceptor  
✔ Resolver-based navigation  
✔ Clean Angular architecture  
✔ Production-style coding patterns  

🎥 Project Demo Video

I have recorded a complete walkthrough video explaining the UI flow, features, architecture decisions, authentication logic, RxJS usage, route guards, resolvers, loader handling, and overall code structure of this Angular assignment.

👉 Watch the full video here:
🔗 Video Link:https://www.loom.com/share/288aad5da5cf4869ad11e2fd48673af4

In the video, I cover:

✔ Login authentication & route protection
✔ Angular SSR-safe token handling with isPlatformBrowser()
✔ Feature-based project structure
✔ Users list with pagination & debounced search
✔ Loader using HTTP interceptor
✔ User detail page with route resolver
✔ Page-not-found handling
✔ RxJS driven UI state
✔ Clean standalone component architecture
✔ Code explanation + UI demonstration

This video demonstrates the complete flow from login → dashboard → user details, along with the design decisions taken to match production-level Angular best practices.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
