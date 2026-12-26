# A shared API rate limiter

## Clarifying answers

Three regions serve 120,000 requests/s. A tenant buys 600 requests/s with a burst bucket of 1,200. A separate billing API requires a hard daily cap. The gateway has 5 ms for admission.

## Basic answer

Store versioned tenant policies centrally. Within each regional gateway cluster, atomically refill a shared tenant bucket using elapsed monotonic time, cap it at capacity, then debit the request cost if enough tokens remain. Return a retry delay on refusal. A bucket per gateway silently multiplies the allowance.

## Advanced answer

Start with three regional allocations of 200/s and 400 burst each. The sums bound aggregate consumption. A full bucket permits up to 1,800 requests over the next second across all regions. Clarify why that differs from a rolling 600-request ceiling. A busy region can reject requests while another sits idle.

## Decision review

**One region now carries 90% of a tenant's traffic. Sales promises that all paid capacity follows the customer instantly. Can you agree?**

Static shares waste capacity. Move spare quota through a single allocator using uniquely numbered grants. Debit the donor before crediting the recipient, including unused burst tokens. Never reissue an uncertain grant until fenced or conclusively expired. For the hard daily cap, preallocate disjoint daily budgets or require synchronous authorization. Refuse when budget runs out during a partition.

### Prove it and own the outcome

Replay yesterday's traffic without enforcement and compare false rejections per tenant. Kill the allocator mid-transfer and verify the sum of spendable grants never grows. Gateway engineering owns enforcement. Product must choose between guaranteed global utilization and admission during isolation. Roll back to safe static shares only after outstanding grants are retired.

### How would weighted requests change fairness?

Charge estimated work units instead of one token per request. A ten-unit export then competes with ten one-unit reads. Check the estimate against measured resource use and give heavy requests their own concurrency limit if they still starve reads.

## Principles

Explain where **partitioning and hot keys** affects this decision using the [partitioning lesson](../principles/partitioning.md). Which guarantee fails first if you remove that mechanism?
