import { log } from "@graphprotocol/graph-ts";
import {
  RequestCancelled as RequestCancelledEvent,
  RequestExecuted as RequestExecutedEvent,
  Staked as StakedEvent,
  UnstakeRequested as UnstakeRequestedEvent,
  Unstaked as UnstakedEvent,
} from "../generated/StakingVault/StakingVault";
import {
  Request,
  RequestCancelled,
  RequestExecuted,
  Staked,
  UnstakeRequested,
  Unstaked,
} from "../generated/schema";

export function handleRequestCancelled(event: RequestCancelledEvent): void {
  let entity = new RequestCancelled(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.user = event.params.user;
  entity.requestId = event.params.requestId;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();

  let request = Request.load(event.params.requestId.toString());
  if (!request) {
    log.error("Request not found: {}", [event.params.requestId.toString()]);
  } else {
    request.state = "CANCELLED";
    request.updatedAt = event.block.timestamp;
    request.save();
  }
}

export function handleRequestExecuted(event: RequestExecutedEvent): void {
  let entity = new RequestExecuted(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.user = event.params.user;
  entity.requestId = event.params.requestId;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();

  let request = Request.load(event.params.requestId.toString());
  if (!request) {
    log.error("Request not found: {}", [event.params.requestId.toString()]);
  } else {
    request.state = "EXECUTED";
    request.updatedAt = event.block.timestamp;
    request.save();
  }
}

export function handleStaked(event: StakedEvent): void {
  let entity = new Staked(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.user = event.params.user;
  entity.amount = event.params.amount;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleUnstakeRequested(event: UnstakeRequestedEvent): void {
  let entity = new UnstakeRequested(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.user = event.params.user;
  entity.requestId = event.params.requestId;
  entity.amount = event.params.amount;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();

  let request = new Request(event.params.requestId.toString());
  request.user = event.params.user;
  request.amount = event.params.amount;
  request.createdAt = event.block.timestamp;
  request.updatedAt = event.block.timestamp;
  request.state = "PENDING";
  request.save();
}

export function handleUnstaked(event: UnstakedEvent): void {
  let entity = new Unstaked(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.user = event.params.user;
  entity.amount = event.params.amount;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}
