# Dead letter channel

[All principles](../principles.md)

A message that fails every attempt goes to a **side channel**, and the main channel moves on. Leaving it at the head of the queue blocks every message behind it. Count what you park there.

A photo the resizer cannot read fails every attempt. It goes to the side channel, and the other previews keep moving. Leave it at the head and every preview behind it waits.

## Using a **dead letter** channel

One **poison message** stops blocking everyone else, and you keep the body to debug. You pay for a second pile that can grow in silence. A dead-letter queue nobody reads is data loss with an extra name. Alert on its depth. A message lands there because the handler is wrong or the data is wrong. Decide which, or you will redrive the same failure forever.

## Tools

### Amazon SQS and SNS

An SQS queue redirects a message to another queue after a maximum receive count. An SNS subscription can attach a dead-letter queue for deliveries it could not hand off.

It helps because the main queue's age starts moving again. It costs you a redrive you must do on purpose. Automatic redrive of a code bug repeats the incident.

For example, a photo the resizer cannot read leaves the preview queue after the receive limit. The rest of the previews keep moving. You redrive that one photo after the handler is fixed.

### Google Cloud Pub/Sub

A subscription sets a dead-letter topic and a maximum delivery attempt count. The dead-letter topic needs its own subscription or the poison message sits where you do not see it.

It helps when one bad message would retry until retention. It costs you permission setup: the service account must be allowed to publish to the dead-letter topic, or the redirect never happens.

For example, a bad subscription message goes to the dead-letter topic after the attempt limit. That topic needs its own subscription, or the bad photo sits where nobody is reading.

### Azure Service Bus

A queue or subscription has a dead-letter sub-queue. The receiver dead-letters explicitly, or the broker does it when the delivery count is exceeded.

It helps because the lock and the dead-letter live on the same entity. It costs you Storage Queues, which do not have this sub-queue. There you read the dequeue count and move the message yourself.

For example, the receiver dead-letters a poison order message, or the broker does it when the delivery count is exceeded. The rest of the order queue keeps moving.

### Kafka and the managed logs

The log does not remove a poison record. The consumer skips it, after writing it somewhere else, or the partition stalls on that offset.

A side topic helps when you need the same audit a queue's dead-letter queue gives you. It costs you application code. MSK, Google Cloud Managed Service for Apache Kafka, Event Hubs, and Kinesis will not park the record for you.

For example, a corrupt photo stays at the offset. The consumer writes it aside and commits past it, or that partition stalls and later uploads on it wait.

### Why poison messages push a team back to a queue

This is the usual reason a Kafka migration comes back. On SQS, Service Bus, and a Pub/Sub subscription with a dead-letter policy, one bad body is removed from the main channel after N tries. The neighbors move. The body sits in a side queue you can read, fix, and redrive one message at a time. Redrive is an action. An automatic redrive of a code bug repeats the outage.

On a log, the bad record is still the next offset. Every later record on that partition waits until the consumer skips it or writes it somewhere else and commits past it. The other partitions are fine, which is why a hot key feels like a total outage and the rest of the topic looks healthy. Teams leave SQS for Kafka to get replay, then leave the job traffic on SQS because they needed isolation more than history.

Storage Queues push people to Service Bus for the same isolation. You can count dequeues and move the message yourself, and you will get it wrong once under load. Service Bus already has the sub-queue. Event Hubs and Kinesis do not. If the messages are jobs, buy the sub-queue. If they are a history every group must be able to reread, write the skip yourself and keep the log.

Next: [Claim check](claim-check.md)
