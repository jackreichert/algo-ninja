# Handshaking

[All principles](../principles.md)

A machine says it is **ready**, and the rollout waits on that, instead of assuming a restart worked. **Handshaking** is a protocol-level health check.

The upload API's check opens the database pool. A check that always succeeds moves the next slice onto a machine that cannot save a photo.

## Using a handshake

The next slice does not move until this slice can serve, and a process that is up but not ready stays out of rotation. You pay for a check that can lie. A ready check that always returns success moves the canary onto a build that cannot reach the database. A ready check that calls a downstream you do not own will block the rollout on their outage. Ready means "this process can serve the traffic you are about to send." **Liveness** means "restart this process." They are different checks.

## Tools

### Amazon

ECS and EKS readiness gates, ALB target health checks, and Lambda provisioned concurrency's initialization all wait before sending the full traffic. CodeDeploy can wait on a hook you wrote.

A target health check helps because the load balancer performs the handshake. It costs you a check on `/` that returns 200 from a static file while the database pool is empty. Check the dependency you need in order to serve.

For example, an ALB target check hits the path that opens the database pool. ECS waits for that check before the next slice gets traffic. A check that always succeeds moves the canary onto a build that cannot serve.

### Google Cloud

Cloud Run startup and liveness probes, GKE readiness probes, and a Cloud Deploy verification step wait for a signal you define.

A startup probe helps a slow boot avoid a kill. It costs you a readiness probe with the same long tolerance. Then a deadlocked process stays in rotation. Keep readiness short.

For example, a Cloud Run startup probe lets a slow boot finish. Readiness stays short, so a deadlocked process leaves rotation. The probe does not call a downstream service you do not own.

### Microsoft Azure

AKS readiness probes, Container Apps probes, and Application Gateway health probes take a machine out until it answers.

A probe helps the slice wait. It costs you a probe path that shares a thread pool with user traffic and fails when the pool is busy. Give the probe a cheap path.

For example, AKS or Application Gateway takes the machine out until the probe answers. The probe uses a cheap path that does not share the user thread pool, so a busy pool does not fail a healthy machine.

### Why a 200 from the wrong path moves the canary

ALB target health, ECS and EKS probes, Lambda's initialization, Cloud Run and GKE probes, Cloud Deploy verification, AKS and Container Apps probes, and Application Gateway health probes are the handshake. The rollout waits. A probe of `/` that returns a static file while the database pool is empty moves the slice onto a build that cannot serve. Check the dependency the traffic needs.

Liveness and readiness get swapped. A slow startup wants a startup probe so the platform does not kill the boot. Readiness stays short, or a deadlocked process remains in rotation. A readiness check that calls a downstream you do not own blocks every rollout on their outage, and the recovery dogpiles them. Probe local readiness. You leave "sleep 30 seconds and assume it worked" after the first restart that was up and not ready. The sleep was a guess. The probe is the machine saying it can take the next slice.

Next: [Steady state](steady-state.md)
