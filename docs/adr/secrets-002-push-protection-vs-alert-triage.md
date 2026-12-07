# ADR: Push Protection vs. Post-Commit Secret Alert Triage

- **Status:** Proposed — maintainer review required
- **Date:** 2026-12-07
- **Author:** Anne Henehan
- **Scope:** OSS-SLU repositories and credential incident response

## Context

Detecting a credential after it reaches a shared repository is fundamentally different from blocking it before the push succeeds. A leaked credential may remain accessible in Git history, logs, forks or copies even after removal from the latest commit. Push protection can prevent certain supported secrets from being pushed, but it is not exhaustive. Existing exposures, unsupported patterns, approved bypasses and missed detections still require a response process.

This decision defines how preventive and detective controls should complement each other. It is a proposed governance decision, not an assertion about current organization settings or authority to change those settings.

## Alternatives considered

| Alternative | Benefits | Limitations |
| --- | --- | --- |
| Push protection only | Stops many supported credentials before remote exposure | Incomplete detection coverage; does not resolve historical exposures or bypasses |
| Post-commit scanning and triage only | Can identify historical and newly pushed exposures | Detection takes place after potential disclosure; greater remediation burden |
| Push protection plus ongoing alert triage | Reduces exposure and provides response coverage for missed or historical secrets | Requires ownership, bypass governance and a repeatable response process |

## Decision

Enable repository-level push protection where available and authorized, alongside ongoing secret scanning and a documented alert-triage process. Use restricted or delegated bypass where the repository's plan and organization settings support it. A bypass must be justified, narrowly scoped and reviewed; confirmed live credentials must not be intentionally committed.

Assign an accountable maintainer or security contact for alert ownership. Confirm incident escalation routes and response targets with the organization before adoption. Avoid publishing raw credentials, sensitive alert details or internal incident evidence in public issues or PRs.

## Rationale

Preventing exposure reduces the need for urgent rotation and incident investigation. Post-commit scanning remains essential because prevention only covers the supported patterns and situations a platform can detect. Combining these controls creates defense in depth and a clear accountability path for alerts that still occur.

## Proposed alert response

1. Assess the alert through the approved private security channel. Identify the credential type, owner and affected system without copying the secret into public documentation.
2. Treat a credible exposed credential as potentially compromised. Coordinate prompt revocation or rotation with its owner, including continuity planning when necessary.
3. Remove hardcoded references and replace them with approved secrets-management mechanisms. Coordinate any history cleanup with maintainers; deletion or history rewriting is not a substitute for revocation.
4. Investigate potential use and exposure using authorized logs and incident procedures. Escalate according to organizational policy.
5. Record remediation evidence without secret values. Resolve the alert only when the response is documented or an authorized reviewer confirms a valid false positive.

## Consequences

- Contributors may encounter blocked pushes and need clear remediation or escalation instructions.
- Security owners need permissions, a private reporting channel and capacity for alert triage.
- Delegated bypass and native secret scanning availability vary by plan and repository visibility. Alternative controls should be documented where native features are unavailable.
- A low alert count is not proof of zero secret exposure. Metrics should be interpreted alongside repository coverage and detection limitations.

## Implementation and validation plan

1. Review repository eligibility, existing configuration, current remediation documentation and ownership with authorized maintainers.
2. Pilot push protection and alert handling in an approved test repository using only documented synthetic test fixtures.
3. Confirm that supported test detections block pushes when expected, and that the approved response process can be exercised without any real secret exposure.
4. Document bypass approvers, escalation routes and evidence-handling requirements.
5. Track coverage, open alert age, time to remediation and bypass trends in aggregate; do not disclose sensitive alert contents.

## Related decisions and references

- [ADR: Local Pre-Commit Secret Scanning vs. Central CI Scanning](secrets-001-pre-commit-vs-central-scanning.md)
- [OSS-SLU credential hygiene and remediation guide](../guides/credential_hygiene_and_remediation_guide.md) — review for alignment before adoption.
- [GitHub: Push protection](https://docs.github.com/en/code-security/concepts/secret-security/push-protection)
- [GitHub: Enabling delegated bypass](https://docs.github.com/en/code-security/how-tos/secure-your-secrets/manage-bypass-requests/enable-delegated-bypass)
- [GitHub: Remediating a leaked secret](https://docs.github.com/en/code-security/tutorials/remediate-leaked-secrets/remediating-a-leaked-secret)

Disclosure: Drafted with AI assistance; proposed for contributor and maintainer review.
