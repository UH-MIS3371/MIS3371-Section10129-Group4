# Burger Shot Rewards System — Backend Test Results

**Course:** MIS 3371 — Systems Analysis and Design  
**Project:** Burger Shot Restaurant Loyalty Rewards  
**Team:** Group 4  
**Test script:** `backend/test-backend.js`  
**Business logic:** `backend/backend.js`  
**Results source:** Team-provided `test results backend.txt` log

## Purpose

These tests verify the Burger Shot backend's business rules and input validation without relying on the frontend or the deployed AWS services. The script calls the exported `processReward()` and `calculateEarnedPoints()` functions directly.

The tests cover eligible rewards, insufficient points, missing or invalid inputs, official menu pricing, pickup dates, and earned-points calculations.

## How to Run the Tests

Install Node.js, download or clone the GitHub repository, and open a terminal in the project root. Run:

```bash
node backend/test-backend.js
```

The script prints `PASS` or `FAIL` for each case and shows a summary. It sets a nonzero process exit code if any test fails.

## Test Summary

| Measure | Recorded result |
| --- | ---: |
| Reward-processing tests | 15 |
| Earned-points calculation tests | 4 |
| Total tests | 19 |
| Passed | 19 |
| Failed | 0 |
| **Overall** | **19/19 tests passed** |

## Reward-Processing Test Cases

| # | Test case | Expected result | Recorded result | Outcome |
| --- | --- | --- | --- | --- |
| 1 | Valid cheeseburger | Approved; 40 points required | `PASS` | **PASS** |
| 2 | Valid hamburger | Approved; 30 points required | `PASS` | **PASS** |
| 3 | Valid fries | Approved; 20 points required | `PASS` | **PASS** |
| 4 | Valid soda | Approved; 20 points required | `PASS` | **PASS** |
| 5 | Valid shake | Approved; 30 points required | `PASS` | **PASS** |
| 6 | T-shirt needs 200 points | Rejected; exceeds 100-point demo balance | `PASS` | **PASS** |
| 7 | Missing email | Rejected | `PASS` | **PASS** |
| 8 | Invalid email | Rejected | `PASS` | **PASS** |
| 9 | Missing pickup date/time | Rejected | `PASS` | **PASS** |
| 10 | Pickup date/time in the past | Rejected | `PASS` | **PASS** |
| 11 | Invalid pickup format | Rejected | `PASS` | **PASS** |
| 12 | Unknown menu item | Rejected | `PASS` | **PASS** |
| 13 | Unknown reward category | Rejected | `PASS` | **PASS** |
| 14 | Missing comments/review | Rejected | `PASS` | **PASS** |
| 15 | Attempt to manipulate item price | Rejected | `PASS` | **PASS** |

### What These Results Mean

- **Valid items:** The backend approved the listed menu items and returned the expected point totals.
- **Insufficient points:** A T-shirt requires 200 points, which exceeds the demo balance of 100 points, so rejection was expected.
- **Required fields:** Missing email, pickup information, or comments caused the request to be rejected.
- **Input validation:** Invalid emails, pickup times, categories, and items were rejected.
- **Official prices:** A request attempting to override a server-defined menu price was rejected.

## Earned-Points Calculation Test Cases

The backend separately includes `calculateEarnedPoints()` for calculating points earned on purchases. The current demo does not credit these points to individual customer accounts.

| # | Purchase amount | Expected points earned | Recorded result | Outcome |
| --- | ---: | ---: | --- | --- |
| 16 | $1.00 | 1 | `PASS` | **PASS** |
| 17 | $10.00 | 10 | `PASS` | **PASS** |
| 18 | $100.00 | 100 | `PASS` | **PASS** |
| 19 | $15.50 | 15.5 | `PASS` | **PASS** |

The calculation follows the demonstrated earning rule of **1 point per $1 spent**. This is separate from the redemption rule, under which **1 point covers $0.10** of an eligible reward item's price.

## Test Design and Validation

The test script creates a valid base reward and modifies its fields to test different conditions. Future and past pickup timestamps are generated relative to the test run, so those cases do not depend on a fixed calendar date.

For reward tests, the script checks whether the returned `success` value matches the expected approval or rejection. For approved cases with an expected point total, it also checks the exact `pointsRequired` value.

For earned-points tests, it checks that the calculation succeeds and that `pointsEarned` equals the expected amount.

## Evidence and Limitations

- The results above reproduce the supplied `test results backend.txt` output; the tests were **not independently re-executed** when this document was prepared.
- The recorded output reports `PASS` for each case and `19/19 tests passed` overall. It does not print full returned objects or error-message strings for every case.
- For rejection cases, the script checks that the request was rejected; it does **not** compare the exact rejection message.
- These are **local backend unit tests**. They do not make HTTP requests or verify API Gateway, Lambda invocation, DynamoDB persistence, or frontend behavior. Those concerns are covered separately by API and integration testing.
- The test execution date and runtime version were not included in the supplied log.

## Conclusion

According to the team's recorded test output, **all 19 backend test cases passed**. The results support that Burger Shot's core reward-processing function validates customer information, enforces official menu prices, checks point eligibility, and calculates points as expected.

These local tests complement the separate `API_Test_Results.md` document, which records HTTP-level responses from the deployed API.
