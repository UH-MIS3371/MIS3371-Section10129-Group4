"use strict";

// MIS 3371 - Burger Shot API Tests
// Sends real requests to the deployed AWS API Gateway.
// Run from the project root (Node 18 or newer):
// node backend/test-api.js
//
// Note: the two valid requests save two real test
// transactions in DynamoDB.

// =====================================================
// API ADDRESS
// =====================================================

const API_URL =
    "https://3ds4bq9hjb.execute-api.us-east-1.amazonaws.com/api/rewards";

// =====================================================
// TEST INFORMATION
// =====================================================

// Generate future and past pickup times automatically.
const future = new Date(Date.now() + 60 * 60 * 1000).toISOString();
const past = new Date(Date.now() - 60 * 60 * 1000).toISOString();

const good = {
    customerId: "customer@example.com",
    pickupAt: future,
    category: "meals",
    rewardItem: "cheeseburger",
    comments: "Great burgers!",
    receiptAttached: true
};

// =====================================================
// REQUEST TEST CASES
// =====================================================

const cases = [

    {
        name: "Valid cheeseburger",
        body: { ...good },
        status: 200,
        message: "Reward is eligible. Full item price is covered."
    },

    {
        name: "Valid soda",
        body: {
            ...good,
            category: "drink",
            rewardItem: "soda"
        },
        status: 200,
        message: "Reward is eligible. Full item price is covered."
    },

    {
        name: "Invalid email",
        body: {
            ...good,
            customerId: "not-an-email"
        },
        status: 400,
        message: "Enter a valid email address."
    },

    {
        name: "Past pickup",
        body: {
            ...good,
            pickupAt: past
        },
        status: 400,
        message: "Pickup date and time must be in the future."
    },

    {
        name: "Unknown item",
        body: {
            ...good,
            rewardItem: "pizza"
        },
        status: 400,
        message: "Choose a valid menu item."
    },

    {
        name: "Not enough points (T-shirt)",
        body: {
            ...good,
            category: "merch",
            rewardItem: "tshirt"
        },
        status: 400,
        message: "Not enough points. Need 200, have 100."
    },

    {
        name: "Missing comments",
        body: {
            ...good,
            comments: ""
        },
        status: 400,
        message: "Comments / Review is required."
    },

    {
        name: "Price manipulation",
        body: {
            ...good,
            itemPrice: 0.01
        },
        status: 400,
        message: "Item price does not match the official menu."
    }
];

// =====================================================
// SEND A REQUEST
// =====================================================

async function send(url, body) {

    const response = await fetch(url, {
        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(body)
    });

    const data = await response.json();

    return {
        status: response.status,
        message: data.message
    };
}

// =====================================================
// RUN TESTS
// =====================================================

async function main() {

    let passed = 0;
    let total = 0;

    console.log(`API tests against ${API_URL}\n`);

    for (const test of cases) {

        let actual;

        try {
            actual = await send(API_URL, test.body);

        } catch (error) {
            actual = {
                status: "no response",
                message: error.message
            };
        }

        const good =
            actual.status === test.status &&
            actual.message === test.message;

        passed += Number(good);
        total += 1;

        console.log(`${good ? "PASS" : "FAIL"} | ${test.name}`);
        console.log(`     expected: ${test.status} - ${test.message}`);
        console.log(`     actual:   ${actual.status} - ${actual.message}`);
    }

    // Connection failure: nothing is listening on this port.
    let failed = false;
    let failMessage = "";

    try {
        await send("http://localhost:59999/api/rewards", good);

    } catch (error) {
        failed = true;
        failMessage = error.cause?.code || error.message;
    }

    passed += Number(failed);
    total += 1;

    console.log(
        `${failed ? "PASS" : "FAIL"} | Connection failure (service unreachable)`
    );
    console.log("     expected: request fails - network error");
    console.log(
        `     actual:   ${failed ? "request failed" : "got a response"} - ${failMessage}`
    );

    console.log(`\n${passed}/${total} tests passed.`);

    if (passed !== total) {
        process.exitCode = 1;
    }
}

main();
