# Multiple Repositories

One Semantic Model can cover a product whose code lives in several independent Git repositories. Keep `.xirang` in one repository, called the project repository here (the *superproject* in Git terms), and add the others as Git submodules:

```text
product/            # Project repository
├── .xirang/        # The only Xirang workspace
├── service/        # Submodule, pinned to a commit
└── web/            # Submodule, pinned to a commit
```

Each commit of the project repository records which submodule commits belong to that version of the product. The submodules need no Xirang files.

If the code does not need separate repositories, keep it in subdirectories of one repository instead. That needs none of the setup below.

This is an optional way of working. Xirang does not manage submodules: your Agent runs the Git steps by following the [Agent guide](multi-repository-agent.md).

## Set Up

1. Create the project repository and add the existing repositories. `-b` records the branch that Changes are merged into:

   ```bash
   git init product && cd product
   git submodule add -b main <service-url> service
   git submodule add -b main <web-url> web
   xirang setup
   ```

   In the Semantic Model, describe each repository as an Element under the Project Root, or in whatever hierarchy suits the product.

2. Copy the [Agent guide](multi-repository-agent.md) into the project repository, for example as `docs/multi-repository-agent.md`.

3. Merge these Hooks into `.xirang/config.yaml` so that your Agent and its Subagents read the guide when they need it. If `hooks` already exists, add the entries under the existing key:

   ```yaml
   hooks:
     apply.before:
       - When the Change edits a submodule, or its checkout needs submodule contents, read `docs/multi-repository-agent.md` and follow its Start section before recording the baseline.
     reviewer.before:
       - A changed submodule is listed as a single path. Run `git diff --submodule=diff <baseCommit> HEAD` to see the changes inside it.
     optimizer.before:
       - A changed submodule is listed as a single path. Run `git diff --submodule=diff <baseCommit>` to see the changes inside it.
     archive.after:
       - If the Change edited a submodule, follow the Land section of `docs/multi-repository-agent.md` before merging the project branch, even without an isolation record.
   ```

4. Check the result, then commit:

   ```bash
   xirang config check
   xirang hooks --read apply.before
   ```

Anyone else working on the product clones it with its submodules:

```bash
git clone --recurse-submodules <product-url>
```

In every clone, let Git refuse to push a project commit whose submodule commits have not been pushed:

```bash
git config push.recurseSubmodules check
```

Leave `submodule.recurse` off. With it on, switching branches discards uncommitted edits in submodules without warning.

## What To Expect

- **Several Changes at once**: use worktree isolation, so that each Change has its own checkout of every repository. Branch isolation and working on the current branch also work, one Change at a time.
- **Starting from an earlier version**: check out that version of the project repository. The Semantic Model and the recorded submodule commits go back together.
- **Submodules land first**: Git cannot commit to several repositories at once. The submodules are merged and pushed before the project repository, so people who use a submodule on its own see its changes first. The product moves to the new version only when the project repository is merged.
- **Pushing**: your Agent asks before it pushes a submodule.

## What Is Not Covered

Xirang tracks a Change through the commits of the project repository. Code that those commits do not record is outside the baseline, the changed-file list, Review and delivery, and **Xirang does not warn you about it**. This includes sibling repositories, nested repositories listed in `.gitignore` and directories reached through symbolic links. You can still describe such code in the Semantic Model, but you are responsible for its versions, Review and merging.
