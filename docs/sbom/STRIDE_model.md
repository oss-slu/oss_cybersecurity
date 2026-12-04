# STRIDE Threat Model for OSS-SLU Containerized Web Applications

## Scope

This threat model is limited to containerized web applications and supporting infrastructure within the OSS-SLU ecosystem. The analysis focuses on common attack surfaces found across OSS-SLU repositories, including web application ingress endpoints, environment variable and secret management, third-party package dependencies, GitHub-based development workflows, and Docker container boundaries.

The model does not attempt to address unrelated student projects, enterprise systems outside OSS-SLU, or non-containerized applications. Instead, it identifies threats and mitigations that are broadly applicable to OSS-SLU repositories using modern DevSecOps practices and open-source software development workflows.

## STRIDE Analysis

| STRIDE Category | Threat | Attack Surface | Potential Impact | Mitigation |
|----------------|---------|----------------|------------------|------------|
| **Spoofing** | Unauthorized users impersonate legitimate users | Login forms, API endpoints, session cookies | Account compromise, unauthorized access to data | Strong authentication, HTTPS, secure session management, password hashing, MFA where feasible |
| **Tampering** | Modification of application code, data, or container configurations | Mounted volumes, exposed APIs, CI/CD pipelines | Data corruption, malicious application behavior | Read-only containers where possible, input validation, integrity checks, least-privilege file permissions |
| **Repudiation** | Users deny performing actions due to insufficient logging | Application logs, API transactions | Difficulty investigating incidents | Centralized logging, timestamped audit trails, user activity records |
| **Information Disclosure** | Exposure of sensitive information through environment variables or misconfigurations | `.env` files, Docker images, application error messages, logs | Credential leakage, database compromise | Secrets management, never commit secrets to Git, sanitize logs, suppress detailed error messages in production |
| **Denial of Service (DoS)** | Resource exhaustion through excessive requests | Web ingress endpoints, application containers | Service unavailability, degraded performance | Rate limiting, request size limits, container resource quotas (CPU/memory), monitoring |
| **Elevation of Privilege** | Attacker gains higher privileges within the container or host | Container runtime, vulnerable dependencies, root containers | Host compromise, unauthorized administrative access | Run containers as non-root users, enforce least privilege, apply security patches, use container isolation controls |

---

## Key Attack Surface Analysis

### 1. Ingress Endpoints

Student web applications typically expose HTTP/HTTPS endpoints through containerized services.

#### Threats
- SQL Injection
- Cross-Site Scripting (XSS)
- Cross-Site Request Forgery (CSRF)
- Credential stuffing attacks
- Denial-of-Service (DoS) attacks

#### STRIDE Mapping
- Spoofing
- Tampering
- Denial of Service
- Information Disclosure

#### Mitigations
- Input validation and output encoding
- Parameterized database queries
- Authentication and authorization controls
- Rate limiting and Web Application Firewall (WAF) protections
- HTTPS/TLS encryption

---

### 2. Environment Variable Exposure

Containers commonly use environment variables to store configuration values such as database credentials, API keys, and secret tokens.

#### Threats
- Secrets committed to source control GutHub repositories
- Exposure through container inspection commands
- Exposure of API keys, database credentials, or tokens through misconfigured .env files
- Leakage via logs, debugging output, or error messages
- Leakage through GitHub Actions logs

#### STRIDE Mapping
- Information Disclosure
- Elevation of Privilege

#### Mitigations
- Use dedicated secret management solutions
- Exclude `.env` files from Git repositories
- Apply least-privilege credentials
- Rotate secrets regularly
- Restrict access to runtime configuration data

---

### 3. Unpinned Third-Party Packages

Many student projects rely on external libraries downloaded during container builds.

#### Threats
- Supply-chain attacks
- Malicious package updates
- Dependency confusion attacks
- Introduction of known vulnerabilities
- Risks introduced through npm, pip, Maven, or other package ecosystems used by OSS-SLU projects


#### STRIDE Mapping
- Tampering
- Elevation of Privilege
- Information Disclosure

#### Mitigations
- Pin dependency versions explicitly
- Scan dependencies with vulnerability scanners
- Verify package sources
- Generate and maintain a Software Bill of Materials (SBOM)
- Apply regular dependency updates and patch management

---

### 4. Container Boundaries

Although containers provide process isolation, they are not complete security boundaries.

#### Threats
- Container escape vulnerabilities
- Excessive Linux capabilities
- Running processes as the root user
- Misconfigured mounted volumes

#### STRIDE Mapping
- Elevation of Privilege
- Tampering
- Information Disclosure

#### Mitigations
- Run containers as non-root users
- Drop unnecessary Linux capabilities
- Enable read-only file systems when possible
- Limit host volume mounts
- Keep container runtimes and base images updated
- Enforce least-privilege networking policies

---
### 5. GitHub Actions and Repository Workflows

OSS-SLU repositories frequently rely on GitHub Actions for testing, dependency management, SBOM generation, and deployment automation.

#### Threats
- Malicious pull requests from external contributors
- Workflow tampering
- Exposure of repository secrets
- Artifact manipulation

#### STRIDE Mapping
- Spoofing
- Tampering
- Information Disclosure
- Elevation of Privilege

#### Mitigations
- Require pull request reviews
- Use branch protection rules
- Restrict workflow permissions
- Verify generated SBOMs and build artifacts
- Use signed commits and attestations where appropriate


---

## Risk Summary

| Risk Area | Severity | Rationale |
|------------|----------|------------|
| Environment Variable Leakage | High | Exposure of credentials can lead to unauthorized access and full system compromise. |
| Unpinned Dependencies | High | Supply-chain attacks can introduce vulnerable or malicious code into builds. |
| Insecure Ingress Endpoints | High | Public-facing services are the most accessible attack vector for adversaries. |
| Weak Container Isolation | Medium-High | Misconfigurations may allow privilege escalation or host-level compromise. |
| Insufficient Logging | Medium | Reduces the ability to detect, investigate, and remediate security incidents. |

---

## Conclusion

The most significant risks for containerized student web applications are **information disclosure through exposed environment variables**, **supply-chain vulnerabilities from unpinned dependencies**, and **attacks against public ingress endpoints**. Applying secure configuration practices, dependency management, least-privilege container execution, vulnerability scanning, and comprehensive logging can significantly reduce risk while maintaining a lightweight deployment architecture suitable for educational web projects.

### Recommendations

1. Run containers as non-root users.
2. Store secrets using secure secret management practices.
3. Pin and regularly scan third-party dependencies.
4. Implement input validation and secure authentication mechanisms.
5. Enable audit logging and centralized monitoring.
6. Regularly update container images and runtime environments.
7. Create and maintain an SBOM to support software supply-chain security efforts.