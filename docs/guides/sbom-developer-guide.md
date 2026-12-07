# SBOM developer guide: scientific and Dockerless repositories

**Author:** Anne Henehan | **Date:** 2026-12-07

This guide helps OSS-SLU contributors generate, inspect, preserve and verify software bills of materials (SBOMs). It is intended for developers working with Node.js, Python, Conda and projects that do not require Docker. Follow the [OSS-SLU Supply-Chain Security Baseline](https://github.com/oss-slu/oss_cicd_automation/blob/main/Docs/Supply_Chain_Security_Baseline.md) and project-specific requirements when integrating these examples.

## 1. Understand what is being scanned

An SBOM is an inventory of software components discovered within a specified scope. SPDX JSON provides a structured representation of that inventory. Syft is the tool used to discover packages. Provenance attestation binds an artifact digest to information about its build and signing identity; it does not establish that the inventory is complete, free of vulnerabilities or legally compliant.

| Project type | Suggested scan target |
| --- | --- |
| Dockerless repository | Source directory and supported dependency files |
| Node.js API/dashboard | Separate component directories after appropriate dependency setup |
| Python/Conda scientific project | Source directory plus a separately identified resolved environment prefix where practical |
| Containerized deployment | Actual built image, in addition to source inventory when useful |

See [SBOM-001](../adr/sbom-001-directory-vs-container-scanning.md) and [SBOM-002](../adr/sbom-002-conda-python-dependency-capture.md) for the reasoning.

## 2. Install and run Syft locally

On macOS with Homebrew:

```bash
brew install syft jq gh
syft version
```

Other platforms can use the [official Syft installation instructions](https://github.com/anchore/syft#installation). Run the following from the repository root. Use a temporary directory outside the source tree so previous outputs are not included in future scans.

```bash
SBOM_DIR=$(mktemp -d)
syft scan dir:. -o "spdx-json=$SBOM_DIR/source.spdx.json"
ls -lh "$SBOM_DIR"
```

For separate Node.js components (adapt the paths to your repository):

```bash
syft scan dir:api -o "spdx-json=$SBOM_DIR/api.spdx.json"
syft scan dir:app -o "spdx-json=$SBOM_DIR/app.spdx.json"
```

If the project requires dependency installation, use its documented process and lockfile. Do not generate or update lockfiles merely to create an SBOM. For an npm project with a committed package-lock file, `npm ci --ignore-scripts --no-audit --no-fund` is suitable for inventory-oriented dependency installation when lifecycle scripts are not needed. This does not substitute for the project's normal build or test process.

## 3. Capture a Conda environment

From the repository root, use the project's existing environment configuration (for example, `environment.yml` if that is the actual filename):

```bash
conda env create -f environment.yml
conda env list
```

Activate the environment named in that configuration; replace `YOUR_ENV` with its actual name. Do not scan the base environment by accident.

```bash
conda activate YOUR_ENV
printf 'Environment: %s\n' "$CONDA_PREFIX"
conda list --json > "$SBOM_DIR/conda-packages.json"
syft scan "dir:$CONDA_PREFIX" -o "spdx-json=$SBOM_DIR/conda-environment.spdx.json"
```

Keep the source and environment inventories separate. Spot-check package names and versions against the Conda inventory. Scanner coverage is not guaranteed for every package type. Review artifacts for unintended sensitive information, including private package references, before publishing them.

## 4. Validate the generated inventory

For a basic JSON and SPDX structure check:

```bash
FILE="$SBOM_DIR/source.spdx.json"
jq -e '(.spdxVersion | startswith("SPDX-")) and (.packages | type == "array")' "$FILE"
jq '.packages | length' "$FILE"
jq -r '.packages[] | [.name, (.versionInfo // "unknown")] | @tsv' "$FILE" | head -20
```

A successful check demonstrates basic structure, not full SPDX conformance or completeness. Use a schema-aware SPDX validator when formal validation is required. Compare representative expected dependencies to the inventory; record omissions and avoid treating a package count as a coverage score. Record the source commit, scan scope and Syft version.

## 5. Integrate with GitHub Actions

Use existing CI when it already prepares the intended scan context, or create a dedicated SBOM workflow when separation is useful. See [SBOM-003](../adr/sbom-003-inline-vs-standalone-ci.md).

```mermaid
flowchart TD
    A[Node.js component directories] --> D[Syft directory scan]
    B[Python or Conda environment] --> D
    C[Built container image] --> E[Syft image scan]
    D --> F[SPDX JSON inventory with labeled scope]
    E --> F
    F --> G[Upload named workflow artifact]
    G --> H{Trusted push to main?}
    H -->|No| I[Generation evidence only]
    H -->|Yes| J[Download exact artifact in signing job]
    J --> K[OIDC and Sigstore provenance attestation]
    K --> L[Verify downloaded artifact with GitHub CLI]
```

Recommended implementation steps:

1. Configure triggers for pushes and pull requests to `main`, and optional manual dispatch for troubleshooting.
2. Check out the repository with read-only permissions and disable persistent checkout credentials unless needed.
3. Reuse the project's dependency setup, then generate separate SPDX JSON files using `anchore/sbom-action` with `format: spdx-json`, a specific `path` and `output-file`.
4. Set `upload-artifact: false` on the Anchore action when using a separate `actions/upload-artifact` step. Use a clear name and `if-no-files-found: error` for the latter.
5. If signing in another job, use `actions/download-artifact` to retrieve the same files from the current run. Restrict the signing job to a trusted push to `main` and grant only the permissions needed for that job.
6. Use `actions/attest` with `subject-path` pointing to the actual SPDX JSON file. This creates provenance **for the SBOM file**; it is distinct from attesting a binary or image with an attached SBOM predicate.

A separate signing job can follow this permission and condition pattern (fragment, not a complete workflow):

```yaml
permissions: {}
jobs:
  # The generation job must be defined separately.
  attest-sboms:
    needs: generate-sboms
    if: github.event_name == 'push' && github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    permissions:
      id-token: write
      attestations: write
      artifact-metadata: write
    steps:
      - name: Download SBOM
        uses: actions/download-artifact@v4
        with:
          name: project-sbom
      - name: Attest SBOM provenance
        uses: actions/attest@v4
        with:
          subject-path: project.spdx.json
```

The generation job needs its own `contents: read` permission for checkout. The version tags in this fragment illustrate the existing project pattern, not a recommendation to bypass action pinning: replace them with reviewed full commit SHAs according to the team's security policy. Check the [attest action documentation](https://github.com/actions/attest) for version-specific permission requirements.

## 6. Download and verify after merge

The PAO Surgery Simulator provides a verified example. Its PR #142 merged November 9, 2026. Both backend and frontend attestations were verified December 7, 2026.

```bash
REPO=oss-slu/pao_surgery_simulator
RUN_ID=$(gh run list --repo "$REPO" --workflow tests.yml \
  --branch main --event push --status success --limit 1 \
  --json databaseId --jq '.[0].databaseId')
```

Check that `RUN_ID` is nonempty and refers to a run after the SBOM workflow was merged. Then download into a new directory:

```bash
VERIFY_DIR=$(mktemp -d)
gh run download "$RUN_ID" --repo "$REPO" --dir "$VERIFY_DIR" \
  -n pao-backend-sbom -n pao-frontend-sbom

gh attestation verify "$VERIFY_DIR/pao-backend-sbom/pao-backend-sbom.spdx.json" --repo "$REPO"
gh attestation verify "$VERIFY_DIR/pao-frontend-sbom/pao-frontend-sbom.spdx.json" --repo "$REPO"
```

Expected: `Verification succeeded!` for each file. Review the reported source repository, build workflow, signer workflow and predicate type. For the PAO example, the expected workflow is `.github/workflows/tests.yml@refs/heads/main` and the provenance predicate is `https://slsa.dev/provenance/v1`. Record the actual run ID, verification date and outcome in the PR or tracking issue. Adapt artifact names and workflow filenames for other repositories.

## 7. Troubleshooting reference

| Symptom | What to check |
| --- | --- |
| Syft not found | Confirm installation and `syft version`. |
| No packages or unexpected inventory | Confirm the scan target, installed dependency locations, cataloger support and expected scope. |
| Conda environment missing | Verify the environment name and `CONDA_PREFIX`; confirm the environment was created successfully. |
| Artifact upload fails | Check the output filename and working directory against the upload step's path. |
| Signing job skipped on a PR | Expected when signing is restricted to main-branch push events. |
| Signing fails | Check job-level permissions, repository attestation support, artifact download and exact file paths. |
| Verification cannot find an attestation | Use an unmodified artifact from a successful signing run on `main`; check the repository and CLI authentication. |
| SonarCloud quality gate fails | Inspect the exact findings before changing the workflow. Check action pinning, permissions and checkout credential handling when relevant. |
| GitHub API returns SAML/SSO error | Authorize the relevant GitHub CLI token for the organization using the approved SSO process. |

## 8. Completion checklist

- [ ] Correct scan target and dependency setup documented.
- [ ] SPDX JSON files generated and structurally checked.
- [ ] Representative dependencies spot-checked against an independent inventory.
- [ ] Artifacts downloadable from a successful CI run.
- [ ] Signing limited to intended trusted events with appropriate permissions.
- [ ] Existing application tests and logic unchanged.
- [ ] Both provenance verification and its limitations documented.
- [ ] No secrets or unintended sensitive information added to the repository or published artifacts.

## References

- [Syft documentation and installation](https://github.com/anchore/syft)
- [Syft CLI reference](https://oss.anchore.com/docs/reference/syft/cli/)
- [Syft catalogers](https://oss.anchore.com/docs/guides/sbom/catalogers/)
- [Conda list](https://docs.conda.io/projects/conda/en/latest/commands/list.html)
- [GitHub artifact attestation documentation](https://docs.github.com/en/actions/how-tos/secure-your-work/use-artifact-attestations/use-artifact-attestations)
- [PAO PR #142](https://github.com/oss-slu/pao_surgery_simulator/pull/142)
- [OSS-ORB PR #11](https://github.com/oss-slu/oss-orb/pull/11)
