<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

# Project Guidelines for AI Agent

This project is a production-quality mini product showcase website built using Next.js App Router with TypeScript.

## Tech Stack

- Next.js (latest App Router)
- TypeScript (strict mode)
- Tailwind CSS
- Local JSON data
- React Context API (cart state)
- SEO best practices

## Folder Structure Rules

Use the following structure:

/app
/products
/products/[id]
/cart
/login
/about

/components
/context
/data
/types
/utils

## Component Rules

Create reusable components:

- Navbar
- Footer
- ProductCard
- SearchBar
- FilterSidebar
- CartItem
- Button

Keep components modular and typed.

## TypeScript Rules

Always:

- define interfaces inside `/types`
- avoid `any`
- use strict typing
- create Product type model

## SEO Requirements

Each page must include:

- metadata title
- metadata description
- semantic headings
- next/image usage

Use dynamic metadata where required.

## State Management

Use:

React Context API

Persist cart using:

localStorage

Support:

- logged-in users
- guest users

## UI Requirements

Use:

Tailwind CSS

Ensure:

- responsive layout
- accessible forms
- clean spacing
- consistent typography

## Performance Rules

Use:

- next/image
- dynamic routing
- lazy loading
- reusable components

Avoid:

large monolithic components

## Data Source

Use:

/data/products.json

Do NOT call external APIs.

## Deliverables

Include:

- clean folder structure
- reusable components
- typed models
- SEO metadata
- README.md
<!-- END:nextjs-agent-rules -->
