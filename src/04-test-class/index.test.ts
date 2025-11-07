// Uncomment the code below and write your tests
import {
  getBankAccount,
  InsufficientFundsError,
  TransferFailedError,
  SynchronizationFailedError,
} from '.';

import { random } from 'lodash';

jest.mock('lodash', () => ({
  random: jest.fn(),
}));
describe('BankAccount', () => {
  test('should create account with initial balance', () => {
    const account = getBankAccount(100);
    expect(account.getBalance()).toBe(100);
  });

  test('should throw InsufficientFundsError error when withdrawing more than balance', () => {
    const account = getBankAccount(50);
    expect(() => account.withdraw(100)).toThrow(InsufficientFundsError);
    expect(() => account.withdraw(100)).toThrow(
      'Insufficient funds: cannot withdraw more than 50',
    );
  });

  test('should throw error when transferring more than balance', () => {
    const accountA = getBankAccount(100);
    const accountB = getBankAccount(50);
    expect(() => accountA.transfer(200, accountB)).toThrow(
      InsufficientFundsError,
    );
  });

  test('should throw error when transferring to the same account', () => {
    const account = getBankAccount(100);
    expect(() => account.transfer(50, account)).toThrow(TransferFailedError);
    expect(() => account.transfer(50, account)).toThrow('Transfer failed');
  });

  test('should deposit money', () => {
    const account = getBankAccount(100);
    account.deposit(50);
    expect(account.getBalance()).toBe(150);
  });

  test('should withdraw money', () => {
    const account = getBankAccount(200);
    account.withdraw(50);
    expect(account.getBalance()).toBe(150);
  });

  test('should transfer money', () => {
    const accountA = getBankAccount(300);
    const accountB = getBankAccount(100);
    accountA.transfer(50, accountB);

    expect(accountA.getBalance()).toBe(250);
    expect(accountB.getBalance()).toBe(150);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    (random as jest.Mock).mockReturnValueOnce(75).mockReturnValueOnce(1);

    const account = getBankAccount(0);
    const result = await account.fetchBalance();

    expect(result).toBe(75);
    expect(typeof result).toBe('number');
  });

  test('should set new balance if fetchBalance returned number', async () => {
    (random as jest.Mock).mockReturnValueOnce(80).mockReturnValueOnce(1);

    const account = getBankAccount(0);
    await account.synchronizeBalance();
    expect(account.getBalance()).toBe(80);
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    (random as jest.Mock).mockReturnValueOnce(50).mockReturnValueOnce(0);

    const account = getBankAccount(0);
    const promise = account.synchronizeBalance();

    await expect(promise).rejects.toThrow(SynchronizationFailedError);
    await expect(promise).rejects.toThrow('Synchronization failed');
  });
});
