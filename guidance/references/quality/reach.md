---
{}
---
# Reach

Cover what the project's users and supported environments can realistically produce, in proportion to the consequence of failure. A case is realistic when a user or a supported environment can be expected to produce it without intending to break the program. Consider each supported entry point, input source and environment the guarantee relies on.

1. **Main use**: each way the guarantee is meant to be used, with representative valid input.
2. **Ordinary variation**: empty, boundary and invalid input that users or input sources can be expected to produce, and repeated or reordered operations users can be expected to perform. Each gives a correct result or a clear error.
3. **Ordinary failure**: failures the supported environment commonly produces, such as a missing or unreadable file, a failed write, a network error or an interrupted or partially completed run. Each leaves a correct or recoverable state and a clear error.
4. **Higher consequence**: where a failure would lose or corrupt user data, expose secrets or break unrelated work, also cover less common but still realistic variations of the cases above.
