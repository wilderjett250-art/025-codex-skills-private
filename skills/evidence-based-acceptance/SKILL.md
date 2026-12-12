---
name: evidence-based-acceptance
description: "以实际操作和结果核对修复、部署、上传或交付状态，如实标明尚未验证的环节。"
---

# Evidence-Based Acceptance

Treat implementation, static checks, build, runtime behavior, upload, deployment, and device acceptance as separate facts.

Whole-product testing and release acceptance use the shared [testing workflow](../../skill-library/leaves/software-development-workflow/stages/testing/WORKFLOW.md). For a release verdict, go directly to [product release acceptance](../../skill-library/leaves/software-development-workflow/stages/testing/release-acceptance.md), then read the evidence branches that match the target. A focused fix or delivery check can use the short procedure below.

1. Record the user's original action, expected observation, and the shortest execution chain between them before changing code.
2. Choose the minimum direct check that exercises that same chain. Code inspection, tests, build, upload, and deployment are useful evidence, but none substitutes for a successful original action.
3. Report simple verified outcomes directly. Use [claim-gate.md](references/claim-gate.md) when verified and unverified stages need to be tracked separately.
4. If a direct runtime check is unavailable, deliver the implemented scope honestly and state the exact unverified action, environment, and next safe acceptance step.
5. If the user reports the same problem after a previous closure, withdraw the claims contradicted by the new evidence. Reproduce or trace the original action end to end before applying another patch.

Read only the branch that matches the work:

- [wechat-miniprogram.md](references/wechat-miniprogram.md) for Mini Program routes, versions, or device acceptance;
- [web-ui.md](references/web-ui.md) for browser UI behavior;
- [api-service.md](references/api-service.md) for API/state/side-effect behavior;
- [deployment.md](references/deployment.md) for upload, release, deployment, or rollback claims.

- [file-transfer.md](references/file-transfer.md) for validating uploaded originals, archives, or other real deliveries.
