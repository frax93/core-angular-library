export enum Operator {
  // PostgreSQL operators
  EQUALS = 'EQUALS', // =
  LIKE = 'LIKE', // LIKE
  CONTAINS = 'CONTAINS', // LIKE
  GTE = 'GTE', // LIKE
  LTE = 'LET', // LIKE
  GREATER_THAN = 'GREATER_THAN', // >
  LESS_THAN = 'LESS_THAN', // <
  IN = 'IN', // IN
  NOT_EQUALS = 'NOT_EQUALS', // != (PostgreSQL) or <> (PostgreSQL)
  BETWEEN = 'BTW', // BETWEEN
  IS_NULL = 'IS_NULL', // IS NULL
  IS_NOT_NULL = 'IS_NOT_NULL', // IS NOT NULL
  ILIKE = 'ILIKE', // ILIKE (case-insensitive LIKE)
  REGEXP = 'REGEXP', // ~ (REGEX match in PostgreSQL)

  // MongoDB operators
  MONGO_EQ = '$eq', // $eq
  MONGO_NE = '$ne', // $ne (NOT_EQUALS in MongoDB)
  MONGO_GT = '$gt', // $gt (GREATER_THAN)
  MONGO_LT = '$lt', // $lt (LESS_THAN)
  MONGO_GTE = '$gte', // $gte (GREATER_THAN_OR_EQUAL)
  MONGO_LTE = '$lte', // $lte (LESS_THAN_OR_EQUAL)
  MONGO_IN = '$in', // $in (IN)
  MONGO_NIN = '$nin', // $nin (NOT IN)
  MONGO_REGEX = '$regex', // $regex (REGEX match in MongoDB)
  MONGO_EXISTS = '$exists', // $exists (to check if a field exists in MongoDB)
}
