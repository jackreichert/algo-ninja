# Queue

[All principles](../principles.md)

A queue is a **channel**. A **producer** appends a **message**. A **consumer** takes it later. The caller returns when the message is durable, not when the work is finished.

Use one when the work is slower than the request, or when a burst would knock over the next stage.

Slower than the request means a person, or a timeout, is waiting on this call, and the work will not finish inside that wait. Someone uploads a photo. Saving the file is the request. Building a small preview takes longer. The API appends a message and returns. A worker builds the preview. The caller can say the upload was accepted. It cannot yet say the preview is ready.

A burst is that same work arriving faster than the next stage can take it. A pile of previews, sent straight at a resizer that cannot keep up, knocks that resizer over and takes the API down with it. The extra messages wait in the queue. Workers drain them at the rate the resizer can stand.

A checkout charge is a poor queue if the buyer is waiting on the receipt. The screen can only spin, and a timeout does not say whether the charge happened. It is a queue if you have already taken the order and the receipt can follow. The screen has its answer. The message is the slower work that happens after.

## Using a queue

A queue lets the caller finish while a slower stage catches up, and a burst sits in the channel instead of knocking the next service over. You give up a same-request answer. The caller cannot tell the person the work succeeded, only that the channel accepted it. A consumer that stops, a disk that fills, or a message that always fails turns the queue into a place where work waits with no one watching. Bound the depth, and watch the age of the oldest message.

## Tools

A **task queue** deletes a message when a worker finishes it. A **log** keeps the record, and each reader moves through it alone. Most moves between these products are a team discovering which of those two contracts it actually has.

### Amazon SQS

SQS is a managed task queue. A worker receives a message, and a **visibility timeout** hides it until the worker deletes it or the timeout returns it. Standard queues take a high rate, deliver at least once, and only try to preserve order. FIFO queues order inside one message group and drop a duplicate send id for about five minutes. The body and the attributes share a 256 KB cap, so a larger payload belongs in S3 with the key in the message.

You get no brokers and no **partition** count. A dead-letter queue is a setting. Adding a worker does not require a rebalance. One poison message can be parked after N receives while its neighbors keep moving. Long polling waits up to 20 seconds so empty receives do not spin.

You give up history. After the delete, the message is gone. A second service cannot show up next week and read Tuesday. A standard queue can deliver twice and out of order. A FIFO group is often one in-flight message wide, so one hot key caps itself. A new consumer added later finds an empty queue, not a backlog of what already happened.

For example, a burst of photo previews would overload the resizer if the API built them on the request. The API appends the payload and returns. Workers delete the message when the preview is ready. Status updates for one shipment must be handled in order. Those messages use a FIFO group, and that group runs one at a time.

### Google Cloud Tasks and Pub/Sub

Cloud Tasks stores an HTTP call and dispatches it to your service. It retries, backs off, and limits how fast it calls you. There is one handler shape and no log to reread. You scale by accepting more concurrent requests. The ins are a retry policy you do not write. The outs are a worker that must be an HTTP endpoint, and a dispatch you cannot hand to a second system without enqueueing a second task.

Pub/Sub keeps a message on a topic. Each subscription has its own cursor and its own backlog. One subscription with many pullers behaves like a work queue. A second subscription is a second reader that does not steal the first reader's messages. Ordering applies only to an ordering key, and that key runs one at a time, which is the FIFO hot key again. A seek can move a subscription backward inside the **retention** window. That rewind is the replay SQS does not have. You still ack one message at a time, so a poison message can be dead-lettered unless ordering is on, in which case the key waits.

Leave Tasks for Pub/Sub when a second system needs the same fact, or when the payload is an event to project rather than a URL to call. Leave Pub/Sub for Managed Service for Apache Kafka when the clients already speak Kafka, when you need log **compaction** down to the latest record per key, or when retention and replay are the product rather than a window on a subscription.

