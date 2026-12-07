# SBOM-002: Dependency capture for Conda and Python repositories

**Status:** Proposed
**Date:** 2026-12-07
**Author:** Anne Henehan

## Context

Scientific applications often combine Python libraries with native dependencies managed by Conda. The `cv_zebrafish` repository uses a Conda/Python test environment, unlike the Node.js applications addressed elsewhere in the capstone. An environment specification expresses intent, but a resolved environment may include transitive packages, platform-specific builds and native libraries that are not explicitly listed in source files. An environment installed outside the repository is not necessarily visible to a directory scan of that repository.

## Options considered

| Option | Benefit | Limitation |
| --- | --- | --- |
| Scan only the repository | Quick and reproducible from the checkout; useful for supported dependency declarations. | May not describe the installed Conda environment. |
| Scan the resolved environment prefix | Makes installed package metadata within that prefix available to the scanner. | Requires environment creation; results depend on platform and supported catalogers. |
| Capture both scopes and retain a Conda inventory for comparison | Provides evidence of intent and resolved dependencies. | Requires more storage and explicit interpretation of the two inventories. |

## Decision

For scientific repositories, preserve the source-tree SBOM as a baseline. Where feasible, create the project's existing Conda environment in CI and separately scan its resolved prefix. Retain a `conda list --json` inventory for spot-checking the SBOM against actual package names and versions. Use the repository's maintained environment or lockfile and record the runner platform and Syft version.

Do not assume all Conda packages or native libraries are recognized by Syft. If comparison exposes gaps, document them and retain the supplementary inventory rather than claiming complete runtime coverage.

## Consequences

- Future contributors can distinguish declared dependencies from the resolved environment.
- The project gains evidence for investigating missing or unexpected scientific dependencies.
- Environment creation increases CI time and may fail due to platform, channel or solver differences.
- A prefix scan still does not capture all operating-system libraries, external services or hardware dependencies.
- Existing scientific tests, including headless-display setup when needed, should remain unchanged.

## Validation and implementation references

Activate the intended environment, inspect `CONDA_PREFIX`, export `conda list --json`, and scan the prefix with Syft. Compare a selection of known packages and versions with the SPDX inventory. The resolved-prefix scan is a proposed improvement, not a claim that the earlier `cv_zebrafish` PR already implemented it.

- [cv_zebrafish PR #141](https://github.com/oss-slu/cv_zebrafish/pull/141)
- [Syft cataloger selection](https://oss.anchore.com/docs/guides/sbom/catalogers/)
- [Conda package inventory documentation](https://docs.conda.io/projects/conda/en/latest/commands/list.html)
- [Developer guide](../guides/sbom-developer-guide.md)
