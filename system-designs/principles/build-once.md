# Build once

[All principles](../principles.md)

The binary you tested is the binary you ship. Rebuilding per region creates a second **artifact** you did not test. Build, release, and run are separate stages. The code-deployment system stores the artifact by hash and points every machine at that id.

You tested one image of the upload API. Every region runs that image. A build that happens again in the second region is a second artifact, and it is not the one you tested.

## Using one artifact

Every region runs the bytes you tested, and a rollback points at an id you already ran. You pay for a registry and for a build that does not bake in the region. Configuration, the feature flag, and the database name arrive at run time. An image that contains production secrets or one region's endpoint is a different artifact the moment you rebuild it for the other region.

## Tools

### Amazon

ECR stores the image by digest. S3 stores a zip or a Lambda artifact by version. CodeBuild runs the build once. CodeDeploy, ECS, and Lambda aliases point a stage at that digest. A second build in the other region, from a moving branch, breaks the rule.

A digest helps because the pointer is the bytes. It costs you a tag named `latest` that moves. Deploy the digest.

For example, the image you tested is the ECR digest, and the other region runs that digest. A CodeBuild in the second region, from a moving branch, produces a second artifact. Deploy the digest.

### Google Cloud

Artifact Registry stores the image. Cloud Build builds it once. Cloud Deploy or Cloud Run pins a revision to that image. A Cloud Run service that builds from source on each region is a second build.

A revision helps the rollback be a pointer move. It costs you a floating tag. Pin the digest in the release.

For example, Cloud Build builds the image once, and Cloud Run pins the revision to that digest. A service that builds from source in each region is a second build. The rollback is then no longer the bytes you tested.

### Microsoft Azure

Azure Container Registry stores the image. Azure Pipelines or GitHub Actions builds it once. Container Apps, AKS, and App Service deploy that digest. Azure Artifacts stores a package the same way.

A registry replication copies the same digest to another region. That keeps the rule. A pipeline that rebuilds in the second region does not.

For example, one pipeline pushes the digest to Container Registry. Container Apps and AKS deploy that digest. A pipeline that rebuilds in the second region breaks the rule. The pointer is the digest, because a floating tag moves.

### Why a second region's pipeline is a second artifact

ECR, Artifact Registry, and Azure Container Registry store an image by digest. S3 and Lambda versions, Cloud Run revisions, and Azure Artifacts do the same for a zip or a package. CodeBuild, Cloud Build, and one pipeline build it once. You leave a per-region rebuild when the other region's binary was never the one you tested. Replication of the same digest is the move that keeps the rule. A pipeline that checks out a moving branch and builds again does not.

`latest` is how the rule dies after you set the registry up correctly. Deploy the digest. Bake the region's endpoint or a secret into the image and you will rebuild per region to change it. Configuration arrives at run time. People move from "build on the server at startup" (a Cloud Run source deploy, an App Service build in place) to a pinned digest after two regions disagree about what is running. The rollback is then a pointer to an id you already ran, which the next lesson depends on.

Next: [Canary and rolling deploy](canary.md)
