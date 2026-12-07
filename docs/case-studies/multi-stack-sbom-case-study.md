# Implementing SBOM Automation Across Diverse Open-Source Technology Stacks

**Author:** Anne Henehan

**Project:** Open Source with SLU — Cybersecurity

**Date:** December 7, 2026

**Status:** Proposed case study for contributor and maintainer review.

## 1. Background and objective

A software bill of materials (SBOM) identifies software components and dependencies associated with a particular scan target. In an open-source environment, this inventory can help contributors understand dependency exposure, investigate vulnerabilities and support supply-chain governance. However, creating an SBOM is not the same as creating a complete, reproducible inventory of the software that is ultimately deployed. The accuracy and usefulness of the document depend on what was scanned, what dependencies were available and how the scan was configured.

During my work with OSS-SLU, I contributed to SBOM implementations across `core_desk`, `cv_zebrafish`, `pao_surgery_simulator` and `oss-orb`. These projects offered different technical and organizational constraints. The objective of this case study is to compare the implementation strategies, the evidence of successful execution, and the time required for contributions to be integrated upstream. The purpose is to identify reusable lessons rather than assume a single workflow is appropriate for every project.

## 2. Methodology

The unit of analysis is an individual SBOM implementation or automation pull request. For each repository, I record the relevant PR, its creation and merge timestamps, scan target, workflow design, evidence of artifact generation, and provenance verification status. Merge latency is elapsed time from PR creation to merge; open PRs are reported as pending, not as zero-duration merges. PR age is measured from creation to the date of observation. The comparison is descriptive, not a causal analysis of maintainer responsiveness.

I distinguish three outcomes: whether an implementation is present in a branch, whether CI successfully generated the SBOM, and whether an attestation for the resulting artifact was independently verified. Issue closure alone does not establish the latter two outcomes. An attestation is evidence of provenance and integrity for a specific artifact, not a guarantee that the inventory captures every dependency.

