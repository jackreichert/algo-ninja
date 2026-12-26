# Point-to-point channel

[All principles](../principles.md)

One consumer gets each message. A second consumer in the same group does not also get it. That is how you split work.

Someone uploads a photo. Building the preview is one message. One worker takes it. A second worker must not build that same preview. A virus scanner that also needs the upload wants its own copy, and this channel will not make one.

## Using a **point-to-point** channel

The channel splits a pile of work across workers without doing the work twice on purpose. Add a worker and the next free message has somewhere to go. You give up the fan-out. A second service that also needed a copy does not get one from this channel. If you need a copy, that is publish-subscribe, or a second subscription on a log.

## Tools

### Amazon SQS

One receive hides the message from other consumers until it is deleted or the visibility timeout returns it. A second receiver in the same queue does not get that copy while it is hidden.

It helps when each job should run once. It costs you a redelivery when the worker dies before deleting, so the receiver still has to be idempotent.

For example, one photo preview is built by one worker. A second worker must not build that same preview.

### Google Cloud Pub/Sub, one subscription

Messages on a subscription are leased to one pull consumer at a time. A second subscription on the same topic is a second copy, which is no longer point-to-point.

One subscription helps when you want a single work pile. It costs you a second pipeline if you later need the same event for analytics. Add a subscription then, and do not pretend the first one fans out.

For example, one subscription is one pile of preview jobs. A second subscription would build the same preview twice.

### Google Cloud Tasks

Each task is dispatched to one HTTP target. There is no subscriber list.

It helps for one handler per task. It costs you a second copy: you would enqueue a second task, not add a subscriber.

For example, each thumbnail task hits one HTTP handler. A second handler needs a second task.

### Azure Service Bus queues and Storage Queues

A Service Bus queue locks a message for one receiver. A topic with subscriptions is the other product. Storage Queues hide a message for a visibility timeout the same way SQS does.

A queue helps when the work is one owner's. It costs you the fan-out a topic would have given you. Storage Queues cost you the session lock Service Bus would have kept on a related series of messages.

For example, one order's charge job has one owner. A session keeps that order's messages together, and it is still one owner. A topic would hand the charge to a second service.

### Kafka and the other logs

A consumer group divides the partitions of a topic. Inside the group, one member owns each partition, so each record is read by one member. A second group is a second copy.

A group helps when workers share a pile. It costs you an idle partition when you have more workers than partitions, and a second group if someone else needs the same records.

For example, one group grades the runs. A second group reading the same records for analytics is a second copy.

### Why the channel stops being point-to-point

You leave SQS, a single Pub/Sub subscription, Cloud Tasks, or a Service Bus queue when a second owner needs a copy. The move is SNS in front of SQS, a second Pub/Sub subscription, a second Cloud Task, a Service Bus topic, or a second Kafka consumer group. Until that day, a second receiver is a bug: two workers doing one job and racing on the delete.

You move the other way when the second copy was an accident. Two groups both sending mail, or two subscriptions both charging a card, means you pay twice. Drop the extra reader. Do not "fix" a double charge by switching products. The contract was already one consumer, and a second consumer violated it.

Storage Queues grow into Service Bus when one key, such as one order, must stay in order while other orders run beside it. That is a session on a queue, and it is still point-to-point. It becomes a topic only when a second service must see the same session.

Next: [Competing consumers](competing-consumers.md)
