import sql from 'mssql';
import { getPool } from './connectionPool';

export enum ExpectedReturn {
  None = 'None',
  Single = 'Single',
  Multi = 'Multi',
}

export interface IRecordSet<T = any> {
  recordset: T[];
}

/**
 * @summary
 * Executes a stored procedure and returns results based on expected return type
 *
 * @function dbRequest
 * @module utils/database
 *
 * @param {string} routine - Stored procedure name in format [schema].[procedureName]
 * @param {object} parameters - Input parameters for the stored procedure
 * @param {ExpectedReturn} expectedReturn - Expected return type
 * @param {sql.Transaction} [transaction] - Optional transaction object
 * @param {string[]} [resultSetNames] - Optional names for result sets when using Multi
 *
 * @returns {Promise<any>} Query results based on expectedReturn type
 *
 * @throws {Error} When database operation fails
 *
 * @example
 * // Single result set
 * const result = await dbRequest(
 *   '[functional].[spContactGet]',
 *   { idContact: 1, idAccount: 1 },
 *   ExpectedReturn.Single
 * );
 *
 * @example
 * // Multiple result sets with names
 * const result = await dbRequest(
 *   '[functional].[spContactAnalysis]',
 *   { idAccount: 1 },
 *   ExpectedReturn.Multi,
 *   undefined,
 *   ['contacts', 'categories', 'summary']
 * );
 */
export async function dbRequest(
  routine: string,
  parameters: any,
  expectedReturn: ExpectedReturn,
  transaction?: sql.Transaction,
  resultSetNames?: string[]
): Promise<any> {
  const pool = await getPool();
  const request = transaction ? new sql.Request(transaction) : pool.request();

  // Add parameters to request
  for (const [key, value] of Object.entries(parameters)) {
    request.input(key, value);
  }

  // Execute stored procedure
  const result = await request.execute(routine);

  // Return based on expected return type
  switch (expectedReturn) {
    case ExpectedReturn.None:
      return null;

    case ExpectedReturn.Single:
      return result.recordset;

    case ExpectedReturn.Multi:
      if (resultSetNames && resultSetNames.length > 0) {
        const namedResults: { [key: string]: any } = {};
        resultSetNames.forEach((name, index) => {
          namedResults[name] = result.recordsets[index];
        });
        return namedResults;
      }
      return result.recordsets;

    default:
      return result.recordset;
  }
}
