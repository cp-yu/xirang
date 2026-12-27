---
{}
---
# Reading the Expected Semantic Model

Start with the default outline (`xirang arch outline --change <name>`). Choose the narrowest read that answers the current question:

- `xirang expected <change>` lists the changed objects with their changed fields, Sections and parents. `parentChanges` is 0 when the hierarchy is unchanged.
- `xirang expected <change> <identity...>` returns the complete target content of the selected objects, whether or not the Change modifies them.
- `xirang expected <change> --all` returns every changed object. It lists unchanged Sections by title only; read their Element by identity when you need their text.
- `xirang expected <change> --export <directory>` writes a snapshot of the complete Expected Semantic Model, including content the Change does not modify, to a new directory outside the project.

In each object, `target` is the expected content, `change` lists only what this Change modifies, and `hierarchy` shows the expected parent and children with their membership changes; `hierarchy` does not mean those children changed.
