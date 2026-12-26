---
title: "Secure Vault: Password Management and Phishing Screening"
summary: "A concise overview of my final-year password manager project, its security boundary, and how the implementation has evolved."
date: "2026-12-25"
tags: ["Application security", "Password management"]
draft: false
---

## Project context

Secure Vault began as my BSc CSIT final-year project: a password manager intended
to help users store account credentials and identify suspicious URLs. The report
describes an earlier Flask and React implementation with a phishing classifier.

The repository has since evolved. This writeup follows the current source rather
than treating the older report as a description of the current implementation.

## Current architecture

The current repository uses a Next.js 15 frontend and Flask 3.1 API, with
PostgreSQL for persistence. On login, the API derives a key-encryption key from
the master password with Scrypt and uses it to unwrap a per-user data key. The
key is held in a process-local cache associated with the JWT session; access
tokens and cached keys have a 15-minute lifetime.

When a user saves a vault entry, the browser sends the password to the API as
part of a JSON request. The API receives that password in plaintext and then
encrypts it with AES-GCM before storing it. When the user explicitly reveals an
entry, the API decrypts the value and returns the plaintext to the browser.

This means Secure Vault provides server-side encryption at rest; it is not
client-side or zero-knowledge encryption. The server is inside the trust
boundary.

## Phishing screening

The API screens submitted URLs before saving entries. The current README
describes a stacked model: logistic regression scores URL character n-grams,
then a random forest combines that score with extracted URL features. A trusted
domain allowlist is also checked. Results can allow, warn, or block; suspicious
URLs can require user confirmation, while a high-confidence block cannot be
overridden.

These results are a signal, not a guarantee that a URL is safe. The project
README reports model evaluations for different model versions and test sets, so
the results below keep those evaluations separate.

For deployment purposes, the current default is a 16-tree random forest. If
needed, the original 200-tree model can be selected by setting
`PHISHING_MODEL_PATH=ml/model.joblib` on the backend.

The README reports a 0.685 decision threshold and a 6.1% false-positive rate
for the 16-tree model on its held-out evaluation; the target was 2%.

The original 200-tree model uses a 0.678 threshold. On separate evaluation
sets, it caught 88.3% of 300 Fresh OpenPhish URLs and correctly allowed 86.8%
of 46,949 unseen Tranco domains, a 13.2% false-positive rate. These figures
are not a direct 16-versus-200 comparison because they use different datasets.

Repository history describes reducing the default forest from 200 trees to 16
as a deployment optimization. Fewer trees reduce the model and compute
footprint. The repository does not publish an apples-to-apples size or latency
benchmark, so no measured savings are claimed here.

## Other implemented features

The API includes password recovery with a recovery-key-wrapped data key,
password changes, user-scoped vault operations, audit and phishing logs, and
role-protected admin endpoints. The repository README describes pytest
coverage for cryptography, phishing behavior, authentication and recovery,
and admin-route access.

## Security considerations

The project made me consider more than the encryption algorithm: account
recovery, authentication, session lifetime, browser token storage, API behavior,
and phishing false positives all affect the security of a password manager.

The [Secure Vault case study](/projects/secure-vault) lists limitations
verified by reviewing the current authentication and session-management source.
This is a code-level review, not a runtime assessment of the deployed service.
The case study separates current controls from fixes because the repository
does not establish a remediation history for each issue.

## Evaluation

I tested core flows including registration, login, password management, and URL
screening. The phishing model has since changed, so the results above are tied
to their specific model versions and test sets rather than presented as a
direct comparison.

## Further reading

- [Secure Vault source code](https://github.com/limbuamardeep/secure-vault)
- [Secure Vault case study](/projects/secure-vault)
- [Model training and evaluation](https://github.com/limbuamardeep/secure-vault/tree/main/backend/ml)
- [Deployment optimization change](https://github.com/limbuamardeep/secure-vault/commit/fef16aa8ab87b02c074027472899dd76b3b3a548)
