# Circuit breaker

[All principles](../principles.md)

After a dependency fails past a threshold, stop calling it for a while. Probe again later. A breaker keeps a dead database from holding a thread per request until the pool is empty. Use one on a dependency you can skip or fail. Do not put one in front of the only database that is allowed to sell the last print, and then serve that sale from a cache.

The virus scanner is down. The upload API stops calling it, so one request does not hold a thread until the pool is empty. A later probe asks once. The preview can still be built. The scan is a call you can skip.

## Using a **circuit breaker**

Failing fast protects the caller and gives the dependency time to recover. You pay for false trips and for a probe. A short window on a noisy error opens the breaker while the dependency is healthy. A probe storm when it half-opens brings the outage back. One probe, then a slow ramp. A breaker in front of the only source of truth turns a brownout into a full outage of your own making.

## Tools

This is a library or a proxy policy. None of the three clouds requires you to buy a breaker product.

### In the process

Resilience4j on the JVM, Polly in .NET, and a small breaker beside a Go or Python client count failures in that process.

A process-local breaker helps because it trips without a network call. It costs you a fleet that does not share the count: each machine learns the outage by itself, which is usually what you want, and a deploy that resets the count.

For example, the upload API stops calling a dead virus scanner, so one request does not hold a thread until the pool is empty. Resilience4j, Polly, or a small breaker counts those failures in that process. The sale of the last print does not sit behind this breaker.

### At the proxy

Envoy and Istio, including Cloud Service Mesh on Google Kubernetes Engine, apply an outlier ejection policy per upstream. Amazon ECS and EKS services, and Azure Kubernetes Service, run the same proxy pattern beside the task.

A proxy helps when every language should share one policy. It costs you a mesh you must operate, and a policy that ejects a pod the first time a single user sends a bad request. Count the error type.

For example, every language was opening its breaker at a different threshold. Envoy beside the task on EKS, on GKE, or on AKS ejects the bad scanner upstream once. Count the error type, or one user's bad request ejects a healthy pod.

### Edge products that are not a breaker

AWS WAF, Google Cloud Armor, and Azure Front Door rate-limit clients. They do not remember that your database is down.

They help at the door. They cost you a diagram that draws a shield and still holds a thread per failed query inside the service. Put the breaker on the client of the database.

For example, WAF, Cloud Armor, and Front Door rate-limit a client that is abusing the door. They do not remember that the search cluster is down. The breaker still sits on the client of that cluster.

### Why a shield does not replace the breaker

WAF, Cloud Armor, and Front Door limit clients. They do not remember that your database is failing. You add a process-local breaker (Resilience4j, Polly, or a small one beside the client) when a dead dependency is holding a thread per request. You move that policy to Envoy or a mesh when every language reimplemented a different threshold and the odds no longer match. The mesh costs you a control plane and a bad ejection rule. Eject on the error type, not on the first 400 from a single user.

You take the breaker back out of the path when it sits in front of the only database allowed to sell the last seat. An open breaker then fails the sale that the database would have completed. Skip or degrade a dependency you can live without. For the one you cannot, use a timeout, a bulkhead, and a shed. The breaker stays on the others.

Next: [Bulkhead](bulkhead.md)
