# Contributing to Open Source Games

Thank you for your interest in contributing! This project aims to make open-source games easier to discover, regardless of genre, platform, programming language, or game engine.

Everyone is welcome to contribute, including game developers who want to submit their own games.

## What can I contribute?

- Add an open-source game to the list.
- Fix broken or outdated links.
- Improve game descriptions, categorization, or formatting.
- Report errors, duplicate entries, or other issues.
- Suggest improvements to the project.

## Game requirements

- The game's source code must be publicly accessible and available under an open-source license.
- Any source code hosting platform is accepted, including GitHub, GitLab, and CodePen.
- Free-to-play games without open-source code are not eligible. Publicly visible code alone does not establish an open-source license.
- Games with open-source code and separately licensed assets are accepted. Any relevant asset restrictions should be disclosed in the pull request.
- An online playable version is welcome but not required.
- Games of any size, age, or development status are welcome, including indie games, prototypes, and game jam projects.

## Adding a game

1. Search the [README](README.md) to make sure the game is not already listed.
2. Fork this repository and create a branch from `master`.
3. Edit `README.md` and choose the most appropriate platform and genre.
4. Insert the game in alphabetical order by name, ignoring capitalization, within its category.
5. Follow the existing Markdown table format and check your links.
6. Commit your changes and open a pull request against `master`.

### Entry format

Follow the existing table structure in the relevant section:

```markdown
| Example Game | A short description of the game. | [GitHub](https://github.com/example/game) | [Play](https://example.com/game) |
```

- **Name:** Use the official game name.
- **Description:** Write a short, factual description in English. Mention the genre, gameplay, or relevant technologies where useful. Avoid promotional language.
- **Source:** Link directly to the public source code and use the hosting platform's name as the link label.
- **Play:** Link directly to the playable version, using `Play` as the label where applicable. Use `-` if no suitable link is available. Follow the existing column conventions for each platform.

Use direct URLs without unnecessary tracking, referral, or affiliate parameters. Do not add a new category unless there is a good reason; discuss substantial structural changes in an issue first.

## Reporting broken links

If a link is broken, look for a valid replacement before removing it. If no replacement is available, follow the [README legend](README.md#legend):

- `!` indicates a broken link or game (for example, `[!Play](https://example.com/game)`).
- `-` indicates that no link is available.

If a source repository is no longer public, report it or explain the situation in your pull request rather than assuming that the game is no longer open source.

## Pull request guidelines

- Keep changes focused and avoid unrelated formatting changes.
- Use a clear, descriptive title, such as `Add Example Game to Browser-Based Arcade`.
- Explain what you changed and why, and identify the game's license when adding a game.
- Link any relevant issue, if applicable.
- Respond to review feedback and update the pull request when changes are requested.

### Checklist

Before submitting a pull request that adds a game, check that:

- [ ] The game is not already listed.
- [ ] Its source code is publicly accessible and open source.
- [ ] The platform and genre are appropriate.
- [ ] The entry is in alphabetical order.
- [ ] The description is concise and written in English.
- [ ] The entry follows the existing Markdown table format.
- [ ] The links have been checked and contain no unnecessary tracking parameters.
- [ ] No unrelated changes have been included.

## Review process

Maintainers review contributions for eligibility, accuracy, consistency, and formatting. Changes may be requested before a pull request is merged. Optional suggestions are not necessarily blockers.

If you disagree with a review or need help addressing feedback, feel free to discuss it in the pull request.

## Inactive pull requests

To keep the project organized and maintainable:

- If requested changes remain unaddressed for 14 days, a reminder may be posted.
- If there is no response or meaningful progress within the following 7 days, the pull request may be closed due to inactivity.
- If you need more time, let us know in the pull request. Maintainers may extend the deadline when appropriate.
- Contributors are welcome to request that a closed pull request be reopened or submit a new one once the requested changes have been addressed.

Closing a pull request due to inactivity does not mean that the contribution has been permanently rejected.

## Community and licensing

Be respectful and constructive when interacting with other contributors and maintainers.

By contributing to this list, you agree that your contributions to the repository are distributed under its [existing license](LICENSE). Listed games and their assets remain subject to their own respective licenses.

Thank you for helping improve Open Source Games!
