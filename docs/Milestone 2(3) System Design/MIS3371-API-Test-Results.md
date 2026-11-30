# Burger Shot Rewards System — API Test Results

**Course:** MIS 3371 — Systems Analysis and Design  
**Project:** Burger Shot Restaurant Loyalty Rewards  
**Team:** Group 4  
**API tested:** `https://3ds4bq9hjb.execute-api.us-east-1.amazonaws.com/api/rewards`  
**Test results source:** Team-provided `test-results.txt` log

## Purpose

These tests check the deployed HTTP API, rather than only calling the `processReward()` function directly. The goal is to verify that the API returns the expected HTTP status code and message when valid and invalid reward requests are submitted.

The deployed application uses **API Gateway → AWS Lambda → shared backend logic**. Successful reward submissions are intended to be saved in DynamoDB.

## Test Summary

| Measure | Recorded result |
| --- | --- |
| HTTP API requests tested | 8 |
| Connection-failure tests | 1 |
| Total test cases | 9 |
| Passed | 9 |
| Failed | 0 |
| Reported outcome | **9/9 tests passed** |

The team's log records both the expected and actual status/message for each HTTP test. The connection-failure test has no HTTP status because the request did not establish a connection.

## Expected vs. Actual Results

| # | Test case | Expected status | Expected message/result | Actual status | Actual message/result | Outcome |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Valid cheeseburger | `200` | Reward is eligible. Full item price is covered. | `200` | Reward is eligible. Full item price is covered. | **PASS** |
| 2 | Valid soda | `200` | Reward is eligible. Full item price is covered. | `200` | Reward is eligible. Full item price is covered. | **PASS** |
| 3 | Invalid email | `400` | Enter a valid email address. | `400` | Enter a valid email address. | **PASS** |
| 4 | Past pickup time | `400` | Pickup date and time must be in the future. | `400` | Pickup date and time must be in the future. | **PASS** |
| 5 | Unknown menu item | `400` | Choose a valid menu item. | `400` | Choose a valid menu item. | **PASS** |
| 6 | Not enough points (T-shirt) | `400` | Not enough points. Need 200, have 100. | `400` | Not enough points. Need 200, have 100. | **PASS** |
| 7 | Missing comments | `400` | Comments / Review is required. | `400` | Comments / Review is required. | **PASS** |
| 8 | Price manipulation | `400` | Item price does not match the official menu. | `400` | Item price does not match the official menu. | **PASS** |
| 9 | Connection failure (service unreachable) | No HTTP response | Request fails with network error | No HTTP response | Request failed — `ECONNREFUSED` | **PASS** |

## What These Tests Verify

1. **Valid rewards are accepted.** A cheeseburger and a soda produced HTTP `200` responses with the expected approval message.
2. **Customer input is validated.** Invalid email addresses, past pickup times, unknown items, and missing comments were rejected with HTTP `400` responses.
3. **Point limits are enforced.** The $20 T-shirt requires 200 points, which is more than the fixed 100-point demonstration balance. The API rejected the request.
4. **Official menu pricing is enforced.** A request attempting to change the official item price was rejected.
5. **Network failures are detected.** A request to an unreachable service returned `ECONNREFUSED`, as expected for that test.

## Example API Request Format

The following is an **illustrative** valid request format for `POST /api/rewards`. The original test log does not include the exact request bodies sent during each test.

```http
POST /api/rewards
Content-Type: application/json
```

```json
{
  "customerId": "test@example.com",
  "pickupAt": "2027-12-15T18:30:00.000Z",
  "category": "meals",
  "rewardItem": "cheeseburger",
  "comments": "API testing",
  "receiptAttached": false
}
```

For the current menu, a cheeseburger costs $4.00 and requires 40 reward points. The backend determines official prices; the frontend does not need to submit an item price.

## Evidence and Limitations

- The results above reproduce the team's submitted `test-results.txt` output. They were **not independently re-executed** for this report.
- The provided log shows status codes, response messages, and pass/fail outcomes. It does **not** record the test execution date, the testing tool/script, full request bodies, response transaction IDs, or `persisted` values.
- Therefore, the two successful API tests demonstrate the recorded approval responses, but this particular log alone does not independently prove that each transaction was saved to DynamoDB.
- The `ECONNREFUSED` result demonstrates a connection failure to an unreachable service. The log does not specify the unavailable address or confirm the frontend's on-screen error message.
- Separate unit-level backend test output reports **19/19 tests passed** in `test results backend.txt`; those tests are not counted again in the nine API-level cases above.

## Conclusion

According to the recorded test output, **all nine API-level test cases passed**. Eight HTTP requests returned the expected status codes and messages, and one connection-failure test produced the expected network error.

These tests provide evidence that the deployed rewards API correctly accepts valid requests and rejects invalid or ineligible requests. They also supplement the existing backend unit tests by exercising the HTTP API interface.
