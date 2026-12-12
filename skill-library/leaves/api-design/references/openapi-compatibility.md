# OpenAPI compatibility checks

Use for a changed OpenAPI contract consumed by an existing frontend or another integration.

- Identify the actual contract source, including code generation when present. Capture the baseline and candidate from the same source, then identify the real consumer and its promised behavior.
- If the project has oasdiff, compare the two specifications with oasdiff breaking baseline.openapi.yaml candidate.openapi.yaml. Use the actual paths. Review changed fields, types, required inputs, status codes and enum values against the consumer's expectations.
- Record the rollout or versioning choice for intentional incompatibilities. Check runtime behavior at the normal API entry point. For transaction-dependent behavior in Spring Boot, consult its [existing integration guidance](../../springboot-engineering/references/testing.md) and the project's own database fixtures.
- Introduce a CI gate when it fits the project's established delivery process. See the [oasdiff breaking-change guide](https://github.com/oasdiff/oasdiff/blob/main/docs/BREAKING-CHANGES.md).
