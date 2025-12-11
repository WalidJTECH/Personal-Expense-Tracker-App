Personal Expense Tracker — Serverless Web Application
Overview

This project is a fully serverless Personal Expense Tracker built with several AWS services.
It allows users to add, view, edit, and delete their expenses through a simple web interface hosted on Amazon S3.

The backend is completely serverless and uses AWS Lambda, API Gateway, and DynamoDB to handle all CRUD operations without managing any servers.

Architecture
AWS Services Used
Service	Purpose
Lambda	Runs backend logic for all CRUD operations
API Gateway	Acts as the REST API entry point
DynamoDB	Stores expense records in a NoSQL table
S3	Hosts the frontend HTML website
IAM	Controls permissions for secure access
CloudWatch	Provides logging and monitoring for debugging
Features

 Expense Management

Users can:

Add new expenses

View their list of expenses

Edit existing expenses

Delete expenses

 Backend Endpoints (AWS Lambda)

The application exposes four API endpoints:

GET /expenses – Retrieve all expenses

POST /expenses – Create a new expense

PUT /expenses – Update an existing expense

DELETE /expenses – Remove an expense

 Frontend

Built with simple HTML, CSS, and JavaScript

Communicates with the backend using fetch() calls

Hosted as a static website in Amazon S3

Project Structure
backend/
  create-expense/
  get-expenses/
  update-expense/
  delete-expense/

frontend/
  index.html

README.md

How to Deploy
Backend

Create a DynamoDB table with:

Partition key: userId

Sort key: expenseId

Create four Lambda functions and upload the respective code.

Add this environment variable to each Lambda:

TABLE_NAME = your-table-name


Attach the required permissions:

AmazonDynamoDBFullAccess


Create an API Gateway REST API and connect each method (GET, POST, PUT, DELETE) to the correct Lambda function.

Enable CORS.

Deploy the API.

Frontend

Upload index.html to an S3 bucket.

Turn on static website hosting.

Allow public read access.

Update the API_BASE_URL in the HTML file to point to your API Gateway URL.

Testing

All Lambda functions were tested using:

API Gateway’s “Test” feature

CloudWatch logs for debugging

The live S3-hosted website