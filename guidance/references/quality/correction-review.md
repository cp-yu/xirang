---
{}
---
# Correction Review After a Failed Full-change Review

1. Resume the Reviewer that returned the failed opinion, one per failed dimension, for an incremental Review instead of starting a new one, with the fields its description lists.
2. Record the consolidated opinion as `incremental` against the commit actually reviewed. On FAIL, correct and resume the same Reviewer again.
3. After the incremental Review passes, obtain a full-change Review from a new Reviewer; never resume a previous Reviewer for it. Seal still requires the latest full-change Review to pass.
4. If that full-change Review fails, repeat from step 1.
