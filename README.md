1. Update abi in `abis/`
2. Update addresses in `networks.json`
3. Update `schema.graphql` if necessary
4. Update `subgraph.yaml` if necessary
5. Run `graph codegen`
6. Update `src/*.ts` if necessary
7. Run `graph build --network <network_name>`
8. Run `goldsky subgraph deploy <name>/<version>`
9. Publish `goldsky subgraph tag create <name>/<version> --tag prod`
