import assert from "node:assert/strict";
import test from "node:test";
import {
  allowedCanonicalBatchNames,
  getCanonicalPaidEnrollmentBatch,
  isCanonicalPaidEnrollmentBatch,
} from "../src/lib/paidEnrollmentBatchMapping";
import {
  freeRegistrationCourses,
  isValidStudentRegistrationCourse,
  isVidwanPackageId,
  vidwanPackages,
  vidwanPaymentOptions,
} from "../src/lib/studentRegistration";

test("PGT routes to Pandey and recognizes only the renamed canonical batch", () => {
  assert.deepEqual(getCanonicalPaidEnrollmentBatch("PGT"), {
    courseName: "PGT",
    batchName: "PGT-Pandey-A",
    facultyName: "Dr Prem Shankar Pandey",
  });
  assert.equal(getCanonicalPaidEnrollmentBatch(" pgt ")?.batchName, "PGT-Pandey-A");
  assert.equal(isCanonicalPaidEnrollmentBatch({
    courseName: "PGT", batchName: "PGT-Pandey-A",
  }), true);
  assert.equal(isCanonicalPaidEnrollmentBatch({
    courseName: "PGT", batchName: "PGT-Sadhana-A",
  }), false);
  assert.ok(allowedCanonicalBatchNames.includes("PGT-Pandey-A"));
  assert.ok(!allowedCanonicalBatchNames.includes("PGT-Sadhana-A"));
});

test("TGT remains assigned to Sadhana and combined PGT + TGT is assigned to Pandey", () => {
  assert.equal(getCanonicalPaidEnrollmentBatch("TGT")?.batchName, "TGT-Sadhana-A");
  assert.equal(getCanonicalPaidEnrollmentBatch("TGT")?.facultyName, "Ms. Sadhana");
  assert.equal(getCanonicalPaidEnrollmentBatch("PGT + TGT")?.batchName, "PGT-TGT-Sadhana-A");
  assert.equal(
    getCanonicalPaidEnrollmentBatch("PGT + TGT")?.facultyName,
    "Dr Prem Shankar Pandey",
  );
});

test("Vidwan paid registration uses the Vidwan batch assigned to Dr Prem Shankar Pandey", () => {
  assert.deepEqual(getCanonicalPaidEnrollmentBatch("Vidwan Batch"), {
    courseName: "Vidwan Batch",
    batchName: "courses-vidwan",
    facultyName: "Dr Prem Shankar Pandey",
  });
  assert.equal(isCanonicalPaidEnrollmentBatch({
    courseName: "Vidwan Batch", batchName: "courses-vidwan",
  }), true);
  assert.ok(allowedCanonicalBatchNames.includes("courses-vidwan"));
});

test("Vidwan paid registration exposes the published packages without adding it to free registration", () => {
  assert.equal(isValidStudentRegistrationCourse("Vidwan Batch"), true);
  assert.equal(freeRegistrationCourses.includes("Vidwan Batch"), false);
  assert.deepEqual(
    vidwanPackages.map(({ id, totalAmount, instalments }) => ({
      id,
      totalAmount,
      instalments: instalments?.map(({ amount }) => amount),
    })),
    [
      { id: "foundation", totalAmount: 11995, instalments: [6495, 6495] },
      { id: "target", totalAmount: 8995, instalments: [4995, 4995] },
      { id: "abhyas", totalAmount: 4495, instalments: undefined },
    ],
  );
  assert.equal(isVidwanPackageId("foundation"), true);
  assert.equal(isVidwanPackageId("unknown"), false);
  assert.deepEqual(
    vidwanPaymentOptions.map(({ packageId, paymentTenure, amount }) => [
      packageId,
      paymentTenure,
      amount,
    ]),
    [
      ["foundation", "full", 11995],
      ["foundation", "instalment", 6495],
      ["target", "full", 8995],
      ["target", "instalment", 4995],
      ["abhyas", "full", 4495],
    ],
  );
});
