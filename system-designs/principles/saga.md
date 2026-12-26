# Saga

[All principles](../principles.md)

When participants commit independently, a local transaction cannot guarantee the remote outcome. You do the local step, then the remote step, and you keep a **compensating step** for when the remote step fails. A **distributed transaction** is the tool this pattern refuses. The print shop reserves the last copy, charges the card, and releases the copy if the charge is declined.

## Using a **saga**

Each service keeps its own database, and a failure in the second step has an explicit undo or a retry with the same key. You pay for the gap between the steps. The cash is held and the order is not yet sent. A process can die there. The row must say "held, not sent" so a recovery job can continue or compensate. A compensate that is not idempotent will undo twice and create a new bug.

## Tools

### Amazon Step Functions

A state machine runs the steps and retries a task. The cash row is still in DynamoDB or Aurora. Step Functions remembers which step ran. It does not make the two databases one transaction.

A state machine helps the crash in the middle have a next step. It costs you a design that puts the money only in the state machine's history. The ledger row is the money. The state machine is the reminder.

For example, the shop reserves the last print in DynamoDB or Aurora, then charges the card. The state machine remembers that the print is held and the card is not charged, if the process dies in between. If the charge is declined, the compensating step releases the print. The two databases stay separate.

### Google Cloud Workflows

Workflows calls the services in order and retries HTTP steps. Spanner or Firestore holds the hold. The workflow execution id is a useful correlation id and a bad balance.

A workflow helps the operator see the stuck step. It costs you a callback the workflow missed. The reconciliation job still reads the row.

For example, the same hold sits in Spanner or Firestore, and the workflow retries the send. The workflow execution id ties the stuck step to the row. The balance is the row. The reconciliation job still reads it.

### Microsoft Azure Durable Functions and Logic Apps

An orchestration remembers the steps. Azure SQL holds the hold. Durable Functions is a programming model for the saga, not a lock across the exchange and the bank.

An orchestration helps a long compensate. It costs you an activity that committed and then timed out on the reply. The activity must use the idempotency key, or the retry sends a second order.

For example, the orchestration remembers the step, and Azure SQL holds the cash. A retry of the send uses the idempotency key, or it sends a second order. The compensate uses that same key.

### Why the state machine is not the money

Step Functions, Cloud Workflows, and Durable Functions or Logic Apps remember which step ran and retry a task. They do not make the bank and the exchange one transaction. The cash hold lives in DynamoDB, Aurora, Spanner, Firestore, or Azure SQL. The workflow id is a correlation id and a bad balance. You add the workflow when crashes in the gap between "held" and "sent" are being repaired by hand. The row still has to say which of those is true, or the reminder has nothing to read.

You leave a distributed transaction, when you had one, because the remote side will not enlist and a locked local transaction across that call empties the pool. The compensate must use the same idempotency key or a retry undoes twice. People move the ledger into the workflow history and then cannot audit the account without the orchestration product. Move it back to the row. The orchestration can be replaced. The hold cannot.

Next: [Event sourcing, used narrowly](event-sourcing.md)
