# ADR: Local Pre-Commit Secret Scanning vs. Central CI Scanning

- **Status:** Proposed — maintainer review required
- **Date:** 2026-12-07
- **Author:** Anne Henehan
- **Scope:** OSS-SLU repositories and contributor workflows

## Context

Open-source contributors use different operating systems, editors and local development environments. Credentials can accidentally enter commits through configuration files, examples, test fixtures or debugging changes. A local scanner can catch many mistakes before they reach GitHub, but local hooks can be skipped or fail to install. Central CI gives maintainers a consistent enforcement point but typically runs after a change has been pushed. Neither approach is sufficient alone.

The objective is to reduce credential exposure while preserving a practical onboarding experience for student contributors. This ADR proposes a control strategy; it does not establish that any existing OSS-SLU repository has enabled the controls.

## Alternatives considered

| Alternative | Benefits | Limitations |
| --- | --- | --- |
| Mandatory local pre-commit hooks only | Early feedback; reduces accidental commits | Hooks can be bypassed or absent; no reliable central enforcement |
| Central CI scanning only | Consistent policy, centrally visible results, independent of local setup | Credentials may already have reached the remote; workflow failures can delay feedback |
| Layered local and central scanning | Early feedback plus centrally enforced policy | Requires maintaining scanner configuration and addressing false positives in both environments |

## Decision

Adopt layered scanning as the proposed baseline. Provide a version-controlled local hook configuration and document its setup as a standard onboarding expectation. Treat the local hook as a preventive convenience, not a trustworthy enforcement boundary. Maintain a centrally controlled secret-scanning check and require it for protected-branch merges where repository capabilities and policy permit. Use server-side push protection as an additional preventive layer where available (see the companion ADR).

Central checks should run with read-only permissions where possible, avoid exposing credentials or matched secret values in logs, and protect scanner configuration through normal code review. Use the same documented detection policy across local and central tools where technically feasible; differences in coverage should be recorded.

## Rationale

Central enforcement is more consistent across contributors, whereas local feedback reduces unnecessary review cycles. Combining these controls separates usability from enforceability. A contributor who has not installed hooks should still encounter a central control, and a contributor with a correctly configured hook receives feedback before sharing the change.

## Consequences

- Maintainers must own scanner configuration, review updates and maintain a documented false-positive exception process.
- Contributors need onboarding instructions and a clear way to request help.
- CI scanning does not retroactively make a committed credential safe; any genuine exposure must be handled through incident response.
- False positives can slow contributions. Exceptions should be narrowly scoped, justified and reviewed rather than disabling scanning globally.
- Product availability and organization permissions may constrain implementation; alternative central scanning should be evaluated where native features are unavailable.

## Implementation and validation plan

1. Inventory existing secret-scanning and branch-protection settings with authorized maintainers; do not assume coverage.
2. Agree on a scanner, pinned version, configuration ownership and documented onboarding commands.
3. Pilot the local and central checks in an approved test repository using synthetic test fixtures only. Never use live credentials as test data.
4. Verify that the local hook detects the approved fixture, and that an equivalent central check independently detects it. Verify clean changes pass.
5. Configure the central check as required for protected branches where feasible and document the exception process.
6. Review aggregate coverage, false positives and onboarding friction after the pilot.

## Related decisions and references

- [ADR: Push Protection vs. Post-Commit Alert Triage](secrets-002-push-protection-vs-alert-triage.md)
- [OSS-SLU credential hygiene and remediation guide](../guides/credential_hygiene_and_remediation_guide.md) — review for alignment before adoption.
- [GitHub: About secret scanning alerts](https://docs.github.com/en/code-security/concepts/secret-security/about-alerts)
- [GitHub: Secret leakage risks](https://docs.github.com/en/code-security/concepts/secret-security/secret-leakage-risks)
- [GitHub: Leak prevention](https://docs.github.com/en/code-security/how-tos/secure-your-secrets/prevent-future-leaks)

Disclosure: Drafted with AI assistance; proposed for contributor and maintainer review.
