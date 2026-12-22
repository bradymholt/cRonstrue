The [.github/workflows/publish.yml](https://github.com/bradymholt/cRonstrue/actions?query=workflow%3APublish) GitHub Actions Workflow publishes new versions of cRonstrue.

It runs automatically after the Build workflow succeeds on `main` (i.e. after a pull request is merged) and bumps the minor version. A release is skipped if nothing other than docs, tests, or CI/editor config has changed since the last release tag.

Automatic releases are at least 48 hours apart. Changes merged during that cooldown are picked up by a daily scheduled run, which only releases if the Build workflow passed for the latest commit on `main`.

It can also be run manually at any time with a chosen version type (major, minor, or patch). Manual runs skip the change, cooldown, and build checks.

## If a publish fails

The version commit and tag are pushed to `main` before `npm publish` runs. If publishing to npm fails, the next automatic run finds that the latest tag is missing from npm and publishes that same version. If there are new releasable changes by then, it releases them as a new version instead, without waiting for the cooldown.

A manual run always creates a new version, so don't use one to retry a failed publish.
