# SBOM-001: Directory scanning versus container image scanning

**Status:** Proposed
**Date:** 2026-12-07
**Author:** Anne Henehan

## Context

OSS-SLU repositories do not all build or distribute software in the same way. A source directory can be scanned without Docker, which is useful during development and for projects that do not publish images. However, a source inventory is not necessarily an inventory of the deployed product. This distinction became important during the `core_desk` SBOM rollout, which included source-tree inventory work as well as subsequent CI/container work.

## Options considered

| Option | Benefit | Limitation |
| --- | --- | --- |
| Scan the source directory | Low setup cost; detects supported manifests, lockfiles and installed metadata present in the scan target. | Can include development-only declarations and miss packages installed outside the directory. |
| Scan the built container image | Captures supported package evidence from the image, including operating-system packages and installed application dependencies. | Requires an accessible image; may omit source-only or build-stage dependencies absent from the final image. |
| Maintain separate source and image SBOMs | Makes both development and delivery inventories available. | Extra artifacts, maintenance and potential confusion if scan targets are not labeled. |

## Decision

Use a directory SBOM as a practical baseline for Dockerless projects and source-level CI. When the deliverable is a container, prefer an additional scan of the actual built image, ideally referenced by its immutable digest. Retain source and image inventories separately and identify the scope, commit, tool version and image digest where applicable.

Do not treat different cataloger results as a direct measure of accuracy without a known dependency inventory. Syft selects catalogers according to scan target, so a difference in counts may reflect scope or discovery behavior rather than a defect.

## Consequences

- Contributors can start documenting dependencies without requiring Docker or changing application code.
- Release consumers receive a more relevant inventory when the shipped image is scanned.
- Teams must maintain clear artifact names and avoid labeling a source-tree inventory as a verified runtime inventory.
- If both scans are produced, comparisons should identify expected packages, versions and missing evidence rather than rely only on package totals.

## Validation and implementation references

For a source scan, run `syft scan dir:. -o spdx-json=source.spdx.json`. For a locally built image, run `syft scan docker:IMAGE_TAG -o spdx-json=image.spdx.json` after replacing `IMAGE_TAG` with the actual image tag. Record the image ID/digest separately and compare representative expected dependencies. These are example commands, not a claim that a new comparison experiment has been performed.

- [core_desk PR #247](https://github.com/oss-slu/core_desk/pull/247)
- [Syft cataloger selection](https://oss.anchore.com/docs/guides/sbom/catalogers/)
- [Syft CLI reference](https://oss.anchore.com/docs/reference/syft/cli/)
- [Developer guide](../guides/sbom-developer-guide.md)
