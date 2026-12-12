# Engineering basis and adaptations

Checked 2026-11-02. These are first-party public sources, not an industry certification or a claim that this local skill reproduces a company's entire internal process. Repository popularity was not the selection criterion. The local rules are adaptations for an existing mixed client/server project, including its authorized writer and device boundaries.

## Primary approach: DORA flow and small batches

Repository: [dora-team/dora.dev](https://github.com/dora-team/dora.dev), public source for dora.dev, not archived at this check. Pinned revision `b14ae080c350ca7ff449889621a970e959203bd5`.

- [Work in process limits](https://github.com/dora-team/dora.dev/blob/b14ae080c350ca7ff449889621a970e959203bd5/hugo/content/capabilities/wip-limits/index.md): make queues visible, limit active work to real capacity, and address the constraint. Adaptation: size agent work to integration/device throughput rather than opening more tasks when the queue is blocked.
- [Working in small batches](https://github.com/dora-team/dora.dev/blob/b14ae080c350ca7ff449889621a970e959203bd5/hugo/content/capabilities/working-in-small-batches/index.md): deliver small, useful, testable changes with rapid feedback. Adaptation: one concrete original-action outcome; avoid regrouping unrelated completed fixes into a large validation batch when release boundaries permit independent delivery.
- [Delivery metrics](https://github.com/dora-team/dora.dev/blob/b14ae080c350ca7ff449889621a970e959203bd5/hugo/content/guides/dora-metrics/_index.md): use delivery speed and instability measures together. Adaptation: preserve transition times, waits and rework; distinguish DORA commit-to-production lead time from local bug-to-acceptance time. Do not optimize deployment counts alone.

## One work item, multiple synchronized views

Repository: [github/docs](https://github.com/github/docs), GitHub's official documentation source, not archived at this check. Pinned revision `33b1f4a6fec2d9b6fd3d374afa56bcd9f0875b57`.

- [About Projects](https://github.com/github/docs/blob/33b1f4a6fec2d9b6fd3d374afa56bcd9f0875b57/content/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects.md): issue/PR information is shared with table, board and roadmap views rather than copied into separate task identities. Local adaptation: reuse the project's existing tracker and generate its CSV/HTML/diagram views. This does not require uploading private game code, enabling GitHub Projects or creating a new external service.

## Small changes and durable descriptions

Repository: [google/eng-practices](https://github.com/google/eng-practices), Google-owned public engineering practices. **Archived/read-only** at this check; use as a historical published practice, not proof of current internal Google policy. Pinned revision `3bb3ec25b3b0199f4940b1aa75f0ac5c5753301c`.

- [Small CLs](https://github.com/google/eng-practices/blob/3bb3ec25b3b0199f4940b1aa75f0ac5c5753301c/review/developer/small-cls.md): understandable changes improve review and reduce wasted rework. Adaptation: keep a coherent end-to-end fix reviewable; do not enforce an arbitrary line count or omit necessary integration to make it appear small.
- [Change descriptions](https://github.com/google/eng-practices/blob/3bb3ec25b3b0199f4940b1aa75f0ac5c5753301c/review/developer/cl-descriptions.md): retain what and why so future maintainers can locate and understand a change. Adaptation: one concise result linked to the original task, change and verification; not parallel diaries containing the same logs.

## Limits

These practices do not authorize production mutations, remove recovery requirements, prescribe a particular stack or guarantee a six-hour completion time. Changing this skill does not itself migrate an existing project's trackers or prove faster delivery. Measure subsequent flow before claiming an efficiency improvement.
