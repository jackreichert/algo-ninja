# Sample relay

## Clarifying answers

Success is provider acceptance. The caller retries once.

## Basic answer

A queue holds the request until a worker can send it. A bus can carry the same request instead.

## Decision review

Retry only the request that has no acceptance record.

## Principles

Name the owner of the retry.
