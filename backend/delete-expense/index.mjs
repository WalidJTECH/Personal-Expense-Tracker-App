import { DynamoDBClient, DeleteItemCommand } from "@aws-sdk/client-dynamodb";
import { marshall } from "@aws-sdk/util-dynamodb";

const client = new DynamoDBClient({ region: "us-east-2" });
const TABLE_NAME = process.env.TABLE_NAME;

export const handler = async (event) => {
  try {
    const body = JSON.parse(event.body || "{}");
    const { expenseId } = body;

    if (!expenseId) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "expenseId is required" }),
      };
    }

    const userId = "test-user-123";

    await client.send(
      new DeleteItemCommand({
        TableName: TABLE_NAME,
        Key: marshall({ userId, expenseId }),
      })
    );

    return {
      statusCode: 200,
      body: JSON.stringify({ message: "Expense deleted successfully" }),
    };
  } catch (e) {
    return { statusCode: 500, body: JSON.stringify({ message: "Server error", error: e.message }) };
  }
};
