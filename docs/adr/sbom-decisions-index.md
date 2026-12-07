# SBOM architecture decision records

**Author:** Anne Henehan
**Date:** 2026-12-07
**Scope:** OSS-SLU supply-chain security documentation

These records capture the reasoning behind SBOM automation approaches used during the Fall 2026 cybersecurity capstone and propose guidance for future contributors. They are proposed team guidance, not a claim that all repositories have adopted a new policy.

| Record | Decision |
| --- | --- |
| [SBOM-001](sbom-001-directory-vs-container-scanning.md) | Select scan targets according to the artifact and intended inventory. |
| [SBOM-002](sbom-002-conda-python-dependency-capture.md) | Capture declared dependencies and inspect the resolved scientific environment where practical. |
| [SBOM-003](sbom-003-inline-vs-standalone-ci.md) | Integrate with existing CI when it provides the right context; otherwise use a dedicated workflow. |

See the [developer guide](../guides/sbom-developer-guide.md) for commands, validation and troubleshooting.

## Implementation references

- [core_desk PR #247](https://github.com/oss-slu/core_desk/pull/247): earlier source-tree SBOM work; container and CI integration provide additional scan opportunities.
- [cv_zebrafish PR #141](https://github.com/oss-slu/cv_zebrafish/pull/141): scientific Python/Conda CI integration.
- [pao_surgery_simulator PR #142](https://github.com/oss-slu/pao_surgery_simulator/pull/142): existing test workflow; merged November 9, 2026; both SBOM provenance attestations verified December 7, 2026.
- [oss-orb PR #11](https://github.com/oss-slu/oss-orb/pull/11): dedicated workflow; generation passed on the PR, but the last observed PR state on December 7 was open with a failed SonarCloud quality gate. Post-merge attestation verification was not established by that evidence.
- [OSS-SLU Supply-Chain Security Baseline](https://github.com/oss-slu/oss_cicd_automation/blob/main/Docs/Supply_Chain_Security_Baseline.md).

Review the current baseline and repository conventions before adopting any recommendation. Update these records with a superseding ADR if the team chooses a different approach.
