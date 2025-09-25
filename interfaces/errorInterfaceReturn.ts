import { MongoServerError } from 'mongodb';

export interface ErrorInterfaceReturn {
  error: MongoServerError;
  message?: string;
}
