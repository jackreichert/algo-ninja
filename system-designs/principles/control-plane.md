# Control plane

[All principles](../principles.md)

A record of what should be running, separate from what is running. Agents converge toward it. A machine that was off during the rollout catches up from that record. Only the **controller** that holds the lease may change a slice's **desired id**. A second controller that is also awake reads that record. The **generation** on a command rejects a write from the controller that lost the lease.

The upload service stores its desired id in a row. A machine that was off during the rollout reads that row and catches up. A second controller reads the same row. It does not start from an empty plan.

## Using a control plane

The desired id survives a dead worker, and a machine that wakes up learns what to run. You pay for a split brain if two controllers write the record. One lease. A generation on the command so a stale controller cannot win a late write. The **data plane**, the machines serving users, should keep serving the last good id while the control plane is down. A control plane call on the user path makes the control plane a dependency of every request.

## Tools

### Amazon

ECS and EKS store a desired service state and a controller converges tasks to it. A DynamoDB item with a lease holder and a generation is the record you write when the product is your own deployer. Step Functions can sequence the rollout and is still not the source of the desired id. The item is.

A service desired count helps a platform that already converges. It costs you a custom deployer that talks to machines directly and forgets a machine that was off. Write the desired id, then let the agent pull it.

For example, ECS already stores the desired count and converges tasks to it. A deployer you own writes the desired id in DynamoDB, with a lease and a generation. A machine that was off during the rollout pulls that item. Step Functions can sequence the steps. The item is the record.

### Google Cloud

GKE and Cloud Run keep a desired revision. A Spanner or Firestore document with a lease generation is the record for a deployer you own. Config Connector and Terraform state are control planes for infrastructure, with the same rule: one writer, a stored desired state.

A document helps the agent that was offline. It costs you two Terraform runners applying at once. Lock the state.

For example, GKE or Cloud Run keeps the desired revision. Two Terraform runners applying at once need the state locked. The document is what the new leader reads after the lease moves.

### Microsoft Azure

AKS, Container Apps, and a desired revision do the platform job. An Azure SQL or Cosmos row with a lease and a generation does it for your controller. Azure Blob leases are a common lock for "one controller."

A blob lease helps the election. It costs you a desired state that lives only in the controller's memory. When the lease moves, the new controller must read the row, not start from an empty plan.

For example, AKS or Container Apps converges to a desired revision. A Blob lease elects one controller. The desired id still has to be a row, or the new controller starts from an empty plan.

### Why the controller's memory is not the record

ECS, EKS, GKE, Cloud Run, AKS, and Container Apps already store a desired state and converge to it. You write your own record, in DynamoDB, Spanner, Firestore, Azure SQL, or Cosmos, when the product is a deployer you own. A Blob lease or a conditional generation elects one writer. The generation on the command rejects the controller that lost the lease and woke up later. Step Functions and Terraform can sequence the work. They are not the desired id unless you treat their state as the record on purpose and lock it so two runners cannot apply.

You leave a design that SSHes the new id onto machines when a machine that was off during the rollout never learns it. The agent pulls the record. You leave a control-plane read on the user path when a control-plane outage becomes a data-plane outage. Machines keep serving the last good id. People move the desired state into the controller's memory because the row felt like overhead, and the next leader starts from an empty plan.

Next: [Handshaking](handshaking.md)
