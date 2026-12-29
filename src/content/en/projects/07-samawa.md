---
key: samawa
order: 7
caption: "Samawa"
tags: "Laravel 11, FilamentPHP, Next.js, MySQL"
text: "A full-stack wedding package platform featuring a FilamentPHP admin CMS and a Next.js App Router storefront."
image: "/img/projects/samawa.png"
---

## Background & Purpose

**Samawa** is a full-stack wedding package platform designed to help users explore wedding organizers, wedding packages, and bonus offerings organized by city. The project follows a realistic architecture that separates content management on the backend from a fast, interactive browsing experience on the frontend.

Before writing code, the project started with reviewing the brief, designing the Entity Relationship Diagram (ERD), and mapping out user flows so the database schema and interface worked together smoothly.

## Tech Stack

To keep both sides of the application clean and maintainable, **Samawa** pairs a modern PHP backend with a React-based frontend:

* **Laravel 11 & PHP 8:** Powers the backend architecture, relational database modeling, and RESTful APIs built with `JsonResource`.
* **FilamentPHP:** Accelerates building the admin CMS for managing wedding packages, wedding organizers, cities, and bonus packages.
* **MySQL & Postman:** Handles persistent relational data and supports API testing and endpoint documentation.
* **Next.js (App Router) & React.js:** Builds the user-facing storefront using Server and Client Components, reusable components, and slug-based dynamic routes.
* **SwiperJS & React-Toastify:** Adds interactive sliders and responsive toast notifications for smoother user feedback.

## Key Features & Implementation

* **Admin CMS & RESTful API:** Centralized backend management covering wedding cities, wedding organizers, packages, and bonus packages—all exposed via tested and documented RESTful endpoints verified in **Postman**.
* **Modern Frontend Architecture:** Uses the Next.js **App Router**, modular reusable React components, hooks, conditional rendering, and **Server Actions** for seamless form handling.
* **Interactive Navigation:** Implements dynamic routes for package and city slugs alongside address-bar-persistent modals/popups so specific views remain easy to share and revisit.

## Outcome & Takeaways

Building **Samawa** strengthened my experience with decoupled full-stack architectures connecting **Laravel 11** and **Next.js**. On the backend, **FilamentPHP** made shipping a structured admin panel remarkably fast, while the frontend gave me deeper hands-on practice with Server vs. Client Components, Server Actions, and end-to-end API integration.