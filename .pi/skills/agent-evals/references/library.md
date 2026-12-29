# Using an evaluation library

Use the library the user selected. Otherwise check the current project, then the sibling named `agent-evals` beside the original project root (not a temporary worktree). Verify the library README and case index before writing. The skill directory may be a symlink and is not the library root. If no library is available, work within the authorized project or experiment area. Do not create a library, install skills or modify unrelated projects just to run an evaluation.

## Find and replay

1. Read the library README and `cases/README.md`. Look for the decision, capability and failure mode, not just a project or model name. Check `experiments/README.md` for related results and exploratory cases.
2. Read the selected case's inputs, preparation, rubric and limitations. Check the baseline and a discriminating counterexample against the intended versions. Preserve the relevant starting state, including any work in progress. Record any adaptation; a changed task or starting state is not a repeat of the old condition.
3. Use a fresh, neutral workspace per independent trial. Give the subject only the task and its permitted resources. Keep the rubric, library, other trials, prior answers and future fixes outside the subject's view. Check what the subject actually receives. A working directory alone does not provide isolation.
4. Distinguish restoring the inputs, rescoring a saved output and running an agent. Only the last produces a new behavioral observation. Do not execute historical scripts blindly or spend model budget without authorization.

## Retain and report

- Keep one study under `experiments/` with identifiable rounds and trials. Link each trial to the case and rubric versions, actual conditions, decision point, evidence, result and relevant measurements. Keep original judgments when rescoring. Use the original trial ID when several reports reuse a run.
- Follow the library's retention rules. Save only permitted evidence. Keep credentials and private reasoning out of the library. Review inputs, logs, artifacts and paths before sharing or tracking them. Keep raw local data separate from versioned summaries. Respect the source project's storage rules; link to restricted evidence rather than moving it.
- Keep exploratory tasks with the study. For a reusable case in `cases/`, provide a neutral task, reproducible inputs, expected judgments, replay steps, provenance and scope. Verify restoration in a fresh directory. Link related variants instead of duplicating fixtures.
- Update the study index. For `leaderboard/`, separate matched model comparisons from fixed-model harness comparisons. Label historical observations, asymmetric sampling and missing data. Give workload-specific recommendations only when evidence supports them; no aggregate ranking across unrelated tasks.
