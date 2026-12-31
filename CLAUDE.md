# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

RTCWPro Stats is a web client for viewing Return to Castle Wolfenstein competitive match statistics. It consumes a REST API at `https://rtcwproapi.donkanator.com` and is deployed via AWS Amplify at `stats.rtcwpro.com`.

## Commands

- `yarn dev` - Start Vite dev server (local development against the real API)
- `yarn build` - TypeScript check + production build (`tsc && vite build`)
- `yarn ts` - TypeScript check only (no build output)
- `yarn serve` - Preview production build locally

There are no tests or linting scripts configured.

## Architecture

**Stack:** React 17, TypeScript, Vite, Chakra UI v1, react-query v3, react-router-dom v5, Nivo charts, react-table v7.

**Global state:** Region (na/eu/sa) and game type (3v3/6v6) are managed via `src/context/` using `useReducer` + React Context (`RegionTypeContext`). These values are initialized from URL query params (`?region=` and `?type=`), defaulting to `na` and `6`. Most data-fetching pages read these values from context to scope API calls.

**API layer:** `src/api/index.ts` creates a singleton `StatsApi` object with an Axios instance pointed at `API_BASE_URL` (defined in `src/constants/index.ts`). Each domain (matches, players, servers, leaders, groups, events, seasons, maps, admin, predictions) has its own `src/api/<domain>/index.ts` module exporting a factory function that receives the shared Axios agent. Pages call `StatsApi.<Domain>.<method>()` within react-query hooks.

**API types:** Response/request interfaces live in `src/api/types.ts`. Admin types are in `src/types/admin.ts`, prediction types in `src/types/predictions.ts`.

**Routing:** `src/App.tsx` defines all routes in a `<Switch>`. The layout is a sidebar (`Nav`) + main content area with a player search bar.

**Pages:** Each route maps to a page component in `src/pages/<domain>/`. Pages typically have a container component (data fetching via react-query) and a content/presentational component.

**Admin section:** Uses Discord OAuth for authentication. The OAuth flow uses `VITE_DISCORD_CLIENT_ID` from environment. Auth state is managed via `src/hooks/useAdminAuth.ts` with tokens stored in localStorage. Admin API calls require a bearer token passed to `src/api/admin/index.ts`.

**Constants:** `src/constants/index.ts` contains game-specific data (map metadata, regions, game types, stat categories, achievement descriptions, award descriptions, navigation links, class icons) and the API base URL. This is the source of truth for RTCW domain vocabulary.

**Theme:** Dark mode by default via Chakra UI's `extendTheme` in `src/theme.ts` with custom grey color scales.

## Deployment

Production deploys go through donkz's fork. Push branches to the rtcwpro organization repo, create a PR for review, then ask donkz to sync to their fork for AWS Amplify deployment.
