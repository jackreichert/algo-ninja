# Fail fast

[All principles](../principles.md)

If you already know the call will fail, return the error. A slow failure holds threads. Slow responses are more dangerous than a fast error.

A photo of the wrong type is rejected before the resizer is called. A virus scanner you already know is down is not called again for every upload. The caller gets the error, and the thread is free.

## Using **fail fast**

The caller learns immediately and releases the thread, and a dependency you already know is down does not get another pile of connections. You pay for a wrong belief. A stale "down" flag fails requests a recovered dependency could have served. Recheck on a short timer. Fail fast on validation and on a known-dead dependency. Do not fail fast by skipping the write and returning success.

## Tools

### Amazon

Validate before you call. Set a short SDK timeout once the breaker is open so the probe is the only long call. API Gateway can reject a bad token before the integration. ECS health checks stop a load balancer from sending traffic to a task that is already refusing work.

A short circuit helps the pool. It costs you a health check that fails the task because a downstream dependency is down. Then you drain the whole service. Health-check the process. Let the breaker fail the dependency.

For example, API Gateway rejects a bad token before the integration runs. A dependency the breaker already knows is down gets a short SDK timeout, so the thread returns. The health check answers for the process. It stays green when the database is down.

### Google Cloud

Cloud Endpoints or the app rejects a bad request before the RPC. A Cloud Run startup probe keeps a revision out of rotation until it can serve. Client deadlines fail the call instead of parking it.

A probe helps a bad revision stay dark. It costs you a probe that depends on the database. The revision then never starts during a database blip. Probe a local ready check.

For example, the app rejects a bad request before the RPC. A startup probe keeps a revision dark until it can serve. The probe checks a local ready path. It does not call the database.

### Microsoft Azure

API Management policies reject a request at the gateway. Application Gateway health probes pull a bad instance out. SDK cancellation returns the thread.

A policy helps because the app never sees the call. It costs you a rule that is hard to see from the service logs. Log the rejection at the gateway with the same correlation id.

For example, API Management rejects a bad token at the gateway and logs the same correlation id. Application Gateway pulls a bad instance out. The probe path is cheap and local.

### Why the health check and the breaker get confused

ALB, ECS, Cloud Run, GKE, Application Gateway, and AKS will take an instance out of rotation when a probe fails. That is the right leave for a process that cannot serve. It is the wrong leave for a downstream dependency that is down. If the ready check calls the database, a database blip drains the whole fleet, and the recovery probes then dogpile the database. Probe a local ready. Let the client timeout and the breaker fail the dependency.

API Gateway and API Management can reject a bad token before the app. You move rejection there when the app was spending threads on requests that could never succeed. You move it back into the service when the rule is invisible in the service logs and the incident cannot be tied to a correlation id. Log the gateway rejection with the same id. A fail-fast that returns success because you skipped the write is a lie. Return the error.

Next: [Dogpile](dogpile.md)