| Repository | PR reference | Created (UTC) | Merged (UTC) / status | Elapsed time | Verification evidence |
| --- | --- | --- | --- | --- | --- |
| core_desk | [#247](https://github.com/oss-slu/core_desk/pull/247) (initial SBOM, closed without merge); [#255](https://github.com/oss-slu/core_desk/pull/255) (automation) | 2026-10-07 15:21:21 | 2026-10-07 19:14:37 — merged | 3 h 53 min 16 s | Automation PR merged; independent attestation verification not documented in the evidence collected here |
| cv_zebrafish | [#141](https://github.com/oss-slu/cv_zebrafish/pull/141) | 2026-10-26 00:48:21 | 2026-10-27 23:04:38 — merged | 1 d 22 h 16 min 17 s | Automation PR merged; independent attestation verification not documented in the evidence collected here |
| pao_surgery_simulator | [#142](https://github.com/oss-slu/pao_surgery_simulator/pull/142) | 2026-11-09 16:19:15 | 2026-11-09 23:09:41 — merged | 6 h 50 min 26 s | Both SBOM attestations verified on 2026-12-07 |
| oss-orb | [#11](https://github.com/oss-slu/oss-orb/pull/11) | 2026-11-19 21:27:22 | Open as of 2026-12-07 | Approximately 18 days open | PR generation passed; main-branch verification not established |

## 3. Comparative implementation analysis

### core_desk: directory scanning versus build-oriented automation

The initial `core_desk` contribution used Syft to generate an SPDX JSON inventory from a source directory without requiring Docker. This approach provided an accessible starting point for local analysis and allowed dependency documentation to be created independently of a full application build. Later automation work introduced build-oriented CI inventory and provenance practices. The automation PR (#255) merged on October 7, whereas the initial SBOM PR (#247), opened September 21, was closed without merging. The exact scan target of the merged automation workflow and independent provenance verification were not confirmed in the evidence collected for this study; accordingly, I do not treat it as a verified container-image scan.

The distinction is important because Syft's directory catalogers can detect declared dependencies as well as installed packages, while image catalogers focus on evidence present in the image. A directory scan may identify dependencies that never make it into a deployed image; a container scan may identify operating-system packages and installed components absent from the source checkout. Neither inventory is inherently superior without a defined objective. For deployment-oriented analysis, scanning the actual built artifact is generally a better match for the question of what is shipped. For early development, a directory scan can be useful before the build is available.

### cv_zebrafish: scientific computing and Conda/Python

Scientific repositories introduce a different challenge: dependencies may span Python packages, Conda environments and native libraries. A source checkout may expose environment definitions without exposing the installed environment. A CI job that creates the environment establishes a more concrete execution context, but the SBOM still needs to target the relevant installed environment to capture its contents. Installing an environment outside the repository and then scanning only the repository is not sufficient evidence of complete environment coverage.

My contribution used the existing test workflow as the integration point for SBOM automation. The practical lesson is that an established CI environment can reduce duplicate setup work, but its existence alone does not prove that a scan includes every runtime dependency. Future contributors should record the environment path, scan scope and cataloger configuration and compare the resulting inventory with package-manager records where possible.

### pao_surgery_simulator: full-stack integration with existing tests

The PAO Surgery Simulator contains a Python backend and React frontend. Rather than introduce a separate security pipeline, PR #142 extended the existing `.github/workflows/tests.yml` workflow to create separate SPDX JSON SBOMs for both components, preserve them as downloadable artifacts and attest their provenance on pushes to `main`. The existing pytest and Jest test steps were preserved according to the PR description. Job-level permissions and a pinned SBOM action were part of the hardening work.

The PR merged on November 9, 2026. On December 7 I downloaded both artifacts from a successful main-branch run and verified them with `gh attestation verify --repo oss-slu/pao_surgery_simulator`. Both verifications succeeded and identified `.github/workflows/tests.yml@refs/heads/main` as the build and signer workflow. Both attestations used the SLSA v1 provenance predicate. This is concrete evidence that the delivered SBOM files were associated with the expected repository and workflow.

### oss-orb: separate workflow and integration constraints

The `oss-orb` repository contains independently managed Node.js components in `api/` and `app/`. PR #11 introduced a standalone `.github/workflows/sbom.yml` with triggers for pushes and pull requests to `main`, plus manual dispatch. The workflow installs dependencies, generates separate SPDX JSON files and uploads both artifacts. A separate job attests them on pushes to `main`.

The SBOM generation checks, CodeQL and formatting passed in the observed PR results. SonarCloud reported a failing quality gate, and no review had been submitted at the time of the last PR status check. The PR remained open and no main-branch SBOM runs were found. The tracking issue's closure therefore does not establish that the automation was merged or that post-merge attestations exist. This is an example of the difference between functional implementation and organizational adoption. The SonarCloud findings should not be attributed to a particular cause without examining the specific rules.

## 4. Findings and trade-offs

| Dimension | Source-directory approach | Build/CI approach |
| --- | --- | --- |
| Accessibility | Can run locally without Docker for directory targets | Requires a functioning pipeline; a container target may require image access |
| Inventory scope | Declared and locally installed dependencies within the selected target | Depends on the exact scan target; an image or installed-environment scan can reveal shipped or installed components |
| Repeatability | Depends on local versions, checkout and environment | Can standardize versions, setup, commit and artifact retention |
| Provenance | Local output alone does not establish CI provenance | Attestations can associate the exact output with a workflow and repository |
| Adoption | Useful even before a PR merges | Depends on CI checks, permissions, review and upstream integration |

### Limits of the inventory comparison

The available evidence supports a qualitative comparison of scan targets and CI integration, not a controlled measurement of SBOM accuracy. I did not collect paired directory and built-artifact inventories generated from the same commit with comparable tool versions and configurations. Therefore, I cannot report reliable differences in package counts, inventory overlap, or completeness. A follow-up experiment could compare unique package URLs (or normalized package name/version pairs) across those paired inventories and investigate representative differences against package-manager and build records. A larger inventory alone would not establish greater accuracy.

### Merge velocity and delivery

Of the four automation PRs, three had merged by December 7, 2026. CoreDesk #255 merged in approximately 3 hours 53 minutes, PAO #142 in 6 hours 50 minutes, and cv_zebrafish #141 in 46 hours 16 minutes. The median merge latency among these three merged PRs was approximately 6 hours 50 minutes. OSS-ORB #11 had remained open for approximately 18 days at the time of observation, with a failing SonarCloud check despite passing SBOM generation. Its elapsed open time is not a completed merge latency and is excluded from the median. The earlier CoreDesk #247 PR is also excluded because it was closed without merging. These timestamps came from `gh pr list --author @me --state all --json number,title,state,createdAt,mergedAt,url`, collected across the four repositories on December 7.

The case studies illustrate that a passing workflow is only one aspect of successful delivery. Review availability, quality gates and repository policies can affect the integration of a change. With only four repositories and no controlled experiment, this analysis cannot determine that any one factor caused a difference in merge time.

## 5. Recommendations and conclusion

Future OSS-SLU contributors should define the purpose of each inventory before choosing a scan target. Source inventories are a reasonable starting point for Dockerless projects, while deployment-oriented inventories should target the artifact or installed environment actually delivered. Record the scan target and tool version, preserve the inventory as an artifact, and verify attestations against the expected repository and workflow after merging. Use existing CI when it already provides the appropriate environment; use standalone workflows when independent ownership or scheduling justifies the maintenance cost.

My biggest takeaway from this work is that implementing a security control involves more than getting a tool to run. The control must produce evidence that other contributors can interpret and reproduce, and it must be integrated into the team's workflow. The differences across these repositories demonstrate why supply-chain security should establish consistent objectives while allowing implementation choices to reflect the technology stack and development process.

## References

- [OSS-SLU Supply-Chain Security Baseline](https://github.com/oss-slu/oss_cicd_automation/blob/main/Docs/Supply_Chain_Security_Baseline.md) — project implementation reference; current internal contents not independently rechecked for this study.
- [Anchore: Syft package catalogers](https://oss.anchore.com/docs/guides/sbom/catalogers/)
- [Anchore: Syft command-line reference](https://oss.anchore.com/docs/reference/syft/cli/)
- [GitHub: Artifact attestations](https://docs.github.com/en/actions/concepts/security/artifact-attestations)
- [GitHub: Using artifact attestations](https://docs.github.com/en/actions/how-tos/secure-your-work/use-artifact-attestations/use-artifact-attestations)
- [GitHub CLI: gh attestation verify](https://cli.github.com/manual/gh_attestation_verify)

Disclosure: Drafted with AI assistance using contributor-provided PR metadata and verification output; submitted for contributor and maintainer review.
