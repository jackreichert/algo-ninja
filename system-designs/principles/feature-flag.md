# Feature flag

[All principles](../principles.md)

A canary moves a binary onto a slice of machines. A **flag** turns a behavior on for a slice of traffic inside a binary that is already running. When a schema has moved and the old binary cannot read the new rows, pointing the slice back at the old artifact does not undo the data. The flag stops the new behavior. Repair goes forward.

A caption stored in a new shape is the case. The flag keeps the new writer off until the binary that is already running can read that shape.

## Using a feature flag

You can stop a behavior without a deploy, and the new code can sit dark until the data is ready. You pay for two behaviors in one binary and for a flag you must delete. A flag that nobody removes becomes a permanent branch. A flag that wraps only the UI, while a migration already rewrote the rows, does not restore the old read path. Write the reader so both shapes are legal, then flip the writer, then backfill, then remove the flag.

## Tools

### Amazon AppConfig

AppConfig serves a flag or a free-form document the process polls, with a deployment of the configuration itself so a bad flag value can stop rolling out.

A hosted flag helps when you want the flip without a fleet deploy. It costs you a cache: a process that reads the flag on every request and cannot tolerate AppConfig being slow needs a local copy and a known stale age.

For example, a new writer for a schema the old binary cannot read stays off until the data is ready. AppConfig can stop a bad flag value from rolling out. The flag does not change which binary is running.

### Google Cloud App Lifecycle Manager feature flags

App Lifecycle Manager feature flags evaluate a flag in the process through OpenFeature, and can ramp a percent of traffic.

A percent ramp helps the slice be traffic, not machines. It costs you a second system of record if half the fleet still reads a local config file. One source.

For example, the flag ramps a percent of traffic inside the binary that is already running. One source serves that flag. Half the fleet still reading a local file is a second source.

### Azure App Configuration

App Configuration stores feature flags and can refresh them in the client SDK. Targeting filters a user or a percent.

A filter helps a single tenant try the path. It costs you a default that fails closed or fails open when App Configuration is unreachable. Choose it. A payments writer should keep the last known safe value, not flip on because the config call failed.

For example, one tenant tries the path through a targeting filter. If App Configuration is unreachable, a payments writer keeps the last known safe value. A failed config call does not turn the writer on.

### A flag service you run

LaunchDarkly, Unleash, and a row in your own database are the same mechanism when the cloud product is more than you need.

A database row helps a small course project and a single binary. It costs you the gradual config rollout and the audit the managed services already keep. Either way, delete the flag.

For example, LaunchDarkly, Unleash, or a row in your database is enough for one binary. Delete the flag when the rollout is done. A flag that wraps only the screen, after the migration rewrote the rows, does not restore the old read.

### Why the flag and the deploy keep getting swapped

AppConfig, App Lifecycle Manager feature flags, and Azure App Configuration flip a behavior inside a binary that is already running. A canary flips which binary runs. You leave the canary for the flag when a rollback would need the old code to understand new rows. The flag stops the writer. Repair goes forward. You leave a flag for a canary when the change is a binary bug, a dependency, or a performance path the old process does not contain. A flag cannot unship a leaked connection pool.

Each product polls or streams a document into the process. A call to the config service on every request couples you to it. Cache a known value and decide what a failed read means. Payments should keep the last safe value. A dark feature can default off. LaunchDarkly, Unleash, or a row in your database are the same mechanism when the managed service is more than you need, and they are worse when you then have two sources. One source. Delete the flag, or it becomes a permanent branch the next reader has to simulate in their head.

Next: [Control plane](control-plane.md)
