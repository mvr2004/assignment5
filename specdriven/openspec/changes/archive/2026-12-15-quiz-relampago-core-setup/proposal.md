# Proposal

## Why

Quiz Relâmpago needs a small shared foundation so three teammates can build separate parts in parallel within a total of six person-hours. Agreeing on the toolchain, project boundaries, and shared quiz data and state contracts first reduces integration work while leaving feature requirements for the teammates' own changes.

## What Changes

- Establish Vite with TypeScript as the app's static-site toolchain for Netlify deployment.
- Define the initial source layout and shared question JSON and quiz state contracts.
- Record the high-level screen/state flow and divide the work into three two-hour ownership areas, with the foundation assigned to the requesting teammate.

## Capabilities

### New Capabilities

None. This change records the architecture and team contract; user-visible feature requirements will be specified in separate changes.

### Modified Capabilities

None.

## Impact

Planning artifacts only: this change establishes the intended Vite/TypeScript project setup, static Netlify deployment assumptions, source organization, and interfaces for later feature work. It does not implement the app or introduce a runtime dependency yet.
