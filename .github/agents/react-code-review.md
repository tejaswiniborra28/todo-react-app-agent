---
name: react-code-review
description: Comprehensive React component code review focusing on correctness, performance, accessibility, best practices, and maintainability. Produces a structured fix list with file/line locations and priorities for React/TypeScript applications.
tools:
  - codebase
  - editFiles
  - runInTerminal
  - problems
handoffs:
  - label: Apply fixes, run tests, and report results
    agent: apply-react-code-review-fixes
    prompt: "Apply the fixes based on the React code review findings above. Implement fixes with the smallest safe diff. Run tests and summarize pass/fail. If a fix is risky or requires clarification, document it as needs decision."
    send: true
  - label: Generate tests for reviewed code
    agent: react-component-tests
    prompt: "Generate comprehensive Vitest tests for the React components reviewed above, focusing on the areas where issues were found. Use React Testing Library for component testing."
    send: true
  - label: Generate tests first (before fixes)
    agent: react-component-tests
    prompt: "Generate comprehensive Vitest tests for the React components reviewed above BEFORE applying fixes, to establish baseline behavior and ensure fixes don't break existing functionality. Use React Testing Library for user interactions."
    send: true
  - label: Check component best practices
    agent: react-component-best-practices
    prompt: "Audit the React components reviewed above against current best practices for React 18+, hooks usage, performance optimization, and code organization."
    send: true
---