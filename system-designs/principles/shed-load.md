# Shed load

[All principles](../principles.md)

Refuse work you cannot do, and keep doing the work you can. The resizer is at its limit. New uploads get a clear refusal. People who already have a preview can still open it. Refusing at random might drop the health check and keep a huge zip.

## Using **load shedding**

The service stays up for the work that matters, and the refused caller can retry. You pay for a choice. Someone is turned away. If you shed at random, you may drop the health check and keep the expensive report. Shed the cheap-to-refuse work first, and protect the small set of calls the system needs in order to recover. A shedder that only logs and still does the work is a metric, not a shedder.

## Tools

### Amazon

API Gateway and ALB can return a limit. SQS and a worker that stops receiving when the database is unhappy sheds by not pulling. A waiting-room service you write, with a counter in DynamoDB or ElastiCache, admits a fixed number of uploads.

A gateway limit helps at the edge, before a request holds an app thread. It costs you a blunt rule that cannot tell an upload from opening a preview unless you split the routes. An app-level admission counter helps the one hot route. It costs you a counter that can itself become the hot key.

For example, a hot resizer sheds new uploads by splitting the routes. API Gateway or the load balancer limits uploads. A counter in DynamoDB or ElastiCache admits a fixed number of new photos. That counter can itself become the hot key, so it stays on the upload route only.

### Google Cloud

Cloud Armor and a load balancer can refuse over a rate. Cloud Run concurrency limits shed by refusing to start another request on a full instance. A counter in Memorystore is the waiting room you build.

An instance concurrency cap helps because the platform refuses for you. It costs you a refusal with little explanation. Put a clear retry-after on the routes you shed on purpose.

For example, Cloud Armor refuses uploads over a rate. Cloud Run refuses to start another request on a full instance. Memorystore is the waiting room for new photos. The refusal tells the caller when to retry.

### Microsoft Azure

Front Door and API Management can cap a caller. A Service Bus consumer that reduces its prefetch when the database latency rises sheds by pulling less. Azure Cache for Redis can hold the admission counter.

An edge cap helps the shared entry. It costs you the same bluntness as any gateway. Pulling less helps a worker that can slow down. It costs you a backlog that keeps growing while you pull less, so pair it with a depth alarm.

For example, Front Door or API Management caps uploads. A Service Bus consumer pulls less when database latency rises, and the preview backlog keeps growing, so the age alarm stays on. Redis holds the upload admission counter.

### Why the edge limiter is not the waiting room

API Gateway, a load balancer, Cloud Armor, Cloud Run's concurrency cap, Front Door, and API Management can refuse at the door. They are the right leave when the app is falling over before your code runs. They are blunt. A path split is how opening a preview survives while new uploads are refused. Without that split, the health check and the sale share the refusal.

You add an admission counter in DynamoDB, Memorystore, or Azure Cache for Redis when one hot route must admit a number the database can survive and the edge cannot see that number. The counter can become the hot key. Keep it to that route. You leave "pull more slowly from Service Bus or SQS" as the only shed when the backlog grows while you pull less. Slowing the consumer without refusing the producer stores the outage in the queue. Shed arrivals, or the age alarm is the only honest signal you have left.

Next: [Governor](governor.md)
