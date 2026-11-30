import type { APIGatewayProxyEvent } from 'aws-lambda';
import { ScanCommand } from '@aws-sdk/lib-dynamodb';
import { docClient } from '../../src/shared/dynamo-client';
import { handler } from '../../src/handlers/inventory/list';

jest.mock('../../src/shared/dynamo-client', () => ({ docClient: { send: jest.fn() } }));
jest.mock('../../src/shared/logger', () => ({
  createLogger: () => ({ appendKeys: jest.fn(), error: jest.fn() }),
}));

const send = docClient.send as jest.Mock;
const event = (cursor?: string) => ({
  requestContext: { requestId: 'request-1' },
  queryStringParameters: cursor ? { cursor } : null,
}) as APIGatewayProxyEvent;

describe('list inventory', () => {
  beforeEach(() => send.mockReset());

  it('returns a page and an opaque cursor', async () => {
    send.mockResolvedValue({ Items: [{ productId: 'a' }], LastEvaluatedKey: { productId: 'a' } });
    const response = await handler(event());
    const body = JSON.parse(response.body);
    expect(response.statusCode).toBe(200);
    expect(body.items).toEqual([{ productId: 'a' }]);
    expect(JSON.parse(Buffer.from(body.nextCursor, 'base64url').toString())).toEqual({ productId: 'a' });
    expect((send.mock.calls[0][0] as ScanCommand).input.Limit).toBe(100);
  });

  it('continues from the cursor and ends pagination', async () => {
    send.mockResolvedValue({ Items: [] });
    const cursor = Buffer.from(JSON.stringify({ productId: 'a' })).toString('base64url');
    const response = await handler(event(cursor));
    expect((send.mock.calls[0][0] as ScanCommand).input.ExclusiveStartKey).toEqual({ productId: 'a' });
    expect(JSON.parse(response.body)).toEqual({ items: [], nextCursor: null });
  });

  it('rejects invalid cursors without querying DynamoDB', async () => {
    const response = await handler(event('invalid'));
    expect(response.statusCode).toBe(400);
    expect(send).not.toHaveBeenCalled();
  });

  it('returns a server error on a database failure', async () => {
    send.mockRejectedValue(new Error('database unavailable'));
    expect((await handler(event()).then((response) => response.statusCode))).toBe(500);
  });
});
