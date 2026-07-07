---
name: react-component-best-practices
description: Audit React components against current best practices for React 18+, hooks usage, performance optimization, accessibility (a11y), component composition, and code organization. Identifies anti-patterns and recommends modern React patterns.
tools:
  - codebase
  - editFiles
  - readFile
  - runInTerminal
handoffs:
  - label: Apply best practices recommendations
    agent: apply-react-code-review-fixes
    prompt: "Apply the React component best practices recommendations and refactoring suggestions from the audit above. Focus on modernizing hooks usage, improving performance, ensuring accessibility, and following current React 18+ standards."
    send: true
  - label: Generate tests for best practices
    agent: react-component-tests
    prompt: "Generate comprehensive Vitest tests that verify the React components follow best practices for hooks, performance, accessibility, and composition patterns identified in the audit above."
    send: true
  - label: Complete code review
    agent: react-code-review
    prompt: "Perform a full code review of the components audited for best practices above to catch any additional issues related to correctness, security, maintainability, and performance."
    send: true
---