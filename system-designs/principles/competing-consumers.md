# Competing consumers

[All principles](../principles.md)

Several workers pull from one point-to-point channel. Add workers to go faster. A message a dead worker had taken must come back. A **lease** does that: the channel hides the message until the lease expires, then offers it again.

A pile of photo previews sits in one channel. Add resizer workers and the pile drains faster. A worker that dies while it holds a preview must give that preview back. The lease does that, and another worker can take it.

## Using **competing consumers**

You scale the pile by adding workers, and a dead worker's message returns when its lease ends. You pay for double delivery. Two workers can see the same message if the lease expires while the first one is still working. The receiver stores an idempotency key. You also pay for a slow message: a long job must extend the lease or the channel will hand the job out again.

## Tools

### Amazon SQS

The visibility timeout is the lease. A heartbeat extends it. A dead-letter queue takes a message that exceeds a receive count.

It helps when workers are stateless and you can add them. It costs you a timeout you must set longer than the work, or heartbeats you must send. FIFO groups compete less freely: one group is often one in-flight message.

For example, many resizer workers pull the same preview queue. A worker that dies returns its preview when the visibility timeout ends, and another worker takes it.

### Google Cloud Pub/Sub

A subscription leases a message until ack or until the ack deadline. The client extends the deadline while it works. A dead-letter topic catches repeated nacks.

It helps at high fan-in with many pull clients. It costs you the same lease problem, and an ordering key processes one key at a time.

For example, many pullers on one subscription share a preview backlog. One of them acks the message. An ordering key still runs one key at a time.

### Google Cloud Tasks

The service dispatches each task to one instance and retries on failure. You scale the HTTP service, and Tasks limits how fast it calls you.

It helps when you do not want to run a pull loop. It costs you less control over which worker takes which task.

For example, the platform sends each thumbnail task to one instance. If that instance fails, Tasks retries the same task. You do not pick the instance.

### Azure Service Bus and Storage Queues

Service Bus locks a message in peek-lock mode. The receiver completes it, abandons it, or lets the lock expire. Storage Queues use a visibility timeout and a dequeue count you check yourself.

Peek-lock helps when you want the broker to track the attempt. It costs you a lock duration and a complete call you must not forget. Storage Queues help when the buffer is simple. They cost you the bookkeeping for poison messages.

For example, many Service Bus receivers lock messages from one queue of orders. The receiver that finishes completes the lock. Storage Queue workers dequeue the same pile, and you count the dequeues yourself.

### Kafka consumer groups

Members of one group split the partitions. A member that dies loses its partitions at the next rebalance, and another member reads from the committed offset.

More members help until you run out of partitions. A rebalance costs you a pause while partitions move, and a handler that was mid-record can run again after the new owner starts at the last commit.

For example, resizer workers in one group split the partitions of the upload log. Extra workers sit idle once every partition has an owner.

### Why you change the way workers compete

SQS competing consumers are the right pool while jobs are independent and a redelivery is fixed by an idempotency key. You leave that pool for FIFO groups, Service Bus sessions, or Kafka partitions when redelivery out of order corrupts one key. The cost of the leave is concurrency: that key now runs one at a time.

You leave Kafka's group for an SQS or Service Bus pool when you have far more workers than partitions, or when a rebalance pause is worse than a visibility timeout. Extra workers idle on Kafka. They pull on SQS. The other leave is the poison record. On SQS it ages out to a dead-letter queue and the rest of the queue moves. On Kafka it holds the partition, so every later record on that partition waits with it. Teams that moved to Kafka for throughput and then could not skip one bad offset move the job-shaped traffic back.

Cloud Tasks sits in the middle. You leave it when you need to choose which worker takes which task, or when the handler is a long pull loop rather than an HTTP call. You stay when the platform's dispatch cap is the governor you wanted and you do not want a lease to heartbeat.

Storage Queues leave for Service Bus when "the timeout expired, I hope" is no longer good enough and you need an explicit complete, abandon, or dead-letter. The worker code changes from delete-if-I-remember to a lock you settle.

Next: [Publish-subscribe](publish-subscribe.md)
