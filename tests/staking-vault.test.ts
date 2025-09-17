import {
  assert,
  describe,
  test,
  clearStore,
  beforeAll,
  afterAll,
} from "matchstick-as/assembly/index";
import { Address, BigInt, Bytes, log } from "@graphprotocol/graph-ts";
// import { Approval } from "../generated/schema";
import { Approval as ApprovalEvent } from "../generated/StakingVault/StakingVault";
// import { handleApproval } from "../src/staking-vault";
import {
  createApprovalEvent,
  createRequestCancelledEvent,
  createRequestExecutedEvent,
  createUnstakeRequestedEvent,
} from "./staking-vault-utils";
import {
  handleRequestCancelled,
  handleRequestExecuted,
  handleUnstakeRequested,
} from "../src/staking-vault";

// Tests structure (matchstick-as >=0.5.0)
// https://thegraph.com/docs/en/developer/matchstick/#tests-structure-0-5-0

describe("Describe entity assertions", () => {
  // beforeAll(() => {
  //   let owner = Address.fromString(
  //     "0x0000000000000000000000000000000000000001"
  //   );
  //   let spender = Address.fromString(
  //     "0x0000000000000000000000000000000000000001"
  //   );
  //   let value = BigInt.fromI32(234);
  //   let newApprovalEvent = createApprovalEvent(owner, spender, value);
  //   handleApproval(newApprovalEvent);
  // });

  // afterAll(() => {
  //   clearStore();
  // });

  // // For more test scenarios, see:
  // // https://thegraph.com/docs/en/developer/matchstick/#write-a-unit-test

  // test("Approval created and stored", () => {
  //   assert.entityCount("Approval", 1);

  //   // 0xa16081f360e3847006db660bae1c6d1b2e17ec2a is the default address used in newMockEvent() function
  //   assert.fieldEquals(
  //     "Approval",
  //     "0xa16081f360e3847006db660bae1c6d1b2e17ec2a-1",
  //     "owner",
  //     "0x0000000000000000000000000000000000000001"
  //   );
  //   assert.fieldEquals(
  //     "Approval",
  //     "0xa16081f360e3847006db660bae1c6d1b2e17ec2a-1",
  //     "spender",
  //     "0x0000000000000000000000000000000000000001"
  //   );
  //   assert.fieldEquals(
  //     "Approval",
  //     "0xa16081f360e3847006db660bae1c6d1b2e17ec2a-1",
  //     "value",
  //     "234"
  //   );

  //   // More assert options:
  //   // https://thegraph.com/docs/en/developer/matchstick/#asserts
  // });

  describe("Request event", () => {
    test("UnstakeRequested event created and stored", () => {
      const requestId = BigInt.fromI32(2);
      const user = Address.fromString(
        "0x000000000000000000000000000000000000abcd"
      );
      const amount = BigInt.fromI32(54321);
      const newUnstakeRequestedEvent = createUnstakeRequestedEvent(
        user,
        requestId,
        amount
      );
      newUnstakeRequestedEvent.block.number = BigInt.fromI32(5);
      newUnstakeRequestedEvent.block.timestamp = BigInt.fromI32(720);
      newUnstakeRequestedEvent.transaction.hash = Bytes.fromHexString(
        "0x36f33f2f105c13dc853ac65267bcc8eaf70855c4b45c66b0237047f9eb529adb"
      );
      handleUnstakeRequested(newUnstakeRequestedEvent);

      assert.entityCount("Request", 1);

      assert.fieldEquals(
        "Request",
        "0x000000000000000000000000000000000000abcd0000000000000000000000000000000000000000000000000000000000000002",
        "user",
        "0x000000000000000000000000000000000000abcd"
      );
      assert.fieldEquals(
        "Request",
        "0x000000000000000000000000000000000000abcd0000000000000000000000000000000000000000000000000000000000000002",
        "amount",
        "54321"
      );
      assert.fieldEquals(
        "Request",
        "0x000000000000000000000000000000000000abcd0000000000000000000000000000000000000000000000000000000000000002",
        "requestId",
        "2"
      );
      assert.fieldEquals(
        "Request",
        "0x000000000000000000000000000000000000abcd0000000000000000000000000000000000000000000000000000000000000002",
        "state",
        "PENDING"
      );
      assert.fieldEquals(
        "Request",
        "0x000000000000000000000000000000000000abcd0000000000000000000000000000000000000000000000000000000000000002",
        "createdAt",
        "720"
      );
      assert.fieldEquals(
        "Request",
        "0x000000000000000000000000000000000000abcd0000000000000000000000000000000000000000000000000000000000000002",
        "updatedAt",
        "720"
      );
      assert.entityCount("TransactionInfo", 1);

      assert.fieldEquals(
        "Request",
        "0x000000000000000000000000000000000000abcd0000000000000000000000000000000000000000000000000000000000000002",
        "createdInfo",
        "0x36f33f2f105c13dc853ac65267bcc8eaf70855c4b45c66b0237047f9eb529adb01000000"
      );
      assert.fieldEquals(
        "Request",
        "0x000000000000000000000000000000000000abcd0000000000000000000000000000000000000000000000000000000000000002",
        "updatedInfo",
        "0x36f33f2f105c13dc853ac65267bcc8eaf70855c4b45c66b0237047f9eb529adb01000000"
      );

      assert.fieldEquals(
        "TransactionInfo",
        "0x36f33f2f105c13dc853ac65267bcc8eaf70855c4b45c66b0237047f9eb529adb01000000",
        "blockNumber",
        "5"
      );
      assert.fieldEquals(
        "TransactionInfo",
        "0x36f33f2f105c13dc853ac65267bcc8eaf70855c4b45c66b0237047f9eb529adb01000000",
        "blockTimestamp",
        "720"
      );
      assert.fieldEquals(
        "TransactionInfo",
        "0x36f33f2f105c13dc853ac65267bcc8eaf70855c4b45c66b0237047f9eb529adb01000000",
        "transactionHash",
        "0x36f33f2f105c13dc853ac65267bcc8eaf70855c4b45c66b0237047f9eb529adb"
      );
    });

    test("Executed request", () => {
      const requestId = BigInt.fromI32(2);
      const user = Address.fromString(
        "0x000000000000000000000000000000000000abcd"
      );
      const amount = BigInt.fromI32(54321);
      const newUnstakeRequestedEvent = createUnstakeRequestedEvent(
        user,
        requestId,
        amount
      );
      newUnstakeRequestedEvent.block.number = BigInt.fromI32(5);
      newUnstakeRequestedEvent.block.timestamp = BigInt.fromI32(720);
      newUnstakeRequestedEvent.transaction.hash = Bytes.fromHexString(
        "0x36f33f2f105c13dc853ac65267bcc8eaf70855c4b45c66b0237047f9eb529adb"
      );
      handleUnstakeRequested(newUnstakeRequestedEvent);

      const executedEvent = createRequestExecutedEvent(user, requestId);
      executedEvent.block.number = BigInt.fromI32(6);
      executedEvent.block.timestamp = BigInt.fromI32(721);
      executedEvent.transaction.hash = Bytes.fromHexString(
        "0x36f33f2f105c13dc853ac65267bcc8eaf70855c4b45c66b0237047f9eb529adc"
      );
      handleRequestExecuted(executedEvent);

      assert.entityCount("Request", 1);

      assert.fieldEquals(
        "Request",
        "0x000000000000000000000000000000000000abcd0000000000000000000000000000000000000000000000000000000000000002",
        "user",
        "0x000000000000000000000000000000000000abcd"
      );
      assert.fieldEquals(
        "Request",
        "0x000000000000000000000000000000000000abcd0000000000000000000000000000000000000000000000000000000000000002",
        "amount",
        "54321"
      );
      assert.fieldEquals(
        "Request",
        "0x000000000000000000000000000000000000abcd0000000000000000000000000000000000000000000000000000000000000002",
        "requestId",
        "2"
      );
      assert.fieldEquals(
        "Request",
        "0x000000000000000000000000000000000000abcd0000000000000000000000000000000000000000000000000000000000000002",
        "createdAt",
        "720"
      );

      assert.fieldEquals(
        "Request",
        "0x000000000000000000000000000000000000abcd0000000000000000000000000000000000000000000000000000000000000002",
        "state",
        "EXECUTED"
      );
      assert.fieldEquals(
        "Request",
        "0x000000000000000000000000000000000000abcd0000000000000000000000000000000000000000000000000000000000000002",
        "updatedAt",
        "721"
      );
      assert.fieldEquals(
        "Request",
        "0x000000000000000000000000000000000000abcd0000000000000000000000000000000000000000000000000000000000000002",
        "updatedInfo",
        "0x36f33f2f105c13dc853ac65267bcc8eaf70855c4b45c66b0237047f9eb529adc01000000"
      );
    });

    test("Cancelled request", () => {
      const requestId = BigInt.fromI32(2);
      const user = Address.fromString(
        "0x000000000000000000000000000000000000abcd"
      );
      const amount = BigInt.fromI32(54321);
      const newUnstakeRequestedEvent = createUnstakeRequestedEvent(
        user,
        requestId,
        amount
      );
      newUnstakeRequestedEvent.block.number = BigInt.fromI32(5);
      newUnstakeRequestedEvent.block.timestamp = BigInt.fromI32(720);
      newUnstakeRequestedEvent.transaction.hash = Bytes.fromHexString(
        "0x36f33f2f105c13dc853ac65267bcc8eaf70855c4b45c66b0237047f9eb529adb"
      );
      handleUnstakeRequested(newUnstakeRequestedEvent);

      const cancelledEvent = createRequestCancelledEvent(user, requestId);
      cancelledEvent.block.number = BigInt.fromI32(6);
      cancelledEvent.block.timestamp = BigInt.fromI32(721);
      cancelledEvent.transaction.hash = Bytes.fromHexString(
        "0x36f33f2f105c13dc853ac65267bcc8eaf70855c4b45c66b0237047f9eb529adc"
      );
      handleRequestCancelled(cancelledEvent);

      assert.entityCount("Request", 1);

      assert.fieldEquals(
        "Request",
        "0x000000000000000000000000000000000000abcd0000000000000000000000000000000000000000000000000000000000000002",
        "user",
        "0x000000000000000000000000000000000000abcd"
      );
      assert.fieldEquals(
        "Request",
        "0x000000000000000000000000000000000000abcd0000000000000000000000000000000000000000000000000000000000000002",
        "amount",
        "54321"
      );
      assert.fieldEquals(
        "Request",
        "0x000000000000000000000000000000000000abcd0000000000000000000000000000000000000000000000000000000000000002",
        "requestId",
        "2"
      );
      assert.fieldEquals(
        "Request",
        "0x000000000000000000000000000000000000abcd0000000000000000000000000000000000000000000000000000000000000002",
        "createdAt",
        "720"
      );

      assert.fieldEquals(
        "Request",
        "0x000000000000000000000000000000000000abcd0000000000000000000000000000000000000000000000000000000000000002",
        "state",
        "CANCELLED"
      );
      assert.fieldEquals(
        "Request",
        "0x000000000000000000000000000000000000abcd0000000000000000000000000000000000000000000000000000000000000002",
        "updatedAt",
        "721"
      );
      assert.fieldEquals(
        "Request",
        "0x000000000000000000000000000000000000abcd0000000000000000000000000000000000000000000000000000000000000002",
        "updatedInfo",
        "0x36f33f2f105c13dc853ac65267bcc8eaf70855c4b45c66b0237047f9eb529adc01000000"
      );
    });
  });
});
