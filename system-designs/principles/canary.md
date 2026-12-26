# Canary and rolling deploy

[All principles](../principles.md)

Move a slice of the fleet, watch health, then move the next slice. Old and new versions run at the same time, so the protocol between them has to tolerate that. **Rollback** points the fleet at the previous artifact id. It does not rebuild.

The upload API moves a slice of machines to a new id. The previous id is the rollback. A migration that runs as those machines start has already changed captions the old machines still read.

## Using a **canary**

A bad release hits a slice, and the rest keep the previous id. You pay for two versions at once. A row written by the new version must still be readable by the old one, or you cannot roll the slice back. A canary that shares a database migration with the whole fleet has already passed the point where the pointer move is a rollback. That case wants a feature flag.

## Tools

### Amazon

CodeDeploy canaries and ECS rolling deployments shift traffic or tasks in steps. Lambda aliases shift a weight between two versions. ALB listener weights do the same for two target groups. The previous task definition or Lambda version is the rollback pointer.

A weighted alias helps a small slice. It costs you a schema change that shipped in the same step. Split those.

For example, CodeDeploy, an ECS rolling deploy, or a Lambda alias moves a slice of the upload API. The previous version is the rollback. A migration that runs on startup has already changed rows the machines on the old id still read.

### Google Cloud

Cloud Deploy canary stages and Cloud Run traffic splitting send a percent to a new revision. GKE rolling updates replace pods. The previous revision is the rollback.

Traffic splitting helps because the slice is a number you can watch. It costs you a revision that migrates the database on startup. Then five percent of the traffic migrates the data for everyone.

For example, Cloud Run traffic splitting sends a percent of requests to the new revision. GKE rolling updates replace pods a few at a time. A response the new code writes has to make sense to the old code, because both are serving.

### Microsoft Azure

Container Apps revisions take a traffic percent. AKS rolling updates replace pods. App Service deployment slots swap a staged instance. The unswapped slot or the previous revision is the rollback.

A slot helps a warm-up before the swap. It costs you a slot that points at the same database and runs a migration on start. Warm the slot against a schema both versions understand.

For example, Container Apps sends a percent of traffic to the new revision. An App Service slot can warm up, then swap. A slot that migrates the shared database on start has already changed the rows the old slot still reads.

### Why a traffic shift is not a data rollback

CodeDeploy, ECS rolling updates, Lambda aliases, ALB weights, Cloud Deploy, Cloud Run traffic splitting, GKE and AKS rolling updates, Container Apps revisions, and App Service slots all move a slice and can point back at the previous id. That pointer is a rollback only while the old binary can still read the data. A migration that runs on startup of the new revision has already changed the rows for everyone, including the machines still on the old id.

You leave a canary-as-rollback when the schema moved. The next lesson, a feature flag, stops the new behavior without pretending the old binary can read the new rows. You stay on the canary when the change is code both versions can tolerate. Two versions will run at once. A response the new code writes must still make sense to the old code for the length of the rollout. People who ship the migration in the same step as the canary discover that "shift back to 0%" does not unmigrate the table.

Next: [Feature flag](feature-flag.md)
