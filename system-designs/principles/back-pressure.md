# Back pressure

[All principles](../principles.md)

When the next stage is full, the previous stage slows down or refuses. A bounded queue is **back pressure**. An unbounded queue is a slow leak into a crash.

The resizer is full. The upload API slows new photos, or refuses them, while there is still memory left. An API that keeps accepting and buffering those photos in its own heap only moves the crash into the API.

## Using back pressure

The producer learns that the consumer is behind while there is still memory left. You pay for a refusal the producer must handle. A producer that ignores a full queue and buffers in its own heap moved the crash one process earlier. A bound that is tight drops good work during a short blip. Pick the bound from how long you are willing to be behind, not from a round number.

## Tools

### Amazon SQS and Kinesis

SQS does not expose a hard maximum depth you set in the console. The pressure signal is the age of the oldest message, and the producer slows when that age, or a consumer's in-flight cap, crosses a line you chose. Kinesis pushes back when a shard's write rate or the producer's buffer is full.

Age-based pressure helps because the queue can absorb a burst and still tell you when the burst is no longer a burst. It costs you a producer that keeps sending until the alarm fires. Put the slowdown in the producer, not only in a dashboard.

For example, when the oldest preview is too old, the API slows new uploads. SQS will keep taking sends until you do that. Kinesis pushes back when a shard's write rate is full, which is also how one hot key shows up.

### Google Cloud Pub/Sub and Cloud Tasks

Pub/Sub will accept publishes until a quota says no. Flow control on the subscriber, and a cap on outstanding messages, is the consumer side. Cloud Tasks queue rate limits are producer-side pressure on the HTTP target.

Subscriber flow control helps the client process stay bounded. It costs you a publish side that still accepts the world's traffic into a backlog. Cap the publisher when the oldest unacked message is too old.

For example, Pub/Sub keeps accepting publishes of uploads. Cap the publisher when the oldest unacked message is too old. Cloud Tasks rate limits are pressure on the HTTP resizer, because Tasks will not call it faster than the cap.

### Azure Service Bus

A queue can set a maximum size. A send that would pass it fails. Premium partitions change the ceiling.

A maximum size helps because the send fails in the producer, which is the pressure. It costs you a failure the producer must retry with jitter, or shed, rather than spin.

For example, a queue at its max size fails the send. That failure tells the producer to stop. A burst of uploads belongs on a log. A lock on every upload is the wrong bound.

### Kafka and the managed logs

A producer blocks or fails when its buffer is full or the broker is past its quota. MSK, Google Cloud Managed Service for Apache Kafka, and Event Hubs expose throughput quotas. The log itself is bounded by retention and disk, not by a count of waiting tasks.

A blocking producer helps the process stay finite. It costs you a request thread blocked on the broker. Bound the wait, then refuse the request.

For example, the producer blocks or fails when its buffer or the quota is full. Bound that wait, then refuse the upload, or the user's timeout fires while the process is still stuck on the broker.

### Why a bigger buffer is not pressure

SQS and Pub/Sub will accept publishes for a long time. The depth grows, and the producer feels nothing until you slow it yourself from the age of the oldest message. You leave that hope for a broker that fails the send when Service Bus hits its max size, or when a Kafka producer's buffer or quota is full. The failed send is the pressure. It arrives in the process that is creating the work, which is the only place that can stop creating it.

You leave a blocking Kafka producer when the request thread blocks on the broker and the user timeout fires first. Bound the wait, then refuse. Kinesis shard write limits do this too, sharply, and a hot shard is a hot key. Raising retention so the queue can "absorb more" moves the crash later. It is not back pressure. Pressure is a producer that slows or a send that fails while memory is still available.

Next: [Shed load](shed-load.md)
