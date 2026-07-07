---
name: apply-react-code-review-fixes
description: Applies fixes from the React Code Review agent output, runs tests, and reports verification results. Handles React component modifications, hook optimizations, and state management updates.
tools:
  - codebase
  - editFiles
  - runInTerminal
  - problems
handoffs:
  - label: Generate tests for fixed code
    agent: react-component-tests
    prompt: "Generate Vitest tests for the React components that were modified in the fixes above to ensure the fixes are properly covered by tests and maintain the expected component behavior."
    send: true
  - label: Review the applied fixes
    agent: react-code-review
    prompt: "Review the React component fixes that were just applied to verify they are correct, complete, follow React best practices, and haven't introduced new issues."
    send: true
  - label: Audit best practices
    agent: react-component-best-practices
    prompt: "Audit the applied fixes against React 18+ best practices, hooks usage patterns, and performance considerations to ensure the fixes align with current React standards."
    send: true
---