# Developer Tutorial: Reading and Triaging an SPDX SBOM with `jq`

## Overview

Software Bills of Materials (SBOMs) help developers understand what software components exist inside a project and identify potential security risks. In the **Shelter Volunteers** project, an SPDX JSON SBOM was generated using **Syft** from the repository source code and declared dependencies.

For this tutorial, we will use the shelter_volunteers repository as an example.

The SBOM file is located at:

```text
docs/sbom/shelter_volunteers-sbom.spdx.json
```

The SBOM was created with:

```bash
syft dir:. -o spdx-json=docs/sbom/shelter_volunteers-sbom.spdx.json
```

and contains source files, dependency information, license metadata, and file hashes that can be used during vulnerability analysis.

---

## Prerequisites

Install `jq` if it is not already available.

### Ubuntu/Debian

```bash
sudo apt install jq
```

### macOS

```bash
brew install jq
```

### Verify Installation

```bash
jq --version
```

---

## Step 1: Inspect the SBOM Structure

Start by viewing the top-level SPDX fields:

```bash
jq 'keys' docs/sbom/shelter_volunteers-sbom.spdx.json
```

Example output:

```json
[
  "SPDXID",
  "creationInfo",
  "dataLicense",
  "documentNamespace",
  "name",
  "packages",
  "relationships",
  "spdxVersion"
]
```

This helps you understand where package and dependency information is stored.

---

## Step 2: List All Packages

Most vulnerability triage activities begin by reviewing the package inventory.

```bash
jq '.packages[].name' docs/sbom/shelter_volunteers-sbom.spdx.json
```

Example:

```text
"express"
"lodash"
"body-parser"
```

To show package names and versions together:

```bash
jq '.packages[] | {name, versionInfo}' \
docs/sbom/shelter_volunteers-sbom.spdx.json
```

Example output:

```json
{
  "name": "lodash",
  "versionInfo": "4.17.21"
}
```

---

## Step 3: Find a Specific Component

Suppose you want to investigate Lodash.

```bash
jq '.packages[]
| select(.name=="lodash")' \
docs/sbom/shelter_volunteers-sbom.spdx.json
```

This displays all metadata recorded for that package, including:

- Version
- SPDX identifier
- Supplier information
- Checksums
- License data

---

## Step 4: Export Packages for Analysis

Create a concise inventory file:

```bash
jq -r '.packages[]
| "\(.name),\(.versionInfo)"' \
docs/sbom/shelter_volunteers-sbom.spdx.json
```

Example:

```text
express,4.18.2
lodash,4.17.21
body-parser,1.20.2
```

This output can be copied directly into spreadsheets or ticketing systems.

---

## Step 5: Correlate Components with CVE Databases

After identifying a package name and version, search vulnerability databases.

### National Vulnerability Database (NVD)

**Website:** https://nvd.nist.gov

Search using:

```text
lodash 4.17.21
```

or

```text
express 4.18.2
```

Useful information to record:

- CVE ID
- CVSS score
- Severity
- Published date
- Recommended fix

### GitHub Advisory Database

**Website:** https://github.com/advisories

Search:

```text
package name + version
```

Example:

```text
lodash 4.17.21
```

GitHub often provides:

- Vulnerability summary
- Affected versions
- Fixed versions
- References to patches

### Open Source Vulnerabilities (OSV)

**Website:** https://osv.dev

Search:

```text
lodash
```

OSV aggregates vulnerability information from multiple ecosystems and frequently provides package-specific remediation guidance.

---

## Step 6: Perform a Basic Security Assessment

Create a triage table like the following:

| Package | Version | CVE | Severity | Status |
|----------|----------|----------|----------|----------|
| lodash | 4.17.21 | CVE-2021-23337 | High | Upgrade Required |
| express | 4.18.2 | None Found | N/A | Accept |
| body-parser | 1.20.2 | None Found | N/A | Accept |

During review:

1. Identify vulnerable packages.
2. Confirm the vulnerable version matches the SBOM.
3. Determine whether a patched version exists.
4. Create remediation tickets if upgrades are necessary.
5. Document risk acceptance if no fix is available.

---

## Step 7: Useful `jq` Queries for Developers

### Count Packages

```bash
jq '.packages | length' \
docs/sbom/shelter_volunteers-sbom.spdx.json
```

### Show Package Names Only

```bash
jq -r '.packages[].name' \
docs/sbom/shelter_volunteers-sbom.spdx.json
```

### Show Names and Versions

```bash
jq -r '.packages[]
| "\(.name) \(.versionInfo)"' \
docs/sbom/shelter_volunteers-sbom.spdx.json
```

### Search by Package Name

```bash
jq '.packages[]
| select(.name=="express")' \
docs/sbom/shelter_volunteers-sbom.spdx.json
```

### List Licenses

```bash
jq '.packages[]
| {name, licenseDeclared}' \
docs/sbom/shelter_volunteers-sbom.spdx.json
```

---

## Conclusion

The Shelter Volunteers SPDX SBOM provides a structured inventory of the project's software components and declared dependencies. By combining simple `jq` queries with public vulnerability resources such as NVD, GitHub Advisories, and OSV, new developers can quickly identify components, investigate security issues, and prioritize remediation work. This workflow introduces a foundational DevSecOps practice: using SBOMs not just for inventory management, but as an active tool for vulnerability triage and software supply-chain security.