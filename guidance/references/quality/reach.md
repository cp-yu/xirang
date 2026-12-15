---
{}
---
# Reach

A case is within reach when the project's users or supported environments can realistically produce it without intending to break the program. The more serious the consequence of failure, the less common a realistic case can be and still deserve attention.

- Empty, boundary and invalid input, and repeated or reordered operations, give a correct result or a clear error.
- Common environment failures, such as a missing or unreadable file, a failed write, a network error or an interrupted run, leave a correct or recoverable state and a clear error.
- Where a failure would lose or corrupt user data, expose secrets or break unrelated work, less common but realistic variations are handled as well.
