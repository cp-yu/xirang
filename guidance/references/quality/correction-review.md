---
{}
---
# Correction Review After a Failed Full-change Review

Use this after a full-change Review fails, once the corrections are committed and the required tests have run.

1. Resume the Reviewer that returned the failed opinion, one per failed dimension, for an incremental Review instead of starting a new one. In the resume message, give reviewKind `incremental`, the findings being addressed and the commit that Review inspected. Tell the Reviewer to re-read the diff from that commit to HEAD and judge the committed HEAD rather than its memory of the earlier code. It confirms that each finding is resolved, that the corrected code and other code reached by the same mechanism have no similar problem, and that the corrections did not break affected behavior.
2. Record the consolidated opinion as `incremental` against the commit actually reviewed. On FAIL, apply the convergence check before correcting, then correct and resume the same Reviewer again.
3. After the incremental Review passes, obtain a full-change Review from a new Reviewer; never resume a previous Reviewer for it. Seal still requires the latest full-change Review to pass.
4. If that full-change Review fails, repeat from step 1. Before correcting, apply the convergence check in `.xirang/references/quality/review-findings.md`.
