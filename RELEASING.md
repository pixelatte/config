# Releasing

Releases are automated with [Changesets](https://changesets.dev). Each package is versioned and released on its own.

## Adding a changeset

A pull request that changes a published package includes a changeset:

```bash
npx changeset
```

It asks which packages changed, the bump for each, and a summary. The bump comes from the versioning table in the package's README. The summary becomes the changelog entry, so it is written for someone upgrading. Changes that release nothing, such as tests or CI, need no changeset.

Dependabot does not add changesets. A pull request that changes a package's `package.json` needs one added to its branch before merging: a patch when it raises a minimum version, and the bump from the versioning table when it moves to a new major version. One that only changes the lockfile needs none.

## Releasing

When a pull request with a changeset is merged, the release workflow opens a "_chore(release): version packages_" pull request, or updates the open one. It bumps the versions, writes the changelog entries, and removes the changesets. Merging it starts the publish job, which waits for approval in the `npm` environment. Once approved, it publishes the new versions to npm, pushes a tag for each (`@pxlatte/eslint-config@1.1.0`), and creates a GitHub release.

The version pull request is opened by the `pixelatte-bot` GitHub App, so CI runs on it like any other pull request.

## Publishing

The workflow publishes with npm trusted publishing, so no npm token is stored.
