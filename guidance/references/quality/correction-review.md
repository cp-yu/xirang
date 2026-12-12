---
{}
---
# Correction Review After a Failed Full-change Review

1. Resume the Reviewer that returned the failed opinion, one per failed dimension, for an incremental Review instead of starting a new one, with the fields its description lists. Identify the correction subject by the failed findings and the commit they were reported on.
2. On FAIL, correct and resume the same Reviewer again.
3. After the incremental Review passes, obtain a full-change Review from a new Reviewer; never resume a previous Reviewer for it.
4. If that full-change Review fails, repeat from step 1.
