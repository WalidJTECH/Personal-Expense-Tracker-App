import { DynamoDBClient, PutItemCommand } from "@aws-sdk/client-dynamodb";
import { marshall } from "@aws-sdk/util-dynamodb";
import { v4 as uuidv4 } from "uuid";

const client = new DynamoDBClient({ region: "us-east-2" });
const TABLE_NAME = process.env.TABLE_NAME;

export const handler = async (event) => {
  try {
    const body = JSON.parse(event.body || "{}");
    const { amount, date, category, description } = body;

    if (!amount || !date || !category) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: "amount, date, and category are required" }),
      };
    }

    const expenseId = uuidv4();
    const item = {
      userId: "test-user-123",
      expenseId,
      amount,
      date,
      category,
      description: description || "",
      createdAt: new Date().toISOString(),
    };

    await client.send(
      new PutItemCommand({
        TableName: TABLE_NAME,
        Item: marshall(item),
      })
    );

    return {
      statusCode: 201,
      body: JSON.stringify({ message: "Expense created successfully", item }),
    };
  } catch (e) {
    return { statusCode: 500, body: JSON.stringify({ message: "Server error", error: e.message }) };
  }
};
