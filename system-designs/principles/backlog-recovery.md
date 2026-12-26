# Backlog recovery

[All principles](../principles.md)

With a **backlog** of B items, **service rate** S and continuing arrivals A, **drain time** is B / (S − A) when S exceeds A. Otherwise the backlog cannot drain at those rates. Test both steady state and catch-up in [the runner](../01-algoexpert/question.md).

A pile of photo previews is waiting. Workers finish them at one rate, and new uploads keep arriving. If the finish rate is only a little above arrivals, the wait explodes. If it is at or below arrivals, the pile never shrinks. The age of the oldest preview is the wait a person feels.

## Using the drain formula

You know whether more workers will catch up, and how long the oldest item will wait. You pay for a measurement of S and A in the same units as B. A rate in requests per second against a backlog in bytes will produce a confident wrong answer. If S is only a little above A, the drain time explodes. If S is at or below A, adding a dashboard does not drain the queue. Shed arrivals, or raise S, or both.

## Tools

The formula is the tool. The clouds sell the gauges.

### Amazon

SQS approximate age of the oldest message is the wait. A consumer's completed count over time is S. The send count is A. Kinesis iterator age is the same wait on a shard. CloudWatch holds the series.

Age helps because it is the user's wait, not the count. It costs you a count of invisible in-flight messages you forgot to include in B. Include them, or the drain looks done while work is still leased.

For example, the oldest preview's age is the wait a person feels. Finished previews over time are the service rate, and new uploads are the arrivals. When the service rate is only a little above arrivals, adding workers looks right and the drain time explodes. Count invisible in-flight messages in the backlog. Kinesis iterator age is the same wait on a shard.

### Google Cloud

Pub/Sub oldest unacked message age, and the ack rate versus the publish rate, are S, A, and the wait. Cloud Tasks queue depth is B for an HTTP queue. Cloud Monitoring holds the series.

A growing oldest-age helps you see S at or below A before the backlog number looks dramatic. It costs you an alarm on depth alone, which fires late on a fast queue and early on a queue you meant to buffer. Alarm on age.

For example, the oldest unacked age shows the service rate at or below arrivals before the depth looks large. Alarm on that age. Cloud Tasks depth is the backlog when every task costs about the same. A mix of tiny tasks and huge tasks makes the count lie.

### Microsoft Azure

Service Bus has an active message count and a scheduled count. The completed rate and the incoming rate are S and A. Event Hubs consumer lag is the backlog on a log. Azure Monitor holds the series.

A count helps when every message takes about the same work. It costs you a backlog of poison messages that inflate B while the live traffic is fine. Subtract the dead-letter depth, or you will scale workers against mail you already parked.

For example, the Service Bus active count inflates when the dead-letter pile is included. Subtract it, or you scale workers against mail you already parked. Event Hubs lag is the backlog on a log. A stuck partition has a service rate of zero on that key.

### Why depth and age send you to different knobs

SQS age of the oldest message, Kinesis iterator age, Pub/Sub oldest unacked age, Service Bus active count, and Event Hubs lag are different views of one formula. Age is the user's wait. Count is B only when every message costs about the same. A depth alarm on a fast queue fires late. A depth alarm on a buffer you meant to hold fires early. Alarm on age. If S is at or below A, more dashboards do not drain anything. Shed arrivals or raise the service rate.

A dead-letter pile inflates B and makes you scale workers against mail you already parked. Subtract it. In-flight messages that are invisible on SQS, or uncommitted on a log, are still in B. Leave them out and the drain looks finished while work is leased. You change products when the gauge you need does not exist: Storage Queues make you compute age yourself, Service Bus and SQS will tell you, and a log tells you lag per partition. The formula does not change when you move. A partition that is stuck on one poison record has S of zero on that key no matter what the topic's average says.

Next: try [Design AlgoExpert](../01-algoexpert/question.md).
