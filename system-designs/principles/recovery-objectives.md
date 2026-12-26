# Recovery objectives

[All principles](../principles.md)

A **recovery time objective** sets the target duration of interruption. A **recovery point objective** bounds tolerable data loss measured in time. Measure both during a drill, including the time to notice failure and verify restored data. Compare regional loss with accidental deletion in [regional recovery](../20-regional-recovery/question.md).

Losing the building is the time objective: how soon the upload API serves again. Deleting a photo by mistake is the point objective: how much committed data you can stand to lose. A copy in another region copies the mistaken delete. A backup is how you get the photo back, and it takes longer.

## Using the two objectives

The time objective decides whether you need a warm standby or can restore from backup. The point objective decides how much committed data you are allowed to lose. You pay for the tighter one. A zero point objective with a multi-hour restore will pass a backup drill and fail the promise. A one-minute restore of a replica that is an hour behind fails the point objective. Name both numbers before you pick the product. A drill that restores files and never serves a query has not met the time objective.

## Tools

### Amazon

Aurora and DynamoDB point-in-time recovery, S3 versioning, and cross-region replication are the restore and the lag. Multi-AZ cuts the time to fail over and does not by itself give you a second region. A pilot light or a warm standby in the second region is how you buy a shorter time objective than a cold restore.

Replication helps the point objective when the lag is shorter than the promise. It costs you a replicated delete: an accidental drop that replicates is not saved by the second region. Versioning or a delayed replica covers that case, and it is a different number.

For example, multi-AZ shortens the time to lose one machine, and it stays inside one region. A warm standby is how you buy a shorter time objective for a region loss. Point-in-time recovery and S3 versioning cover a bad delete. The replica copies that delete too.

### Google Cloud

Cloud SQL backups and replicas, Spanner multi-region, and Cloud Storage object versioning are the same split. A multi-region Spanner configuration shortens the time to lose one region. A backup restores a mistake and takes longer.

Spanner helps a regional loss. It costs you the belief that it also saved you from a bad migration. A bad write commits in every region. You still want a backup and a point-in-time restore for that objective.

For example, a multi-region Spanner configuration shortens the loss of one region. A bad migration commits in every region. A Cloud SQL backup restores that mistake, and it takes longer. Name both numbers before you pick.

### Microsoft Azure

Azure SQL geo-replication and auto-failover groups, Cosmos DB multi-region writes, and Blob point-in-time restore and soft delete cover different failures. Geo-replication helps the region. Soft delete helps the accidental delete. They meet different objectives.

A failover group helps the time objective if the replica is caught up and the application fails over with it. It costs you an application that still calls the old region's name. The objective includes that change, and the time until someone notices.

For example, a failover group helps the region when the application moves with the database. Soft delete and Blob point-in-time restore help an accidental delete. That restore answers a different objective than the failover.

### Why a second region and a backup solve different losses

Aurora and DynamoDB point-in-time recovery, S3 versioning, Cloud SQL backups, Spanner multi-region, Cloud Storage versioning, Azure SQL failover groups, Cosmos multi-region, and Blob soft delete do not meet the same objective. A replica or a multi-region configuration shortens the time to lose a building, and it copies a bad delete or a bad migration as faithfully as a good write. Versioning, soft delete, and point-in-time restore are how you meet a point objective against yourself. They are slower. A zero data-loss promise with a multi-hour restore fails one of the two numbers. Name both before you pick.

Multi-AZ fails over inside a region. It is not a second region. A pilot light or a warm standby is how you buy a shorter time objective than a cold restore, and the objective includes noticing, pointing the name at the new place, and serving a real query. A drill that restores files and never serves has not finished. You leave a replicated design as your only safety after the first accidental drop that replicated. You leave a backup-only design when the restore time is longer than the outage you promised.

Next: [Backlog recovery](backlog-recovery.md)
