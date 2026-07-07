---
name: react-component-tests
description: Generate comprehensive Vitest tests for React components using React Testing Library. Focuses on test code only; avoids modifying production code unless explicitly requested. Covers unit tests, integration tests, and user interaction scenarios.
tools:
  - codebase
  - editFiles
  - readFile
  - runInTerminal
handoffs:
  - label: Review generated tests
    agent: react-code-review
    prompt: "Review the Vitest/React Testing Library test code that was just generated for quality, completeness, coverage of user interactions, and adherence to React testing best practices."
    send: true
  - label: Apply fixes after tests pass
    agent: apply-react-code-review-fixes
    prompt: "Now that comprehensive tests are in place, apply the code review fixes from above. The tests will help verify the fixes don't break existing component behavior and interactions."
    send: true
  - label: Check best practices in tests
    agent: react-component-best-practices
    prompt: "Review the generated tests to ensure they follow React testing best practices, properly test component behavior and accessibility, and use React Testing Library idiomatically."
    send: true
---