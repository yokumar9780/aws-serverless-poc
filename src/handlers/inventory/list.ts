import type { APIGatewayProxyEvent, APIGatewayProxyResult } from 'aws-lambda';
import { ScanCommand } from '@aws-sdk/lib-dynamodb';
import { docClient } from '../../shared/dynamo-client';
import { createLogger } from '../../shared/logger';
import { badRequest, serverError, success } from '../../shared/response';

const logger = createLogger('inventory-service');
const INVENTORY_TABLE = process.env.INVENTORY_TABLE_NAME!;

export async function handler(event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult> {
  const requestId = event.requestContext.requestId;
  logger.appendKeys({ requestId });
  const cursor = event.queryStringParameters?.cursor;
  let startKey: { productId: string } | undefined;
  if (cursor) {
    try {
      const parsed: unknown = JSON.parse(Buffer.from(cursor, 'base64url').toString('utf8'));
      if (!parsed || typeof parsed !== 'object' || !('productId' in parsed) ||
          typeof parsed.productId !== 'string' || !parsed.productId) {
        return badRequest('Invalid inventory cursor', requestId);
      }
      startKey = { productId: parsed.productId };
    } catch {
      return badRequest('Invalid inventory cursor', requestId);
    }
  }
  try {
    const result = await docClient.send(new ScanCommand({
      TableName: INVENTORY_TABLE,
      Limit: 100,
      ExclusiveStartKey: startKey,
    }));
    return success({
      items: result.Items ?? [],
      nextCursor: result.LastEvaluatedKey
        ? Buffer.from(JSON.stringify(result.LastEvaluatedKey)).toString('base64url')
        : null,
    });
  } catch (err) {
    logger.error('Failed to list inventory', err as Error);
    return serverError(undefined, requestId);
  }
}
