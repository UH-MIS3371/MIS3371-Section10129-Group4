# mis3371-loyalty-rewards-system

SYSTEM NAME: Burger Shot Restaurant Loyalty Rewards

TEAM MEMBERS:
Clyde Orehuela
Satya Dwiputranto
Mackenzie Williams
Evan Flett
Hailey Do
Andrea Esparza

The Burger Shot Rewards System allows customers to redeem loyalty points for selected restaurant items. Customers enter their email, choose a reward category and menu item, select a future pickup date and time, and submit their request.

The system automatically determines the item's official price and calculates the required reward points. If the customer has enough demo points and all information is valid, the transaction is saved in DynamoDB.

Customers receive a confirmation number and can use the View Reward Status feature to retrieve their saved transaction.

The application uses HTML, CSS, JavaScript, AWS Amplify, API Gateway, AWS Lambda, and DynamoDB.

Current limitations: The system uses a fixed demo balance of 100 points. It does not deduct points from actual customer accounts or notify restaurant employees about pickup requests.

HOW TO RUN:
Requires Node.js 18 or newer. From the project root:
node backend/test-backend.js (tests the reward rules)
node backend/test-api.js (sends 8 requests and 1 connection-failure test to the deployed AWS API)

The deployed website uses AWS API Gateway, AWS Lambda, and DynamoDB. Both the website and Lambda reuse the rules in backend/backend.js.

REQUEST / RESPONSE:
POST [API URL]/api/rewards sends JSON with customerId (email), pickupAt (future UTC timestamp such as 2026-12-01T18:30:00.000Z), category (meals, drink, or merch), rewardItem (such as cheeseburger), comments (required), and receiptAttached (true or false, saved but not verified). The browser does not send a price. Prices come from the official menu in backend.js.

Success (200): success true, persisted true, transactionId (RWD-<uuid>), submittedAt, itemName, itemPrice, pointsRequired, finalPrice, remainingPointsIfRedeemed, and a message.
Rejected (400): success false, persisted false, and a message explaining the rule that was not met.
Server error (500): success false, persisted false, and a message.

GET [API URL]/api/rewards/[transactionId] returns the saved transaction (200), or a message with 400 (no ID) or 404 (not found).

API TEST RESULTS:
Run on: [date]   Run by: [name]
1. Valid cheeseburger - expected 200, eligible - actual: [fill in]
2. Valid soda - expected 200, eligible - actual: [fill in]
3. Invalid email - expected 400, Enter a valid email address. - actual: [fill in]
4. Past pickup - expected 400, Pickup date and time must be in the future. - actual: [fill in]
5. Unknown item - expected 400, Choose a valid menu item. - actual: [fill in]
6. T-shirt (200 points) - expected 400, Not enough points. Need 200, have 100. - actual: [fill in]
7. Missing comments - expected 400, Comments / Review is required. - actual: [fill in]
8. Price manipulation - expected 400, Item price does not match the official menu. - actual: [fill in]
9. Service unreachable - expected request fails - actual: [fill in]
Full output is saved in test-results.txt.
