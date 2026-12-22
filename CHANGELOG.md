## 0.1.2

- Updated to the latest API spec
- Add action invokes for resources
  - This allowed removing previously excluded endpoint paths.

## 0.1.0, 0.1.1

This version contains breaking changes.

- Updated to the latest API spec from https://github.com/digitalocean/openapi.
  - There is a daily workflow that will automatically pull the latest API spec and regen SDKs for it.
  - :warning: Some API endpoints are excluded either because they are not a good fit for the resource model or they don't support the JSON mime type.
- :warning: The import path for the Go SDK has changed to `github.com/cloudy-sky-software/pulumi-digitalocean-native/sdk/go/digitalocean`.

## 0.0.7, 0.0.8

Remove unnecessary envelope properties from `get*` and `list*` functions.

## 0.0.6

Upgrade pulumi-provider-framework to fix a bug with validating response codes for DELETE calls.

## 0.0.4-0.0.5

Fix Postgres resource name.

## 0.0.1-0.0.3

Initial release
