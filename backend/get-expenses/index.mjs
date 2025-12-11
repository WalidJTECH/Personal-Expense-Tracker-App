import { DynamoDBClient, QueryCommand } from "@aws-sdk/client-dynamodb";
import { unmarshall } from "@aws-sdk/util-dynamodb";

const client = new DynamoDBClient({ region: "us-east-2" });
const TABLE_NAME = process.env.TABLE_NAME;

export const handler = async () => {
  try {
    const userId = "test-user-123";

    const res = await client.send(
      new QueryCommand({
        TableName: TABLE_NAME,
        KeyConditionExpression: "userId = :id",
        ExpressionAttributeValues: {
          ":id": { S: userId },
        },
      })
    );

    const expenses = res.Items.map(item => unmarshall(item));

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: "Expenses fetched successfully",
        expenses,
      }),
    };
  } catch (e) {
    return { statusCode: 500, body: JSON.stringify({ message: "Server error", error: e.message }) };
  }
};
