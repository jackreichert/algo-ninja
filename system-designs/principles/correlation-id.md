# Correlation identifier

[All principles](../principles.md)

An asynchronous reply has to name the request it belongs to. A print shop sends a shipment id with the job. The callback comes back with that id. Without it, a late "printed" cannot be applied to the right shipment.

## Using a correlation identifier

A late reply finds its row, and logs from the caller and the worker join on one id. You pay for an id you must pass through every hop, including the hops a vendor owns. A vendor that drops unknown fields will drop your id unless it has its own field you can reuse. Generate the id at the edge. Do not reuse a user id as the only **correlation id**, or two operations from one person become one story.

## Tools

These are fields and trace products, not a queue.

### Amazon

Pass the id as an SQS message attribute or an EventBridge detail field so a filter can see it without parsing the body. AWS X-Ray and CloudWatch trace logs use a trace id for the same join across services.

An attribute helps operators search without a custom parser. It costs you a vendor callback that has nowhere to put it. Then the vendor's id is the correlation id, and you store the mapping before the call.

For example, the print shop puts the shipment id on the SQS message attribute before the call. The callback comes back with that id, and "printed" lands on the right shipment. X-Ray joins the hops you own. The callback still needs the id.

### Google Cloud

Pub/Sub attributes carry the id beside the body. Cloud Trace joins spans that propagate the same context.

An attribute helps the subscription filter. It costs you a push handler that logs only the body and drops the attribute. Log both.

For example, the shipment id rides on a Pub/Sub attribute, and the push handler logs that attribute with the body. Cloud Trace joins the hops you own. The print-shop callback is in the story only when it returns the id.

### Microsoft Azure

Service Bus application properties and Event Grid data carry the id. Application Insights uses an operation id for the same join.

A property helps because the broker can route on it. It costs you a property name the next team will not know. Pick one name and keep it on the outbox row.

For example, the shipment id rides on a Service Bus application property, and the same id is on the outbox row. Application Insights joins your services. The print-shop callback still has to carry the id.

### Why the id has to live where the reply comes back

An SQS attribute, a Pub/Sub attribute, or a Service Bus application property is easy to filter and easy for a handler to drop on the floor. You leave a body-only id for an attribute when operators need to find one shipment without parsing every payload. You leave the attribute as the only copy when the vendor callback has no field for it. Then the vendor's id is the correlation id, and you store your id beside it before the call. X-Ray, Cloud Trace, and Application Insights join the hops you own. They do not join the exchange's callback unless that id is in the callback.

People move from "one trace id per user" to "one id per operation" when two payments from one person become one story and the wrong hold is released. The trace product did not cause that. The key you chose did.

Next: [Timeout means ambiguity](timeout.md)
