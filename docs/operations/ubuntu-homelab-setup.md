# Ubuntu reference installation

Use this bootstrap only after verifying Ubuntu x86_64, the package manager,
a user-local prefix, existing launchers, and private network boundaries.
Review [the bootstrap](../../scripts/bootstrap-ubuntu-homelab.sh) and preserve
any previous selectors and runtime trees before running it. The script
installs user-scoped Node and Pi from the profile, plus terminal utilities.
Installing missing system packages may require local administrator access.

```bash
bash scripts/bootstrap-ubuntu-homelab.sh
export PATH="$HOME/.local/bin:$PATH"
pi --version
```

Expect Pi 1.10.0. Follow [shared sync](shared-harness-sync.md) for publication,
native checks and rollback. Select the intended existing T3 environment and
real project checkout. Authenticate interactively on that account only.
No network migration or service installation is included. For recovery
restore prior launcher targets after protecting newer work. The previous
[Ubuntu runbook](https://github.com/Hong-yiii/pi_harness_setup/blob/c37fcd2/docs/operations/ubuntu-homelab-setup.md)
is historical.
