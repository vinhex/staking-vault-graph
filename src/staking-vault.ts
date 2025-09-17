import { Bytes, log } from "@graphprotocol/graph-ts";
import {
  Staked as StakedEvent,
  UnstakeRequested as UnstakeRequestedEvent,
  Unstaked as UnstakedEvent,
  RequestCancelled as RequestCancelledEvent,
  RequestExecuted as RequestExecutedEvent,
  RewardsClaimed as RewardsClaimedEvent,
} from "../generated/StakingVault/StakingVault";
import {
  Request,
  Staked,
  Unstaked,
  RewardsClaimed,
  TransactionInfo,
} from "../generated/schema";

export function handleUnstakeRequested(event: UnstakeRequestedEvent): void {
  let requestId =
    "0x" + event.params.requestId.toHex().slice(2).padStart(64, "0");
  let entity = new Request(
    event.params.account.concat(Bytes.fromHexString(requestId))
  );

  entity.requestId = event.params.requestId;
  entity.user = event.params.account;
  entity.amount = event.params.amount;

  let transactionInfo = new TransactionInfo(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  transactionInfo.blockNumber = event.block.number;
  transactionInfo.blockTimestamp = event.block.timestamp;
  transactionInfo.transactionHash = event.transaction.hash;
  transactionInfo.save();

  entity.createdAt = event.block.timestamp;
  entity.updatedAt = event.block.timestamp;

  entity.createdInfo = transactionInfo.id;
  entity.updatedInfo = transactionInfo.id;
  entity.state = "PENDING";

  entity.save();
}

export function handleRequestCancelled(event: RequestCancelledEvent): void {
  let requestId =
    "0x" + event.params.requestId.toHex().slice(2).padStart(64, "0");
  let request = Request.load(
    event.params.account.concat(Bytes.fromHexString(requestId))
  );
  if (!request) {
    log.error("Request not found: {}", [event.params.requestId.toString()]);
    return;
  }

  let transactionInfo = new TransactionInfo(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  transactionInfo.blockNumber = event.block.number;
  transactionInfo.blockTimestamp = event.block.timestamp;
  transactionInfo.transactionHash = event.transaction.hash;
  transactionInfo.save();

  request.updatedAt = event.block.timestamp;
  request.updatedInfo = transactionInfo.id;
  request.state = "CANCELLED";

  request.save();
}

export function handleRequestExecuted(event: RequestExecutedEvent): void {
  let requestId =
    "0x" + event.params.requestId.toHex().slice(2).padStart(64, "0");
  let request = Request.load(
    event.params.account.concat(Bytes.fromHexString(requestId))
  );
  if (!request) {
    log.error("Request not found: {}", [event.params.requestId.toString()]);
    return;
  }

  let transactionInfo = new TransactionInfo(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  transactionInfo.blockNumber = event.block.number;
  transactionInfo.blockTimestamp = event.block.timestamp;
  transactionInfo.transactionHash = event.transaction.hash;
  transactionInfo.save();

  request.updatedAt = event.block.timestamp;
  request.updatedInfo = transactionInfo.id;
  request.state = "EXECUTED";

  request.save();
}

export function handleStaked(event: StakedEvent): void {
  let entity = new Staked(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.user = event.params.account;
  entity.amount = event.params.amount;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleUnstaked(event: UnstakedEvent): void {
  let entity = new Unstaked(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  );
  entity.user = event.params.account;
  entity.amount = event.params.amount;

  entity.blockNumber = event.block.number;
  entity.blockTimestamp = event.block.timestamp;
  entity.transactionHash = event.transaction.hash;

  entity.save();
}

export function handleRewardsClaimed(event: RewardsClaimedEvent): void {
  let entity = RewardsClaimed.load(event.params.account);
  if (!entity) {
    entity = new RewardsClaimed(event.params.account);
    entity.user = event.params.account;
    entity.amount = event.params.amount;
  } else {
    entity.amount = entity.amount.plus(event.params.amount);
  }
  entity.updatedAt = event.block.timestamp;
  entity.save();
}
