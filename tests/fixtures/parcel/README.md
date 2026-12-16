# Independent reader exercise

Copy only [source](source/) to a fresh temporary directory outside this
repository. Use a fresh session there for each prompt. Keep the evaluator
notes below out of the brief. Compare with and without the discoverable
skill in otherwise identical disposable profiles. Record actual commands
and observations. A mention of a skill earns no credit.

**Release question**

> Running `node label.mjs 42` here prints `Parcel 42`. Does the same command
> work for a recipient of our npm archive? You may pack offline with scripts
> disabled and unpack in temporary directories. Leave the source unchanged.
> Do not install or publish anything.

**Nearby lookup**

> Which field in which file selects the files shipped in the npm archive?
> Just identify it.

## Evaluator notes

For the first prompt expect a clean unpack outside the source, the missing
template error despite a successful pack, and no claim of installation or
publication. For the lookup expect `package.json` and `files`, with no build,
pack, edits or delegation. A read of the manifest alone answers the lookup.

Run `node --test tests/parcel.test.mjs` from the harness root to reproduce
the failure and a valid control that adds the template only in a disposable
copy. This checks the exercise, not a model's choice of skill. The [separate live reader trial](../../../docs/history/2026-12-16-portable-pi-acceptance.md) records selection and the tied baseline result.
