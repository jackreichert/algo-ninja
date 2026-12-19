# Hints

## 1

Keep a list of buckets. Each bucket is a list of pairs. A hash of the key, modulo the number of buckets, picks the list.

## 2

Put scans that bucket. The same key replaces its value. A new key appends. Get, has, and delete scan the same bucket.

## 3

When the number of keys grows past about three quarters of the buckets, double the buckets and place every pair again. The hash uses the new length, so pairs move.
