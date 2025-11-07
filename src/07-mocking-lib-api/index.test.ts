import axios from 'axios';
import { throttledGetDataFromApi } from './index';
jest.mock('axios');
jest.mock('lodash', () => ({
  throttle: <T extends (...args: unknown[]) => unknown>(fn: T): T => fn,
}));

describe('throttledGetDataFromApi', () => {
  const mockCreate = jest.fn();
  const mockGet = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    (axios.create as jest.Mock).mockImplementation((config) => {
      mockCreate(config);
      return { get: mockGet };
    });
  });
  test('should create instance with provided base url', async () => {
    mockGet.mockResolvedValue({ data: { foo: 'bar' } });

    await throttledGetDataFromApi('/posts/1');

    expect(mockCreate).toHaveBeenCalledWith({
      baseURL: 'https://jsonplaceholder.typicode.com',
    });
  });

  test('should perform request to correct provided url', async () => {
    mockGet.mockResolvedValue({ data: { foo: 'bar' } });

    await throttledGetDataFromApi('/todos/5');

    expect(mockGet).toHaveBeenCalledWith('/todos/5');
  });

  test('should return response data', async () => {
    const fakeResponse = { data: { id: 1, title: 'test post' } };
    mockGet.mockResolvedValue(fakeResponse);

    const result = await throttledGetDataFromApi('/posts/1');

    expect(result).toEqual(fakeResponse.data);
  });
});
