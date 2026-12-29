# Measuring agent performance

Choose only measures that could change the decision. Define their units, scope and cutoff before collecting results. Keep per-trial values, including failures and recoveries. Distinguish zero, unknown and not applicable.

## Reliability

- Compare the artifact or action with an independent expectation. Check the starting state too: work already present, including uncommitted changes, can be lost without appearing in a diff against HEAD.
- Match distinct findings by the relevant identity and direction, not just counts or wording. Count confirmed misses and false reports separately. An incomplete historical fix list does not make every extra finding false. Keep disputed and unverifiable findings visible.
- For detection, report hits / known positives. With no positives, report false reports and correct restraint, not 100% detection. Give a false-positive rate only with a defined negative population.
- Record first delivery before feedback as well as final quality, recoveries and regressions. For process requirements, locate the first observable decision or action and what evidence was available by then. A command, a tool result visible to the agent and correct use of that result are different observations.

## Efficiency

Use the same task boundary in each condition. Include setup guidance seen by the agent, retries, follow-ups, delegated work and corrections. Separate evaluation overhead from the work being evaluated.

- Preserve provider, model/version and raw usage counters. Sum input, output, cache reads and writes over requests only after checking which counters overlap. Do not add the initial prompt or tool text again. Mark estimates and their pricing basis. Do not infer tokens from bytes or compare unlike provider accounting as if identical.
- Separate elapsed time from waiting when observable. Keep model requests, tool calls and underlying CLI invocations separate; a single shell call can include several commands. Do not double-count nested calls or sum overlapping durations as wall time.
- Measure stdout, stderr, file reads and actual returned text in UTF-8 bytes where available. Separate raw output from the portion visible after filtering or truncation. Moving content from a command into a file is not a saving.
- Count redundant retrieval of already available, current information separately from new detail, changed state and recovery after truncation. A repeated command is a lead, not proof. If the previous result is unavailable, mark the classification uncertain.
- Classify scripts by purpose. Selecting or formatting existing fields is projection. Reconstructing expected changes, comparing sets, deriving hierarchy changes or asserting correctness is custom verification. Record both when mixed; neither alone determines task success.

## User effort

Separate decisions and approvals that require user authority from unnecessary questions, repeated explanations and corrections. Count interventions, not just messages. Record active time only when measured. A scripted reply is not a measurement of human effort. Skipping a required confirmation is a reliability failure.

## Interpretation

Report matched tasks, sample sizes, per-trial variation and direction of differences. Include incomplete trials and explain exclusions. If the rubric changes, retain original scores, revised scores and reasons on the same trial IDs. For comparable quality, prefer lower overall burden. When quality improves at a cost, state the tradeoff rather than folding the dimensions into a single score.
