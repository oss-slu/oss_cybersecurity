# SBOM-003: Existing CI integration versus standalone SBOM workflows

**Status:** Proposed
**Date:** 2026-12-07
**Author:** Anne Henehan

## Context

OSS-SLU repositories have different CI structures. In `pao_surgery_simulator`, separate backend pytest and frontend Jest jobs already supplied the appropriate contexts for SBOM generation. In `oss-orb`, the API and dashboard were addressed through a dedicated workflow. These implementations illustrate two valid integration patterns, each with its own maintenance and security trade-offs.

## Options considered

| Option | Benefit | Limitation |
| --- | --- | --- |
| Add SBOM steps to existing CI jobs | Reuses dependency setup and existing runner context; keeps tests and associated inventory in one run. | Couples SBOM failures with testing and makes the existing workflow larger. |
| Create a dedicated SBOM workflow | Separates security automation, scheduling and troubleshooting from unrelated CI. | May duplicate dependency installation and can drift from the actual build configuration. |
| Use a reusable workflow | Can standardize permissions, tool versions and artifact naming across projects. | Requires shared maintenance and a stable interface; individual projects still need appropriate scan targets. |

## Decision

Prefer existing CI integration when its dependency setup and scan context already match the intended inventory. Use a dedicated workflow when separate lifecycle, visibility or permission isolation is more useful. A standalone workflow should not be described as an inventory of a tested or shipped build unless that relationship is established.

Both approaches should generate named SPDX JSON artifacts, preserve them as downloadable workflow artifacts and attest the exact artifact bytes on trusted pushes to `main`. Pull requests may generate artifacts but should not receive elevated signing permissions. Grant elevated permissions only to the job that requires them and pin third-party actions to reviewed full commit SHAs where feasible. If signing is isolated into a second job, download the exact artifacts from the generation job before signing.

## Consequences

- Teams can select a pattern that fits their repository instead of forcing a single workflow structure.
- Existing application tests and business logic remain unchanged.
- Separate signing jobs improve privilege separation but introduce an artifact handoff to maintain.
- A passing PR generation job does not prove post-merge signing works; verification on `main` is a separate acceptance criterion.

## Implementation evidence

- [pao_surgery_simulator PR #142](https://github.com/oss-slu/pao_surgery_simulator/pull/142): inline integration in `.github/workflows/tests.yml`, merged November 9, 2026. On December 7, both downloaded backend and frontend SBOMs passed `gh attestation verify --repo oss-slu/pao_surgery_simulator`; verification identified `.github/workflows/tests.yml@refs/heads/main` and SLSA v1 provenance.
- [oss-orb PR #11](https://github.com/oss-slu/oss-orb/pull/11): standalone `.github/workflows/sbom.yml` with generation and signing jobs. The generation check passed; signing was skipped on the PR as intended. The last observed state was an open PR with a failed SonarCloud quality gate. Closure of the tracking issue is not evidence of merge or successful signing on `main`.

## References

- [OSS-SLU Supply-Chain Security Baseline](https://github.com/oss-slu/oss_cicd_automation/blob/main/Docs/Supply_Chain_Security_Baseline.md)
- [GitHub artifact attestation guide](https://docs.github.com/en/actions/how-tos/secure-your-work/use-artifact-attestations/use-artifact-attestations)
- [actions/attest](https://github.com/actions/attest)
- [Developer guide](../guides/sbom-developer-guide.md)