For example, Tasks is the preview callback, with a dispatch cap, so a burst cannot call the resizer faster than it can take. Pub/Sub is the same upload when the resizer and a virus scanner both need it. An ordering key keeps one shipment's updates in order, and that key runs one at a time.

### Azure Storage Queues and Service Bus

Storage Queues are a visibility timeout and a dequeue count on a storage account. They are cheap, and they leave ordering, dedupe, and poison handling to you. You move to Service Bus when one of those three becomes an incident. Service Bus locks a message. The worker completes it, abandons it, or dead-letters it. Sessions keep one order for one key, such as one order id, while other sessions run beside it. Duplicate detection drops a resent id inside a window you configure.

Service Bus is still a task queue. It is a poor firehose for a high-rate stream, because every message wants a lock and a complete. You leave it for Event Hubs when the rate is a stream. Event Hubs keeps a log, offers a Kafka-compatible endpoint, and gives each **consumer group** a cursor. It will not delete-on-success. A bad record stays at an **offset** until the consumer skips it.

For example, Storage Queues hold a burst of preview jobs the API must accept without doing the work. You can afford to reorder those jobs. Service Bus sessions keep one shipment's updates in order while other shipments keep moving. A high-rate stream of samples belongs on Event Hubs. A lock on every sample is the wrong shape.

### Apache Kafka and the managed logs

Kafka appends to a partitioned log and keeps records for a retention time, until a size cap, or compacted to the latest record per key. A consumer group assigns partitions to members. The member commits an offset. It does not delete the record. A second group reads the same bytes from the start or from latest. Amazon Managed Streaming for Apache Kafka and Google Cloud Managed Service for Apache Kafka run that log. Azure Event Hubs exposes a Kafka-compatible endpoint on the same shape. Kinesis Data Streams is the AWS log with a different API: shards, iterator age, a default retention of one day that you can extend, and no Kafka client unless you add one.

You get replay, many independent readers, order per key at a high total rate, and a bus a new team can join later. Compaction is a latest-value table a queue cannot build.

You give up delete-on-success. A poison record blocks its partition if the consumer retries on that offset forever. Workers in one group cannot outnumber partitions. A rebalance pauses the group. Retention, disk, and lag become the page you get at night. A managed service removes the broker operating system and still leaves you the topic design.

For example, upload events land here when a second team must read them later, including a team that shows up the next day. The first consumer does not delete the record. One shipment's updates stay ordered on one partition. A burst of previews sits in the log instead of calling the resizer on the request.

### Why a team leaves SQS for Kafka

Stay on SQS while each message is a job for one worker pool. A preview to build, a thumbnail to make, a file to scan. The message should vanish when the job succeeds. Neighbors of a poison message should keep moving. Nobody needs last Tuesday.

Leave when one of these is true.

A second system needs every event. Analytics, search, and the product worker cannot share one SQS queue, because the first successful delete wins. SNS in front copies forward, and it still cannot backfill a consumer that did not exist yet. Kafka keeps the days, and the new group reads them.

You need to replay. A bad deploy wrote wrong rows. On SQS those messages are already deleted. On Kafka you rewind a group, or you start a repair group at yesterday's offset, for as long as retention still holds the bytes.

Order and rate conflict. FIFO buys order by narrowing the hot group. Many keys that each must stay ordered fit Kafka partitions better than one FIFO queue. One celebrity key does not. That key is one partition on either product.

The stream is the contract between teams. Producers should not learn a new worker by deploying a new send call. A queue's readers are whoever polls that queue. A log's readers attach on their own.

The move is a different program, not a new queue URL. Workers stop deleting and start committing offsets. Retry stops being "let the timeout expire" and becomes "do not commit, or commit past a record you have parked on a side topic." Run both until the log consumers finish the same jobs across a full retention window. Teams move back when the messages are ordinary jobs again and partition lag is the larger incident. Kinesis is the same leave if you want AWS to host the log and you do not need the Kafka client. It still will not delete a record when the work is done.

Next: [Point-to-point channel](point-to-point.md)
