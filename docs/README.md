# Project Documentation

This directory contains the technical and product documentation for Ngomong! — the English learning platform for Kampung Inggris Sardonoharjo.

## Documentation map

- [architecture.md](architecture.md) — system architecture, flow, and module responsibilities
- [design-system.md](design-system.md) — visual identity, interaction patterns, and UX principles
- [schema.md](schema.md) — database schema, core entities, and data relationships

## Summary

The platform is built with Next.js and Supabase and is organized around three core user groups:

1. Learners
2. Community visitors
3. Administrative operators

The product targets two tracks:

- Kids learning pathway
- UMKM business English pathway

It blends public marketing pages, protected authenticated learning areas, and an admin console for managing content and community operations.

## Main goals

- Provide affordable and local English learning for village community members
- Keep the learning experience playful and visual for children
- Support practical business communication for local entrepreneurs
- Enable village operators to manage content and user progress without a custom backend

## Key technical principles

- Client-first DX using Next.js App Router
- Content-driven curriculum with typed structures
- Local-first admin override layer backed by Supabase sync
- Database-enforced security via RLS and trigger-based safeguards
- Bilingual UI with Indonesian and Javanese support
