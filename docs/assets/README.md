# Visual Assets

## README illustrations

- [Night shift](night-shift.png) is an original pixel-art cover, not a product screenshot.
- [Two kinds of subagents](two-kinds-of-subagents.svg) contrasts a bounded Pi role with a full T3 child thread. It describes allowed routes, not a live nested run.
- [Parallel workers](parallel-workers.svg) shows two alternatives for `lane.txt` in the [scripted Pi test](https://github.com/Hong-yiii/pi_harness_setup/blob/2b333ca/scripts/check-pi-children.mjs#L147-L180). Neither patch is automatically merged.
- [Three-host rollout](three-host-rollout.svg) separates direct link checks from actual task launches. See the [dated observations](../history/2026-12-17-t3-rollout.md), including the temporary cloud host.
- [Parcel lesson](parcel-lesson.svg) illustrates the [offline exercise](../../tests/fixtures/parcel/README.md). Run `node --test tests/parcel.test.mjs` to verify the checkout, broken archive and corrected archive. The diagram is not a capture of a model response.

## Current T3 Code diagrams

- [Architecture](pi-harness-architecture.svg) shows client selection, Pi and
  Kimi on an example pair of hosts, and separate directional links. See the
  [workflow manual](../guides/pi-harness-workflow-manual.md#delegation-between-machines).
- [Phone routes](t3-access.svg) distinguishes interactive access from push.
  See [mobile access](../guides/mobile-access.md) for upstream references and
  the separate acceptance checks.

Both are repository-authored diagrams of the intended setup, not proof of a
live connection. Keep hostnames, pairing details and account data out of them.

## Next captures for the README

Use a disposable project and a real run. Wait for the corresponding workflow to settle before capturing it. Prioritize these shots:

1. **Workspace:** a Pi thread in T3 with the actual inline parcel lesson open. Crop to the prompt and explanation so the text survives GitHub's column width.
2. **Delegation:** pair a Kimi scout's file references with a Codex specialist's result for the same UI label. Show the named tab and build ID; capture desktop control separately only if verified.
3. **Machines:** for a live nested run, show the Mac parent, Linux Pi child, both Kimi results and the resumed parent. Show the revision and integrated result, not just a launch receipt.
4. **Phone:** show the same disposable thread on the phone. Only caption a route or push as verified when that specific behavior was observed.

Publish only cropped, flattened, sanitized copies with useful alt text. Check at phone width. Omit account names, hostnames, private URLs, home paths, unrelated projects, browser history, tokens, QR codes and pairing material. Keep originals out of Git.

## `pi-harness-workspace.png` · deprecated cmux workflow

Privacy-safe edit of a real local cmux workspace capture supplied by the
repository owner. The original image is intentionally not retained in the
repository because it exposed a workstation identity, absolute home path, and
unrelated project names. The published image neutralizes only that identifying
context and keeps the Pi startup and rendered documentation as the subject.
It is an illustrative privacy-safe derivative, not validation evidence;
operational claims link to text logs and decision records instead.
