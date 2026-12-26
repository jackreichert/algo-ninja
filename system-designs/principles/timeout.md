# Timeout means ambiguity

[All principles](../principles.md)

Every remote call has a **deadline**. When it fires, the call may have succeeded, failed, or still be running. A **timeout** is not knowledge. The caller needs a path for all three. The resizer's deadline can fire while the preview is still being built. The API records unknown and checks the row later. A retry uses the same key so a slow success does not build a second preview.

## Using a timeout

The caller stops waiting and frees its thread. A fast deadline keeps a stuck dependency from holding the whole process. You give up certainty. The work may have committed. Retry only through an idempotency key, or read the row before you try again. A deadline longer than the user's patience still ties up a thread the user has already left.

## Tools

The tool is the client deadline plus a budget at the edge. The clouds do not sell "ambiguity." They sell places the deadline is set.

### Amazon

The AWS SDK sets a client call timeout and a read timeout. API Gateway and Application Load Balancer have their own integration and idle timeouts. The shorter one fires first.

A client timeout helps because your process chooses when to stop. It costs you a gateway timeout that is shorter than the client's: the user sees a failure while your server is still in the call. Set them so the inside deadline fires first and still has time to record an unknown outcome.

For example, the resizer's SDK deadline fires while the preview might still be building. The API records unknown against the photo's idempotency key and checks later. If API Gateway's timeout is shorter, the user sees a failure while the server is still in the call.

### Google Cloud

Client libraries take a deadline on the RPC. Cloud Load Balancing and Cloud Run have request timeouts. Pub/Sub push has an ack deadline that is a different clock: it means "retry the delivery," not "the handler's effect failed."

A deadline on the RPC helps the caller stop. It costs you two clocks. Extend the ack deadline while the handler works, and still treat the RPC deadline as unknown if the handler itself calls someone else.

For example, a Cloud Run request timeout and a Pub/Sub ack deadline answer different questions. The ack deadline means retry the delivery. The RPC deadline means the preview result is unknown. Record the key before you stop waiting.

### Microsoft Azure

SDK calls take a cancellation time. Application Gateway, Front Door, and Azure Functions have request timeouts. Service Bus lock duration is a third clock.

A cancellation helps the thread pool. It costs you a function timeout that kills the process without a chance to write "unknown." Leave room to record the key before the platform kills the invocation.

For example, a Functions timeout can kill the process. Leave room to write unknown against the idempotency key before that happens. The Service Bus lock duration is a third clock. Extending it means the handler is still working.

### Why the clocks fight

The SDK deadline, the gateway idle timeout, and the queue lease are three different products that all look like "the call failed." You leave a single long gateway timeout when threads pile up in the app while the user is gone. Set the inside deadline shorter, and spend the leftover time writing "unknown" against the idempotency key. You leave a short SDK timeout that is longer than API Gateway, Cloud Run, or Application Gateway when the user sees 504 and your server is still in the database call. The platform killed the response. Your process may still commit.

Pub/Sub's ack deadline and Service Bus lock duration are not the outcome of the work. Extending them means "I am still working." A timeout of the downstream RPC still means the work may have succeeded. Teams that treat an ack expiry as "roll back the row" corrupt the row the handler already wrote. Record the key first. Reconcile after.

Next: [Circuit breaker](circuit-breaker.md)
