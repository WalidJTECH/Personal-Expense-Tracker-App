import { DynamoDBClient, UpdateItemCommand } from "@aws-sdk/client-dynamodb";
import { marshall } from "@aws-sdk/util-dynamodb";

const client = new DynamoDBClient({ region: "us-east-2" });
const TABLE_NAME = process.env.TABLE_NAME;

export const handler = async (event) => {
  try {
    const body = JSON.parse(event.body || "{}");
    const { expenseId, amount, date, category, description } = body;

    if (!expenseId || !amount || !date || !category) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: "expenseId, amount, date, and category are required",
        }),
      };
    }

    const userId = "test-user-123";

    const updateExpression = `
      SET amount = :amount,
          date = :date,
          category = :category,
          description = :description
    `;

    const expressionValues = marshall({
      ":amount": amount,
      ":date": date,
      ":category": category,
      ":description": description || "",
    });

    await client.send(
      new UpdateItemCommand({
        TableName: TABLE_NAME,
        Key: marshall({ userId, expenseId }),
        UpdateExpression: updateExpression,
        ExpressionAttributeValues: expressionValues,
      })
    );

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: "Expense updated successfully",
        expense: {
          userId,
          expenseId,
          amount,
          date,
          category,
          description,
        },
      }),
    };
  } catch (e) {
    return { statusCode: 500, body: JSON.stringify({ message: "Server error", error: e.message }) };
  }
};
