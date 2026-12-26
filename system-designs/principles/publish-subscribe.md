# Publish-subscribe

[All principles](../principles.md)

Every **subscriber** gets a copy. An upload wakes a resizer and a virus scanner. Each gets its own copy. The channel owner still writes the message once. The subscribers get a signal, not a second source of truth.

## Using **publish-subscribe**

One write wakes many independent consumers, and a new consumer can be added without changing the producer. You give up a single shared queue of work. Each subscriber has its own cursor and its own failure. A slow subscriber must not stall the others, or you have rebuilt a single queue. The message is a signal. The post, the file, or the account row remains the source of truth.

## Tools

### Amazon SNS and EventBridge

SNS delivers one publish to many subscribed endpoints, including SQS queues. EventBridge routes events to many targets by rule.

SNS helps when the list of receivers is the product. It costs you a fan-out you must bound: a slow HTTPS subscriber is not a place to hide a backlog. Put a queue in front of each slow worker. EventBridge helps when the routes change more often than the code. It costs you a bus that is awkward for a high-rate byte stream.

For example, a photo is stored once. SNS wakes the resizer, the virus scanner, and a webhook. EventBridge sends a blob-created event to each handler that asked for it. A slow webhook gets its own queue.

### Google Cloud Pub/Sub

A topic has many subscriptions. Each subscription has its own backlog and its own ack cursor.

It helps when analytics and the product path both need the event. It costs you a subscription nobody drains: the backlog is yours, and an expired retention drops it.

For example, the resizer and the virus scanner each have a subscription on the upload topic. A slow scanner backlog does not stall the previews.

### Azure Service Bus topics and Event Grid

A Service Bus topic copies a message to each subscription, and a subscription can filter. Event Grid pushes events to handlers.

A topic helps when each subscriber needs its own lock and dead-letter queue. It costs you a broker sized for the copy, not for the single publish. Event Grid helps for lifecycle events such as "blob created." It costs you a poor fit for a private work queue with sessions.

For example, each Service Bus subscription locks and dead-letters its own copy of an order event. Event Grid tells you a blob was created. The work that follows belongs on a queue, where one worker owns it.

### Kafka and the managed logs

Each consumer group is a subscriber. Groups do not steal partitions from each other. Amazon MSK, Google Cloud Managed Service for Apache Kafka, Azure Event Hubs, and Kinesis enhanced fan-out or a second consumer application are this shape.

A second group helps when replay and many readers are the point. It costs you retention long enough for the slowest group, and a group that never commits will fall off the log.

For example, the resizer group and an audit group both read the upload log. One group's commit does not hide the record from the other.

### Why you leave a fan-out for a log, or the reverse

SNS and Event Grid are a poke to whoever is on the list now. They fit a handful of webhooks and an SQS queue behind each slow one. You leave them for Kafka, Pub/Sub with retention and seek, or Event Hubs when a subscriber needs yesterday, or when a new subscriber must backfill instead of starting empty. The fan-out you had was live only. The log is a backlog per reader.

EventBridge leaves for a log for the same reason once the rate, the payload, or the retention stops looking like "a rule that calls a target." Rules are the reason to stay: the routes change more often than the code, and the rate is modest. A log will not give you a content rule for free. You will write the filter in the consumer.

Kafka leaves for SNS, Event Grid, or a Pub/Sub push when you are running partitions so that three HTTPS endpoints get a copy. Put a queue in front of each slow endpoint and publish once. You give up replay. You drop the on-call surface of consumer lag.

A Service Bus topic stays when each subscriber needs its own lock and its own dead-letter queue. It leaves for Event Hubs when the copy is a firehose and lock-per-message is the bottleneck. Event Grid does not replace that topic. Grid tells you a blob was created. The topic is how a slow worker owns the work that follows.

Next: [Polling consumer](polling-consumer.md)
