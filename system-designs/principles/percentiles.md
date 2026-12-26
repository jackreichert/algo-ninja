# Percentiles

[All principles](../principles.md)

A latency promise is a **tail**. **p95** and **p99** say what a slow person feels. An average hides that tail. An average used alone is a red flag. "The preview shows up quickly" is this number. An average of the fast previews hides the slow ones.

## Using a percentile

The promise matches the slow request a person actually waits on, and a regression in the tail shows up before the average moves. You pay for a histogram. An average of averages across machines is not a percentile. A client that samples one request in a hundred will miss the tail you promised. Measure the tail where the user waits, including the retries your client added.

## Tools

### Amazon CloudWatch

EMF and CloudWatch metrics can publish a histogram or a trimmed set of percentiles. A metric that is only a Sum and a SampleCount can make an average and cannot make a p99 after the fact.

A histogram helps because you can read p99 for the alarm. It costs you a custom metric you must actually emit from the handler, not from a box that only averages inside one minute on one host.

For example, the promise that a preview shows up quickly is a p99 on the upload handler. A Sum and a SampleCount can make an average of that wait. They cannot grow the p99 later. Emit a histogram from the handler.

### Google Cloud Monitoring

Distribution metrics hold a histogram. Cloud Trace shows a single slow request, which is how you find why the percentile moved.

A distribution helps the alarm. It costs you a trace sample rate that is too low to explain the tail. Keep the metric on every request and the trace on a sample.

For example, a distribution metric holds a histogram of preview time, and the alarm reads the p99. Cloud Trace shows one slow preview when that percentile moves. The metric still counts every upload.

### Microsoft Azure Monitor and Application Insights

Application Insights tracks duration percentiles when the SDK sends raw or aggregated durations it can percentile. A custom metric sent as a pre-averaged number cannot be turned back into a p99.

The SDK helps when it sends durations. It costs you an exporter that averages first to "save money" and then makes the promise unmeasurable. Aggregate to a histogram, not to a mean.

For example, Application Insights can percentile the preview duration when the SDK sends the durations. A custom metric that was averaged on the host first cannot become a p99. Send a histogram.

### Prometheus

A Prometheus histogram, scraped from each instance and added, is the self-hosted version on any cloud. `histogram_quantile` computes the tail.

It helps because the buckets add across machines. It costs you buckets that are too coarse around the promise. Put a bucket edge near the latency you named.

For example, each upload handler exposes a histogram. The scrape adds the buckets across instances, and `histogram_quantile` is the tail of preview time. Put a bucket edge near the promise you named.

### Why an average metric cannot grow a tail later

CloudWatch, Cloud Monitoring, and Application Insights can compute a p99 from a histogram or from raw durations. They cannot rebuild it from a Sum and a SampleCount you already averaged on the host. People leave the average when the preview promise is about the slow person and the mean stays fine while the tail does not. Emit a histogram on every request. Trace a sample, in X-Ray, Cloud Trace, or Application Insights, to explain why the percentile moved. A trace sample rate that is too low will not explain it. The metric still has to be complete.

Prometheus is the same rule on any cloud: buckets add across instances, and `histogram_quantile` is the tail. Buckets that are coarse around the promise lie about it. Put an edge near the number you named. An exporter that averages first to save money is how the promise becomes unmeasurable. You do not move from CloudWatch to Prometheus to get a percentile. You stop averaging before the export.

Next: [Derived data](derived-data.md)
