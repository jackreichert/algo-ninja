# Bulkhead

[All principles](../principles.md)

One pool of threads, connections, or workers per kind of work. A noisy neighbor empties its own pool and leaves the rest of the ship up. The preview resizer has its own worker cap. That cap is a **bulkhead** around the resizer. A runaway pile of previews cannot take the upload API's database connections.

## Using a bulkhead

One tenant, one feature, or one dependency can saturate only its own pool. The rest of the service keeps a thread. You pay for idle capacity. A pool you split too finely leaves workers idle while another pool is queued. A pool you forget to split is the shared pool the neighbor will empty. Name the pools after the failure you are willing to contain.

## Tools

### Amazon

A separate SQS queue and a separate consumer service per job type is a bulkhead. ECS services and Lambda reserved concurrency cap one workload. RDS Proxy and a per-service connection pool stop one feature from taking every database connection.

A second queue helps because a backlogged job waits in its own channel. It costs you a consumer you must run even when that job is quiet. Reserved concurrency helps a noisy function. It costs you a cap that throttles a legitimate spike of that same function.

For example, photo previews have their own queue, their own Lambda reserved concurrency, and their own connection pool. A runaway pile of previews cannot take the upload API's database connections. The preview queue still needs a consumer when uploads are quiet.

### Google Cloud

Cloud Tasks queues have their own dispatch rate. Cloud Run services scale apart. A per-service connection limit to Cloud SQL does the database half.

A separate service helps video stay up when chat is hot. It costs you an extra deploy and an extra pool that can sit at zero. A shared Cloud SQL instance without a connection cap is one pool again.

For example, previews and virus scans each get a Cloud Tasks queue with its own dispatch rate. Separate Cloud Run services keep uploads up when the scanner is hot. A shared Cloud SQL instance without a connection cap is one pool again.

### Microsoft Azure

Separate Service Bus queues, separate Container Apps or Function apps, and a per-service cap on Azure SQL connections are the same split.

A second app helps the blast radius. It costs you connection counts that sum to more than the database allows if you set each cap as if it were the only client. Set the caps so the sum fits.

For example, orders and notifications sit on separate Service Bus queues and separate function apps. Each app has an Azure SQL connection cap. Those caps must sum to what the database allows.

### Why one shared pool stops being enough

A single SQS queue, one database connection pool, or one Cloud Run service is simple until one job type fills it. You split into a second queue and a second consumer, a second Cloud Tasks queue with its own dispatch rate, or a second service with its own connection cap, when a noisy neighbor is the incident you keep having. Previews and virus scans, the report job and the upload API. The idle capacity in the quiet pool is the price. Pay it for the failure you are willing to contain, not for every endpoint.

You merge pools back when the split is so fine that one pool queues while another sits empty, and the failures were never independent. Connection caps must sum to what the database allows. A cap set as if each service were alone will exhaust RDS, Cloud SQL, or Azure SQL from the "safe" side. Lambda reserved concurrency and a Container App scale limit are the same trade: the noisy function stops eating the account, and a legitimate spike of that function is throttled on purpose.

Next: [Back pressure](back-pressure.md)
