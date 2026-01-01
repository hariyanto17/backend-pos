
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Company
 * /////////////////
 * /////////////////
 */
export type Company = $Result.DefaultSelection<Prisma.$CompanyPayload>
/**
 * Model GlobalUser
 * /////////////////
 * /////////////////
 */
export type GlobalUser = $Result.DefaultSelection<Prisma.$GlobalUserPayload>
/**
 * Model GlobalSession
 * /////////////////
 * /////////////////
 */
export type GlobalSession = $Result.DefaultSelection<Prisma.$GlobalSessionPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const DatabaseType: {
  SHARED: 'SHARED',
  DEDICATED: 'DEDICATED'
};

export type DatabaseType = (typeof DatabaseType)[keyof typeof DatabaseType]


export const GlobalRole: {
  SUPER_ADMIN: 'SUPER_ADMIN',
  ADMIN_IT: 'ADMIN_IT',
  SUPPORT: 'SUPPORT'
};

export type GlobalRole = (typeof GlobalRole)[keyof typeof GlobalRole]

}

export type DatabaseType = $Enums.DatabaseType

export const DatabaseType: typeof $Enums.DatabaseType

export type GlobalRole = $Enums.GlobalRole

export const GlobalRole: typeof $Enums.GlobalRole

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Companies
 * const companies = await prisma.company.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Companies
   * const companies = await prisma.company.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.company`: Exposes CRUD operations for the **Company** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Companies
    * const companies = await prisma.company.findMany()
    * ```
    */
  get company(): Prisma.CompanyDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.globalUser`: Exposes CRUD operations for the **GlobalUser** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more GlobalUsers
    * const globalUsers = await prisma.globalUser.findMany()
    * ```
    */
  get globalUser(): Prisma.GlobalUserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.globalSession`: Exposes CRUD operations for the **GlobalSession** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more GlobalSessions
    * const globalSessions = await prisma.globalSession.findMany()
    * ```
    */
  get globalSession(): Prisma.GlobalSessionDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.14.0
   * Query Engine version: 717184b7b35ea05dfa71a3236b7af656013e1e49
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Company: 'Company',
    GlobalUser: 'GlobalUser',
    GlobalSession: 'GlobalSession'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "company" | "globalUser" | "globalSession"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Company: {
        payload: Prisma.$CompanyPayload<ExtArgs>
        fields: Prisma.CompanyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CompanyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CompanyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>
          }
          findFirst: {
            args: Prisma.CompanyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CompanyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>
          }
          findMany: {
            args: Prisma.CompanyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>[]
          }
          create: {
            args: Prisma.CompanyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>
          }
          createMany: {
            args: Prisma.CompanyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CompanyCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>[]
          }
          delete: {
            args: Prisma.CompanyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>
          }
          update: {
            args: Prisma.CompanyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>
          }
          deleteMany: {
            args: Prisma.CompanyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CompanyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CompanyUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>[]
          }
          upsert: {
            args: Prisma.CompanyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompanyPayload>
          }
          aggregate: {
            args: Prisma.CompanyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCompany>
          }
          groupBy: {
            args: Prisma.CompanyGroupByArgs<ExtArgs>
            result: $Utils.Optional<CompanyGroupByOutputType>[]
          }
          count: {
            args: Prisma.CompanyCountArgs<ExtArgs>
            result: $Utils.Optional<CompanyCountAggregateOutputType> | number
          }
        }
      }
      GlobalUser: {
        payload: Prisma.$GlobalUserPayload<ExtArgs>
        fields: Prisma.GlobalUserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.GlobalUserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalUserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.GlobalUserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalUserPayload>
          }
          findFirst: {
            args: Prisma.GlobalUserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalUserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.GlobalUserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalUserPayload>
          }
          findMany: {
            args: Prisma.GlobalUserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalUserPayload>[]
          }
          create: {
            args: Prisma.GlobalUserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalUserPayload>
          }
          createMany: {
            args: Prisma.GlobalUserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.GlobalUserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalUserPayload>[]
          }
          delete: {
            args: Prisma.GlobalUserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalUserPayload>
          }
          update: {
            args: Prisma.GlobalUserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalUserPayload>
          }
          deleteMany: {
            args: Prisma.GlobalUserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.GlobalUserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.GlobalUserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalUserPayload>[]
          }
          upsert: {
            args: Prisma.GlobalUserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalUserPayload>
          }
          aggregate: {
            args: Prisma.GlobalUserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateGlobalUser>
          }
          groupBy: {
            args: Prisma.GlobalUserGroupByArgs<ExtArgs>
            result: $Utils.Optional<GlobalUserGroupByOutputType>[]
          }
          count: {
            args: Prisma.GlobalUserCountArgs<ExtArgs>
            result: $Utils.Optional<GlobalUserCountAggregateOutputType> | number
          }
        }
      }
      GlobalSession: {
        payload: Prisma.$GlobalSessionPayload<ExtArgs>
        fields: Prisma.GlobalSessionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.GlobalSessionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalSessionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.GlobalSessionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalSessionPayload>
          }
          findFirst: {
            args: Prisma.GlobalSessionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalSessionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.GlobalSessionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalSessionPayload>
          }
          findMany: {
            args: Prisma.GlobalSessionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalSessionPayload>[]
          }
          create: {
            args: Prisma.GlobalSessionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalSessionPayload>
          }
          createMany: {
            args: Prisma.GlobalSessionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.GlobalSessionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalSessionPayload>[]
          }
          delete: {
            args: Prisma.GlobalSessionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalSessionPayload>
          }
          update: {
            args: Prisma.GlobalSessionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalSessionPayload>
          }
          deleteMany: {
            args: Prisma.GlobalSessionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.GlobalSessionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.GlobalSessionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalSessionPayload>[]
          }
          upsert: {
            args: Prisma.GlobalSessionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GlobalSessionPayload>
          }
          aggregate: {
            args: Prisma.GlobalSessionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateGlobalSession>
          }
          groupBy: {
            args: Prisma.GlobalSessionGroupByArgs<ExtArgs>
            result: $Utils.Optional<GlobalSessionGroupByOutputType>[]
          }
          count: {
            args: Prisma.GlobalSessionCountArgs<ExtArgs>
            result: $Utils.Optional<GlobalSessionCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    company?: CompanyOmit
    globalUser?: GlobalUserOmit
    globalSession?: GlobalSessionOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type GlobalUserCountOutputType
   */

  export type GlobalUserCountOutputType = {
    sessions: number
  }

  export type GlobalUserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sessions?: boolean | GlobalUserCountOutputTypeCountSessionsArgs
  }

  // Custom InputTypes
  /**
   * GlobalUserCountOutputType without action
   */
  export type GlobalUserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalUserCountOutputType
     */
    select?: GlobalUserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * GlobalUserCountOutputType without action
   */
  export type GlobalUserCountOutputTypeCountSessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GlobalSessionWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Company
   */

  export type AggregateCompany = {
    _count: CompanyCountAggregateOutputType | null
    _avg: CompanyAvgAggregateOutputType | null
    _sum: CompanySumAggregateOutputType | null
    _min: CompanyMinAggregateOutputType | null
    _max: CompanyMaxAggregateOutputType | null
  }

  export type CompanyAvgAggregateOutputType = {
    outletCount: number | null
  }

  export type CompanySumAggregateOutputType = {
    outletCount: number | null
  }

  export type CompanyMinAggregateOutputType = {
    id: string | null
    code: string | null
    name: string | null
    outletCount: number | null
    databaseType: $Enums.DatabaseType | null
    databaseUrl: string | null
    isActive: boolean | null
    createdAt: Date | null
  }

  export type CompanyMaxAggregateOutputType = {
    id: string | null
    code: string | null
    name: string | null
    outletCount: number | null
    databaseType: $Enums.DatabaseType | null
    databaseUrl: string | null
    isActive: boolean | null
    createdAt: Date | null
  }

  export type CompanyCountAggregateOutputType = {
    id: number
    code: number
    name: number
    outletCount: number
    databaseType: number
    databaseUrl: number
    isActive: number
    createdAt: number
    _all: number
  }


  export type CompanyAvgAggregateInputType = {
    outletCount?: true
  }

  export type CompanySumAggregateInputType = {
    outletCount?: true
  }

  export type CompanyMinAggregateInputType = {
    id?: true
    code?: true
    name?: true
    outletCount?: true
    databaseType?: true
    databaseUrl?: true
    isActive?: true
    createdAt?: true
  }

  export type CompanyMaxAggregateInputType = {
    id?: true
    code?: true
    name?: true
    outletCount?: true
    databaseType?: true
    databaseUrl?: true
    isActive?: true
    createdAt?: true
  }

  export type CompanyCountAggregateInputType = {
    id?: true
    code?: true
    name?: true
    outletCount?: true
    databaseType?: true
    databaseUrl?: true
    isActive?: true
    createdAt?: true
    _all?: true
  }

  export type CompanyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Company to aggregate.
     */
    where?: CompanyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Companies to fetch.
     */
    orderBy?: CompanyOrderByWithRelationInput | CompanyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CompanyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Companies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Companies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Companies
    **/
    _count?: true | CompanyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CompanyAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CompanySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CompanyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CompanyMaxAggregateInputType
  }

  export type GetCompanyAggregateType<T extends CompanyAggregateArgs> = {
        [P in keyof T & keyof AggregateCompany]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCompany[P]>
      : GetScalarType<T[P], AggregateCompany[P]>
  }




  export type CompanyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CompanyWhereInput
    orderBy?: CompanyOrderByWithAggregationInput | CompanyOrderByWithAggregationInput[]
    by: CompanyScalarFieldEnum[] | CompanyScalarFieldEnum
    having?: CompanyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CompanyCountAggregateInputType | true
    _avg?: CompanyAvgAggregateInputType
    _sum?: CompanySumAggregateInputType
    _min?: CompanyMinAggregateInputType
    _max?: CompanyMaxAggregateInputType
  }

  export type CompanyGroupByOutputType = {
    id: string
    code: string
    name: string
    outletCount: number
    databaseType: $Enums.DatabaseType
    databaseUrl: string
    isActive: boolean
    createdAt: Date
    _count: CompanyCountAggregateOutputType | null
    _avg: CompanyAvgAggregateOutputType | null
    _sum: CompanySumAggregateOutputType | null
    _min: CompanyMinAggregateOutputType | null
    _max: CompanyMaxAggregateOutputType | null
  }

  type GetCompanyGroupByPayload<T extends CompanyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CompanyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CompanyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CompanyGroupByOutputType[P]>
            : GetScalarType<T[P], CompanyGroupByOutputType[P]>
        }
      >
    >


  export type CompanySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    outletCount?: boolean
    databaseType?: boolean
    databaseUrl?: boolean
    isActive?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["company"]>

  export type CompanySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    outletCount?: boolean
    databaseType?: boolean
    databaseUrl?: boolean
    isActive?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["company"]>

  export type CompanySelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    code?: boolean
    name?: boolean
    outletCount?: boolean
    databaseType?: boolean
    databaseUrl?: boolean
    isActive?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["company"]>

  export type CompanySelectScalar = {
    id?: boolean
    code?: boolean
    name?: boolean
    outletCount?: boolean
    databaseType?: boolean
    databaseUrl?: boolean
    isActive?: boolean
    createdAt?: boolean
  }

  export type CompanyOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "code" | "name" | "outletCount" | "databaseType" | "databaseUrl" | "isActive" | "createdAt", ExtArgs["result"]["company"]>

  export type $CompanyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Company"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      code: string
      name: string
      outletCount: number
      databaseType: $Enums.DatabaseType
      databaseUrl: string
      isActive: boolean
      createdAt: Date
    }, ExtArgs["result"]["company"]>
    composites: {}
  }

  type CompanyGetPayload<S extends boolean | null | undefined | CompanyDefaultArgs> = $Result.GetResult<Prisma.$CompanyPayload, S>

  type CompanyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CompanyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CompanyCountAggregateInputType | true
    }

  export interface CompanyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Company'], meta: { name: 'Company' } }
    /**
     * Find zero or one Company that matches the filter.
     * @param {CompanyFindUniqueArgs} args - Arguments to find a Company
     * @example
     * // Get one Company
     * const company = await prisma.company.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CompanyFindUniqueArgs>(args: SelectSubset<T, CompanyFindUniqueArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Company that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CompanyFindUniqueOrThrowArgs} args - Arguments to find a Company
     * @example
     * // Get one Company
     * const company = await prisma.company.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CompanyFindUniqueOrThrowArgs>(args: SelectSubset<T, CompanyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Company that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyFindFirstArgs} args - Arguments to find a Company
     * @example
     * // Get one Company
     * const company = await prisma.company.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CompanyFindFirstArgs>(args?: SelectSubset<T, CompanyFindFirstArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Company that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyFindFirstOrThrowArgs} args - Arguments to find a Company
     * @example
     * // Get one Company
     * const company = await prisma.company.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CompanyFindFirstOrThrowArgs>(args?: SelectSubset<T, CompanyFindFirstOrThrowArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Companies that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Companies
     * const companies = await prisma.company.findMany()
     * 
     * // Get first 10 Companies
     * const companies = await prisma.company.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const companyWithIdOnly = await prisma.company.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CompanyFindManyArgs>(args?: SelectSubset<T, CompanyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Company.
     * @param {CompanyCreateArgs} args - Arguments to create a Company.
     * @example
     * // Create one Company
     * const Company = await prisma.company.create({
     *   data: {
     *     // ... data to create a Company
     *   }
     * })
     * 
     */
    create<T extends CompanyCreateArgs>(args: SelectSubset<T, CompanyCreateArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Companies.
     * @param {CompanyCreateManyArgs} args - Arguments to create many Companies.
     * @example
     * // Create many Companies
     * const company = await prisma.company.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CompanyCreateManyArgs>(args?: SelectSubset<T, CompanyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Companies and returns the data saved in the database.
     * @param {CompanyCreateManyAndReturnArgs} args - Arguments to create many Companies.
     * @example
     * // Create many Companies
     * const company = await prisma.company.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Companies and only return the `id`
     * const companyWithIdOnly = await prisma.company.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CompanyCreateManyAndReturnArgs>(args?: SelectSubset<T, CompanyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Company.
     * @param {CompanyDeleteArgs} args - Arguments to delete one Company.
     * @example
     * // Delete one Company
     * const Company = await prisma.company.delete({
     *   where: {
     *     // ... filter to delete one Company
     *   }
     * })
     * 
     */
    delete<T extends CompanyDeleteArgs>(args: SelectSubset<T, CompanyDeleteArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Company.
     * @param {CompanyUpdateArgs} args - Arguments to update one Company.
     * @example
     * // Update one Company
     * const company = await prisma.company.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CompanyUpdateArgs>(args: SelectSubset<T, CompanyUpdateArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Companies.
     * @param {CompanyDeleteManyArgs} args - Arguments to filter Companies to delete.
     * @example
     * // Delete a few Companies
     * const { count } = await prisma.company.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CompanyDeleteManyArgs>(args?: SelectSubset<T, CompanyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Companies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Companies
     * const company = await prisma.company.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CompanyUpdateManyArgs>(args: SelectSubset<T, CompanyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Companies and returns the data updated in the database.
     * @param {CompanyUpdateManyAndReturnArgs} args - Arguments to update many Companies.
     * @example
     * // Update many Companies
     * const company = await prisma.company.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Companies and only return the `id`
     * const companyWithIdOnly = await prisma.company.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CompanyUpdateManyAndReturnArgs>(args: SelectSubset<T, CompanyUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Company.
     * @param {CompanyUpsertArgs} args - Arguments to update or create a Company.
     * @example
     * // Update or create a Company
     * const company = await prisma.company.upsert({
     *   create: {
     *     // ... data to create a Company
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Company we want to update
     *   }
     * })
     */
    upsert<T extends CompanyUpsertArgs>(args: SelectSubset<T, CompanyUpsertArgs<ExtArgs>>): Prisma__CompanyClient<$Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Companies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyCountArgs} args - Arguments to filter Companies to count.
     * @example
     * // Count the number of Companies
     * const count = await prisma.company.count({
     *   where: {
     *     // ... the filter for the Companies we want to count
     *   }
     * })
    **/
    count<T extends CompanyCountArgs>(
      args?: Subset<T, CompanyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CompanyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Company.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CompanyAggregateArgs>(args: Subset<T, CompanyAggregateArgs>): Prisma.PrismaPromise<GetCompanyAggregateType<T>>

    /**
     * Group by Company.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompanyGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CompanyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CompanyGroupByArgs['orderBy'] }
        : { orderBy?: CompanyGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CompanyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCompanyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Company model
   */
  readonly fields: CompanyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Company.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CompanyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Company model
   */
  interface CompanyFieldRefs {
    readonly id: FieldRef<"Company", 'String'>
    readonly code: FieldRef<"Company", 'String'>
    readonly name: FieldRef<"Company", 'String'>
    readonly outletCount: FieldRef<"Company", 'Int'>
    readonly databaseType: FieldRef<"Company", 'DatabaseType'>
    readonly databaseUrl: FieldRef<"Company", 'String'>
    readonly isActive: FieldRef<"Company", 'Boolean'>
    readonly createdAt: FieldRef<"Company", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Company findUnique
   */
  export type CompanyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Filter, which Company to fetch.
     */
    where: CompanyWhereUniqueInput
  }

  /**
   * Company findUniqueOrThrow
   */
  export type CompanyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Filter, which Company to fetch.
     */
    where: CompanyWhereUniqueInput
  }

  /**
   * Company findFirst
   */
  export type CompanyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Filter, which Company to fetch.
     */
    where?: CompanyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Companies to fetch.
     */
    orderBy?: CompanyOrderByWithRelationInput | CompanyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Companies.
     */
    cursor?: CompanyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Companies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Companies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Companies.
     */
    distinct?: CompanyScalarFieldEnum | CompanyScalarFieldEnum[]
  }

  /**
   * Company findFirstOrThrow
   */
  export type CompanyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Filter, which Company to fetch.
     */
    where?: CompanyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Companies to fetch.
     */
    orderBy?: CompanyOrderByWithRelationInput | CompanyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Companies.
     */
    cursor?: CompanyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Companies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Companies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Companies.
     */
    distinct?: CompanyScalarFieldEnum | CompanyScalarFieldEnum[]
  }

  /**
   * Company findMany
   */
  export type CompanyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Filter, which Companies to fetch.
     */
    where?: CompanyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Companies to fetch.
     */
    orderBy?: CompanyOrderByWithRelationInput | CompanyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Companies.
     */
    cursor?: CompanyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Companies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Companies.
     */
    skip?: number
    distinct?: CompanyScalarFieldEnum | CompanyScalarFieldEnum[]
  }

  /**
   * Company create
   */
  export type CompanyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * The data needed to create a Company.
     */
    data: XOR<CompanyCreateInput, CompanyUncheckedCreateInput>
  }

  /**
   * Company createMany
   */
  export type CompanyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Companies.
     */
    data: CompanyCreateManyInput | CompanyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Company createManyAndReturn
   */
  export type CompanyCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * The data used to create many Companies.
     */
    data: CompanyCreateManyInput | CompanyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Company update
   */
  export type CompanyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * The data needed to update a Company.
     */
    data: XOR<CompanyUpdateInput, CompanyUncheckedUpdateInput>
    /**
     * Choose, which Company to update.
     */
    where: CompanyWhereUniqueInput
  }

  /**
   * Company updateMany
   */
  export type CompanyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Companies.
     */
    data: XOR<CompanyUpdateManyMutationInput, CompanyUncheckedUpdateManyInput>
    /**
     * Filter which Companies to update
     */
    where?: CompanyWhereInput
    /**
     * Limit how many Companies to update.
     */
    limit?: number
  }

  /**
   * Company updateManyAndReturn
   */
  export type CompanyUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * The data used to update Companies.
     */
    data: XOR<CompanyUpdateManyMutationInput, CompanyUncheckedUpdateManyInput>
    /**
     * Filter which Companies to update
     */
    where?: CompanyWhereInput
    /**
     * Limit how many Companies to update.
     */
    limit?: number
  }

  /**
   * Company upsert
   */
  export type CompanyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * The filter to search for the Company to update in case it exists.
     */
    where: CompanyWhereUniqueInput
    /**
     * In case the Company found by the `where` argument doesn't exist, create a new Company with this data.
     */
    create: XOR<CompanyCreateInput, CompanyUncheckedCreateInput>
    /**
     * In case the Company was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CompanyUpdateInput, CompanyUncheckedUpdateInput>
  }

  /**
   * Company delete
   */
  export type CompanyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
    /**
     * Filter which Company to delete.
     */
    where: CompanyWhereUniqueInput
  }

  /**
   * Company deleteMany
   */
  export type CompanyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Companies to delete
     */
    where?: CompanyWhereInput
    /**
     * Limit how many Companies to delete.
     */
    limit?: number
  }

  /**
   * Company without action
   */
  export type CompanyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Company
     */
    select?: CompanySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Company
     */
    omit?: CompanyOmit<ExtArgs> | null
  }


  /**
   * Model GlobalUser
   */

  export type AggregateGlobalUser = {
    _count: GlobalUserCountAggregateOutputType | null
    _min: GlobalUserMinAggregateOutputType | null
    _max: GlobalUserMaxAggregateOutputType | null
  }

  export type GlobalUserMinAggregateOutputType = {
    id: string | null
    email: string | null
    password: string | null
    role: $Enums.GlobalRole | null
    isActive: boolean | null
    createdAt: Date | null
  }

  export type GlobalUserMaxAggregateOutputType = {
    id: string | null
    email: string | null
    password: string | null
    role: $Enums.GlobalRole | null
    isActive: boolean | null
    createdAt: Date | null
  }

  export type GlobalUserCountAggregateOutputType = {
    id: number
    email: number
    password: number
    role: number
    isActive: number
    createdAt: number
    _all: number
  }


  export type GlobalUserMinAggregateInputType = {
    id?: true
    email?: true
    password?: true
    role?: true
    isActive?: true
    createdAt?: true
  }

  export type GlobalUserMaxAggregateInputType = {
    id?: true
    email?: true
    password?: true
    role?: true
    isActive?: true
    createdAt?: true
  }

  export type GlobalUserCountAggregateInputType = {
    id?: true
    email?: true
    password?: true
    role?: true
    isActive?: true
    createdAt?: true
    _all?: true
  }

  export type GlobalUserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GlobalUser to aggregate.
     */
    where?: GlobalUserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GlobalUsers to fetch.
     */
    orderBy?: GlobalUserOrderByWithRelationInput | GlobalUserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: GlobalUserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GlobalUsers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GlobalUsers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned GlobalUsers
    **/
    _count?: true | GlobalUserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: GlobalUserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: GlobalUserMaxAggregateInputType
  }

  export type GetGlobalUserAggregateType<T extends GlobalUserAggregateArgs> = {
        [P in keyof T & keyof AggregateGlobalUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateGlobalUser[P]>
      : GetScalarType<T[P], AggregateGlobalUser[P]>
  }




  export type GlobalUserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GlobalUserWhereInput
    orderBy?: GlobalUserOrderByWithAggregationInput | GlobalUserOrderByWithAggregationInput[]
    by: GlobalUserScalarFieldEnum[] | GlobalUserScalarFieldEnum
    having?: GlobalUserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: GlobalUserCountAggregateInputType | true
    _min?: GlobalUserMinAggregateInputType
    _max?: GlobalUserMaxAggregateInputType
  }

  export type GlobalUserGroupByOutputType = {
    id: string
    email: string
    password: string
    role: $Enums.GlobalRole
    isActive: boolean
    createdAt: Date
    _count: GlobalUserCountAggregateOutputType | null
    _min: GlobalUserMinAggregateOutputType | null
    _max: GlobalUserMaxAggregateOutputType | null
  }

  type GetGlobalUserGroupByPayload<T extends GlobalUserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<GlobalUserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof GlobalUserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], GlobalUserGroupByOutputType[P]>
            : GetScalarType<T[P], GlobalUserGroupByOutputType[P]>
        }
      >
    >


  export type GlobalUserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
    isActive?: boolean
    createdAt?: boolean
    sessions?: boolean | GlobalUser$sessionsArgs<ExtArgs>
    _count?: boolean | GlobalUserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["globalUser"]>

  export type GlobalUserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
    isActive?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["globalUser"]>

  export type GlobalUserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
    isActive?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["globalUser"]>

  export type GlobalUserSelectScalar = {
    id?: boolean
    email?: boolean
    password?: boolean
    role?: boolean
    isActive?: boolean
    createdAt?: boolean
  }

  export type GlobalUserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "password" | "role" | "isActive" | "createdAt", ExtArgs["result"]["globalUser"]>
  export type GlobalUserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sessions?: boolean | GlobalUser$sessionsArgs<ExtArgs>
    _count?: boolean | GlobalUserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type GlobalUserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type GlobalUserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $GlobalUserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "GlobalUser"
    objects: {
      sessions: Prisma.$GlobalSessionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      password: string
      role: $Enums.GlobalRole
      isActive: boolean
      createdAt: Date
    }, ExtArgs["result"]["globalUser"]>
    composites: {}
  }

  type GlobalUserGetPayload<S extends boolean | null | undefined | GlobalUserDefaultArgs> = $Result.GetResult<Prisma.$GlobalUserPayload, S>

  type GlobalUserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<GlobalUserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: GlobalUserCountAggregateInputType | true
    }

  export interface GlobalUserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['GlobalUser'], meta: { name: 'GlobalUser' } }
    /**
     * Find zero or one GlobalUser that matches the filter.
     * @param {GlobalUserFindUniqueArgs} args - Arguments to find a GlobalUser
     * @example
     * // Get one GlobalUser
     * const globalUser = await prisma.globalUser.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends GlobalUserFindUniqueArgs>(args: SelectSubset<T, GlobalUserFindUniqueArgs<ExtArgs>>): Prisma__GlobalUserClient<$Result.GetResult<Prisma.$GlobalUserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one GlobalUser that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {GlobalUserFindUniqueOrThrowArgs} args - Arguments to find a GlobalUser
     * @example
     * // Get one GlobalUser
     * const globalUser = await prisma.globalUser.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends GlobalUserFindUniqueOrThrowArgs>(args: SelectSubset<T, GlobalUserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__GlobalUserClient<$Result.GetResult<Prisma.$GlobalUserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GlobalUser that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GlobalUserFindFirstArgs} args - Arguments to find a GlobalUser
     * @example
     * // Get one GlobalUser
     * const globalUser = await prisma.globalUser.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends GlobalUserFindFirstArgs>(args?: SelectSubset<T, GlobalUserFindFirstArgs<ExtArgs>>): Prisma__GlobalUserClient<$Result.GetResult<Prisma.$GlobalUserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GlobalUser that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GlobalUserFindFirstOrThrowArgs} args - Arguments to find a GlobalUser
     * @example
     * // Get one GlobalUser
     * const globalUser = await prisma.globalUser.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends GlobalUserFindFirstOrThrowArgs>(args?: SelectSubset<T, GlobalUserFindFirstOrThrowArgs<ExtArgs>>): Prisma__GlobalUserClient<$Result.GetResult<Prisma.$GlobalUserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more GlobalUsers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GlobalUserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all GlobalUsers
     * const globalUsers = await prisma.globalUser.findMany()
     * 
     * // Get first 10 GlobalUsers
     * const globalUsers = await prisma.globalUser.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const globalUserWithIdOnly = await prisma.globalUser.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends GlobalUserFindManyArgs>(args?: SelectSubset<T, GlobalUserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GlobalUserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a GlobalUser.
     * @param {GlobalUserCreateArgs} args - Arguments to create a GlobalUser.
     * @example
     * // Create one GlobalUser
     * const GlobalUser = await prisma.globalUser.create({
     *   data: {
     *     // ... data to create a GlobalUser
     *   }
     * })
     * 
     */
    create<T extends GlobalUserCreateArgs>(args: SelectSubset<T, GlobalUserCreateArgs<ExtArgs>>): Prisma__GlobalUserClient<$Result.GetResult<Prisma.$GlobalUserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many GlobalUsers.
     * @param {GlobalUserCreateManyArgs} args - Arguments to create many GlobalUsers.
     * @example
     * // Create many GlobalUsers
     * const globalUser = await prisma.globalUser.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends GlobalUserCreateManyArgs>(args?: SelectSubset<T, GlobalUserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many GlobalUsers and returns the data saved in the database.
     * @param {GlobalUserCreateManyAndReturnArgs} args - Arguments to create many GlobalUsers.
     * @example
     * // Create many GlobalUsers
     * const globalUser = await prisma.globalUser.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many GlobalUsers and only return the `id`
     * const globalUserWithIdOnly = await prisma.globalUser.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends GlobalUserCreateManyAndReturnArgs>(args?: SelectSubset<T, GlobalUserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GlobalUserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a GlobalUser.
     * @param {GlobalUserDeleteArgs} args - Arguments to delete one GlobalUser.
     * @example
     * // Delete one GlobalUser
     * const GlobalUser = await prisma.globalUser.delete({
     *   where: {
     *     // ... filter to delete one GlobalUser
     *   }
     * })
     * 
     */
    delete<T extends GlobalUserDeleteArgs>(args: SelectSubset<T, GlobalUserDeleteArgs<ExtArgs>>): Prisma__GlobalUserClient<$Result.GetResult<Prisma.$GlobalUserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one GlobalUser.
     * @param {GlobalUserUpdateArgs} args - Arguments to update one GlobalUser.
     * @example
     * // Update one GlobalUser
     * const globalUser = await prisma.globalUser.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends GlobalUserUpdateArgs>(args: SelectSubset<T, GlobalUserUpdateArgs<ExtArgs>>): Prisma__GlobalUserClient<$Result.GetResult<Prisma.$GlobalUserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more GlobalUsers.
     * @param {GlobalUserDeleteManyArgs} args - Arguments to filter GlobalUsers to delete.
     * @example
     * // Delete a few GlobalUsers
     * const { count } = await prisma.globalUser.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends GlobalUserDeleteManyArgs>(args?: SelectSubset<T, GlobalUserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GlobalUsers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GlobalUserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many GlobalUsers
     * const globalUser = await prisma.globalUser.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends GlobalUserUpdateManyArgs>(args: SelectSubset<T, GlobalUserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GlobalUsers and returns the data updated in the database.
     * @param {GlobalUserUpdateManyAndReturnArgs} args - Arguments to update many GlobalUsers.
     * @example
     * // Update many GlobalUsers
     * const globalUser = await prisma.globalUser.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more GlobalUsers and only return the `id`
     * const globalUserWithIdOnly = await prisma.globalUser.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends GlobalUserUpdateManyAndReturnArgs>(args: SelectSubset<T, GlobalUserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GlobalUserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one GlobalUser.
     * @param {GlobalUserUpsertArgs} args - Arguments to update or create a GlobalUser.
     * @example
     * // Update or create a GlobalUser
     * const globalUser = await prisma.globalUser.upsert({
     *   create: {
     *     // ... data to create a GlobalUser
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the GlobalUser we want to update
     *   }
     * })
     */
    upsert<T extends GlobalUserUpsertArgs>(args: SelectSubset<T, GlobalUserUpsertArgs<ExtArgs>>): Prisma__GlobalUserClient<$Result.GetResult<Prisma.$GlobalUserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of GlobalUsers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GlobalUserCountArgs} args - Arguments to filter GlobalUsers to count.
     * @example
     * // Count the number of GlobalUsers
     * const count = await prisma.globalUser.count({
     *   where: {
     *     // ... the filter for the GlobalUsers we want to count
     *   }
     * })
    **/
    count<T extends GlobalUserCountArgs>(
      args?: Subset<T, GlobalUserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], GlobalUserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a GlobalUser.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GlobalUserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends GlobalUserAggregateArgs>(args: Subset<T, GlobalUserAggregateArgs>): Prisma.PrismaPromise<GetGlobalUserAggregateType<T>>

    /**
     * Group by GlobalUser.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GlobalUserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends GlobalUserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: GlobalUserGroupByArgs['orderBy'] }
        : { orderBy?: GlobalUserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, GlobalUserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGlobalUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the GlobalUser model
   */
  readonly fields: GlobalUserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for GlobalUser.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__GlobalUserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    sessions<T extends GlobalUser$sessionsArgs<ExtArgs> = {}>(args?: Subset<T, GlobalUser$sessionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GlobalSessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the GlobalUser model
   */
  interface GlobalUserFieldRefs {
    readonly id: FieldRef<"GlobalUser", 'String'>
    readonly email: FieldRef<"GlobalUser", 'String'>
    readonly password: FieldRef<"GlobalUser", 'String'>
    readonly role: FieldRef<"GlobalUser", 'GlobalRole'>
    readonly isActive: FieldRef<"GlobalUser", 'Boolean'>
    readonly createdAt: FieldRef<"GlobalUser", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * GlobalUser findUnique
   */
  export type GlobalUserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalUser
     */
    select?: GlobalUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalUser
     */
    omit?: GlobalUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalUserInclude<ExtArgs> | null
    /**
     * Filter, which GlobalUser to fetch.
     */
    where: GlobalUserWhereUniqueInput
  }

  /**
   * GlobalUser findUniqueOrThrow
   */
  export type GlobalUserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalUser
     */
    select?: GlobalUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalUser
     */
    omit?: GlobalUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalUserInclude<ExtArgs> | null
    /**
     * Filter, which GlobalUser to fetch.
     */
    where: GlobalUserWhereUniqueInput
  }

  /**
   * GlobalUser findFirst
   */
  export type GlobalUserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalUser
     */
    select?: GlobalUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalUser
     */
    omit?: GlobalUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalUserInclude<ExtArgs> | null
    /**
     * Filter, which GlobalUser to fetch.
     */
    where?: GlobalUserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GlobalUsers to fetch.
     */
    orderBy?: GlobalUserOrderByWithRelationInput | GlobalUserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GlobalUsers.
     */
    cursor?: GlobalUserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GlobalUsers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GlobalUsers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GlobalUsers.
     */
    distinct?: GlobalUserScalarFieldEnum | GlobalUserScalarFieldEnum[]
  }

  /**
   * GlobalUser findFirstOrThrow
   */
  export type GlobalUserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalUser
     */
    select?: GlobalUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalUser
     */
    omit?: GlobalUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalUserInclude<ExtArgs> | null
    /**
     * Filter, which GlobalUser to fetch.
     */
    where?: GlobalUserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GlobalUsers to fetch.
     */
    orderBy?: GlobalUserOrderByWithRelationInput | GlobalUserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GlobalUsers.
     */
    cursor?: GlobalUserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GlobalUsers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GlobalUsers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GlobalUsers.
     */
    distinct?: GlobalUserScalarFieldEnum | GlobalUserScalarFieldEnum[]
  }

  /**
   * GlobalUser findMany
   */
  export type GlobalUserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalUser
     */
    select?: GlobalUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalUser
     */
    omit?: GlobalUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalUserInclude<ExtArgs> | null
    /**
     * Filter, which GlobalUsers to fetch.
     */
    where?: GlobalUserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GlobalUsers to fetch.
     */
    orderBy?: GlobalUserOrderByWithRelationInput | GlobalUserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing GlobalUsers.
     */
    cursor?: GlobalUserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GlobalUsers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GlobalUsers.
     */
    skip?: number
    distinct?: GlobalUserScalarFieldEnum | GlobalUserScalarFieldEnum[]
  }

  /**
   * GlobalUser create
   */
  export type GlobalUserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalUser
     */
    select?: GlobalUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalUser
     */
    omit?: GlobalUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalUserInclude<ExtArgs> | null
    /**
     * The data needed to create a GlobalUser.
     */
    data: XOR<GlobalUserCreateInput, GlobalUserUncheckedCreateInput>
  }

  /**
   * GlobalUser createMany
   */
  export type GlobalUserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many GlobalUsers.
     */
    data: GlobalUserCreateManyInput | GlobalUserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * GlobalUser createManyAndReturn
   */
  export type GlobalUserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalUser
     */
    select?: GlobalUserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalUser
     */
    omit?: GlobalUserOmit<ExtArgs> | null
    /**
     * The data used to create many GlobalUsers.
     */
    data: GlobalUserCreateManyInput | GlobalUserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * GlobalUser update
   */
  export type GlobalUserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalUser
     */
    select?: GlobalUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalUser
     */
    omit?: GlobalUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalUserInclude<ExtArgs> | null
    /**
     * The data needed to update a GlobalUser.
     */
    data: XOR<GlobalUserUpdateInput, GlobalUserUncheckedUpdateInput>
    /**
     * Choose, which GlobalUser to update.
     */
    where: GlobalUserWhereUniqueInput
  }

  /**
   * GlobalUser updateMany
   */
  export type GlobalUserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update GlobalUsers.
     */
    data: XOR<GlobalUserUpdateManyMutationInput, GlobalUserUncheckedUpdateManyInput>
    /**
     * Filter which GlobalUsers to update
     */
    where?: GlobalUserWhereInput
    /**
     * Limit how many GlobalUsers to update.
     */
    limit?: number
  }

  /**
   * GlobalUser updateManyAndReturn
   */
  export type GlobalUserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalUser
     */
    select?: GlobalUserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalUser
     */
    omit?: GlobalUserOmit<ExtArgs> | null
    /**
     * The data used to update GlobalUsers.
     */
    data: XOR<GlobalUserUpdateManyMutationInput, GlobalUserUncheckedUpdateManyInput>
    /**
     * Filter which GlobalUsers to update
     */
    where?: GlobalUserWhereInput
    /**
     * Limit how many GlobalUsers to update.
     */
    limit?: number
  }

  /**
   * GlobalUser upsert
   */
  export type GlobalUserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalUser
     */
    select?: GlobalUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalUser
     */
    omit?: GlobalUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalUserInclude<ExtArgs> | null
    /**
     * The filter to search for the GlobalUser to update in case it exists.
     */
    where: GlobalUserWhereUniqueInput
    /**
     * In case the GlobalUser found by the `where` argument doesn't exist, create a new GlobalUser with this data.
     */
    create: XOR<GlobalUserCreateInput, GlobalUserUncheckedCreateInput>
    /**
     * In case the GlobalUser was found with the provided `where` argument, update it with this data.
     */
    update: XOR<GlobalUserUpdateInput, GlobalUserUncheckedUpdateInput>
  }

  /**
   * GlobalUser delete
   */
  export type GlobalUserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalUser
     */
    select?: GlobalUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalUser
     */
    omit?: GlobalUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalUserInclude<ExtArgs> | null
    /**
     * Filter which GlobalUser to delete.
     */
    where: GlobalUserWhereUniqueInput
  }

  /**
   * GlobalUser deleteMany
   */
  export type GlobalUserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GlobalUsers to delete
     */
    where?: GlobalUserWhereInput
    /**
     * Limit how many GlobalUsers to delete.
     */
    limit?: number
  }

  /**
   * GlobalUser.sessions
   */
  export type GlobalUser$sessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalSession
     */
    select?: GlobalSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalSession
     */
    omit?: GlobalSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalSessionInclude<ExtArgs> | null
    where?: GlobalSessionWhereInput
    orderBy?: GlobalSessionOrderByWithRelationInput | GlobalSessionOrderByWithRelationInput[]
    cursor?: GlobalSessionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: GlobalSessionScalarFieldEnum | GlobalSessionScalarFieldEnum[]
  }

  /**
   * GlobalUser without action
   */
  export type GlobalUserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalUser
     */
    select?: GlobalUserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalUser
     */
    omit?: GlobalUserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalUserInclude<ExtArgs> | null
  }


  /**
   * Model GlobalSession
   */

  export type AggregateGlobalSession = {
    _count: GlobalSessionCountAggregateOutputType | null
    _min: GlobalSessionMinAggregateOutputType | null
    _max: GlobalSessionMaxAggregateOutputType | null
  }

  export type GlobalSessionMinAggregateOutputType = {
    id: string | null
    userId: string | null
    refreshToken: string | null
    expiresAt: Date | null
    createdAt: Date | null
  }

  export type GlobalSessionMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    refreshToken: string | null
    expiresAt: Date | null
    createdAt: Date | null
  }

  export type GlobalSessionCountAggregateOutputType = {
    id: number
    userId: number
    refreshToken: number
    expiresAt: number
    createdAt: number
    _all: number
  }


  export type GlobalSessionMinAggregateInputType = {
    id?: true
    userId?: true
    refreshToken?: true
    expiresAt?: true
    createdAt?: true
  }

  export type GlobalSessionMaxAggregateInputType = {
    id?: true
    userId?: true
    refreshToken?: true
    expiresAt?: true
    createdAt?: true
  }

  export type GlobalSessionCountAggregateInputType = {
    id?: true
    userId?: true
    refreshToken?: true
    expiresAt?: true
    createdAt?: true
    _all?: true
  }

  export type GlobalSessionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GlobalSession to aggregate.
     */
    where?: GlobalSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GlobalSessions to fetch.
     */
    orderBy?: GlobalSessionOrderByWithRelationInput | GlobalSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: GlobalSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GlobalSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GlobalSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned GlobalSessions
    **/
    _count?: true | GlobalSessionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: GlobalSessionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: GlobalSessionMaxAggregateInputType
  }

  export type GetGlobalSessionAggregateType<T extends GlobalSessionAggregateArgs> = {
        [P in keyof T & keyof AggregateGlobalSession]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateGlobalSession[P]>
      : GetScalarType<T[P], AggregateGlobalSession[P]>
  }




  export type GlobalSessionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GlobalSessionWhereInput
    orderBy?: GlobalSessionOrderByWithAggregationInput | GlobalSessionOrderByWithAggregationInput[]
    by: GlobalSessionScalarFieldEnum[] | GlobalSessionScalarFieldEnum
    having?: GlobalSessionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: GlobalSessionCountAggregateInputType | true
    _min?: GlobalSessionMinAggregateInputType
    _max?: GlobalSessionMaxAggregateInputType
  }

  export type GlobalSessionGroupByOutputType = {
    id: string
    userId: string
    refreshToken: string
    expiresAt: Date
    createdAt: Date
    _count: GlobalSessionCountAggregateOutputType | null
    _min: GlobalSessionMinAggregateOutputType | null
    _max: GlobalSessionMaxAggregateOutputType | null
  }

  type GetGlobalSessionGroupByPayload<T extends GlobalSessionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<GlobalSessionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof GlobalSessionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], GlobalSessionGroupByOutputType[P]>
            : GetScalarType<T[P], GlobalSessionGroupByOutputType[P]>
        }
      >
    >


  export type GlobalSessionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    refreshToken?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    user?: boolean | GlobalUserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["globalSession"]>

  export type GlobalSessionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    refreshToken?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    user?: boolean | GlobalUserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["globalSession"]>

  export type GlobalSessionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    refreshToken?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    user?: boolean | GlobalUserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["globalSession"]>

  export type GlobalSessionSelectScalar = {
    id?: boolean
    userId?: boolean
    refreshToken?: boolean
    expiresAt?: boolean
    createdAt?: boolean
  }

  export type GlobalSessionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "refreshToken" | "expiresAt" | "createdAt", ExtArgs["result"]["globalSession"]>
  export type GlobalSessionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | GlobalUserDefaultArgs<ExtArgs>
  }
  export type GlobalSessionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | GlobalUserDefaultArgs<ExtArgs>
  }
  export type GlobalSessionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | GlobalUserDefaultArgs<ExtArgs>
  }

  export type $GlobalSessionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "GlobalSession"
    objects: {
      user: Prisma.$GlobalUserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      refreshToken: string
      expiresAt: Date
      createdAt: Date
    }, ExtArgs["result"]["globalSession"]>
    composites: {}
  }

  type GlobalSessionGetPayload<S extends boolean | null | undefined | GlobalSessionDefaultArgs> = $Result.GetResult<Prisma.$GlobalSessionPayload, S>

  type GlobalSessionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<GlobalSessionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: GlobalSessionCountAggregateInputType | true
    }

  export interface GlobalSessionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['GlobalSession'], meta: { name: 'GlobalSession' } }
    /**
     * Find zero or one GlobalSession that matches the filter.
     * @param {GlobalSessionFindUniqueArgs} args - Arguments to find a GlobalSession
     * @example
     * // Get one GlobalSession
     * const globalSession = await prisma.globalSession.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends GlobalSessionFindUniqueArgs>(args: SelectSubset<T, GlobalSessionFindUniqueArgs<ExtArgs>>): Prisma__GlobalSessionClient<$Result.GetResult<Prisma.$GlobalSessionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one GlobalSession that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {GlobalSessionFindUniqueOrThrowArgs} args - Arguments to find a GlobalSession
     * @example
     * // Get one GlobalSession
     * const globalSession = await prisma.globalSession.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends GlobalSessionFindUniqueOrThrowArgs>(args: SelectSubset<T, GlobalSessionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__GlobalSessionClient<$Result.GetResult<Prisma.$GlobalSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GlobalSession that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GlobalSessionFindFirstArgs} args - Arguments to find a GlobalSession
     * @example
     * // Get one GlobalSession
     * const globalSession = await prisma.globalSession.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends GlobalSessionFindFirstArgs>(args?: SelectSubset<T, GlobalSessionFindFirstArgs<ExtArgs>>): Prisma__GlobalSessionClient<$Result.GetResult<Prisma.$GlobalSessionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first GlobalSession that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GlobalSessionFindFirstOrThrowArgs} args - Arguments to find a GlobalSession
     * @example
     * // Get one GlobalSession
     * const globalSession = await prisma.globalSession.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends GlobalSessionFindFirstOrThrowArgs>(args?: SelectSubset<T, GlobalSessionFindFirstOrThrowArgs<ExtArgs>>): Prisma__GlobalSessionClient<$Result.GetResult<Prisma.$GlobalSessionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more GlobalSessions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GlobalSessionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all GlobalSessions
     * const globalSessions = await prisma.globalSession.findMany()
     * 
     * // Get first 10 GlobalSessions
     * const globalSessions = await prisma.globalSession.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const globalSessionWithIdOnly = await prisma.globalSession.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends GlobalSessionFindManyArgs>(args?: SelectSubset<T, GlobalSessionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GlobalSessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a GlobalSession.
     * @param {GlobalSessionCreateArgs} args - Arguments to create a GlobalSession.
     * @example
     * // Create one GlobalSession
     * const GlobalSession = await prisma.globalSession.create({
     *   data: {
     *     // ... data to create a GlobalSession
     *   }
     * })
     * 
     */
    create<T extends GlobalSessionCreateArgs>(args: SelectSubset<T, GlobalSessionCreateArgs<ExtArgs>>): Prisma__GlobalSessionClient<$Result.GetResult<Prisma.$GlobalSessionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many GlobalSessions.
     * @param {GlobalSessionCreateManyArgs} args - Arguments to create many GlobalSessions.
     * @example
     * // Create many GlobalSessions
     * const globalSession = await prisma.globalSession.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends GlobalSessionCreateManyArgs>(args?: SelectSubset<T, GlobalSessionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many GlobalSessions and returns the data saved in the database.
     * @param {GlobalSessionCreateManyAndReturnArgs} args - Arguments to create many GlobalSessions.
     * @example
     * // Create many GlobalSessions
     * const globalSession = await prisma.globalSession.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many GlobalSessions and only return the `id`
     * const globalSessionWithIdOnly = await prisma.globalSession.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends GlobalSessionCreateManyAndReturnArgs>(args?: SelectSubset<T, GlobalSessionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GlobalSessionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a GlobalSession.
     * @param {GlobalSessionDeleteArgs} args - Arguments to delete one GlobalSession.
     * @example
     * // Delete one GlobalSession
     * const GlobalSession = await prisma.globalSession.delete({
     *   where: {
     *     // ... filter to delete one GlobalSession
     *   }
     * })
     * 
     */
    delete<T extends GlobalSessionDeleteArgs>(args: SelectSubset<T, GlobalSessionDeleteArgs<ExtArgs>>): Prisma__GlobalSessionClient<$Result.GetResult<Prisma.$GlobalSessionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one GlobalSession.
     * @param {GlobalSessionUpdateArgs} args - Arguments to update one GlobalSession.
     * @example
     * // Update one GlobalSession
     * const globalSession = await prisma.globalSession.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends GlobalSessionUpdateArgs>(args: SelectSubset<T, GlobalSessionUpdateArgs<ExtArgs>>): Prisma__GlobalSessionClient<$Result.GetResult<Prisma.$GlobalSessionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more GlobalSessions.
     * @param {GlobalSessionDeleteManyArgs} args - Arguments to filter GlobalSessions to delete.
     * @example
     * // Delete a few GlobalSessions
     * const { count } = await prisma.globalSession.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends GlobalSessionDeleteManyArgs>(args?: SelectSubset<T, GlobalSessionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GlobalSessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GlobalSessionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many GlobalSessions
     * const globalSession = await prisma.globalSession.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends GlobalSessionUpdateManyArgs>(args: SelectSubset<T, GlobalSessionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more GlobalSessions and returns the data updated in the database.
     * @param {GlobalSessionUpdateManyAndReturnArgs} args - Arguments to update many GlobalSessions.
     * @example
     * // Update many GlobalSessions
     * const globalSession = await prisma.globalSession.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more GlobalSessions and only return the `id`
     * const globalSessionWithIdOnly = await prisma.globalSession.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends GlobalSessionUpdateManyAndReturnArgs>(args: SelectSubset<T, GlobalSessionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GlobalSessionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one GlobalSession.
     * @param {GlobalSessionUpsertArgs} args - Arguments to update or create a GlobalSession.
     * @example
     * // Update or create a GlobalSession
     * const globalSession = await prisma.globalSession.upsert({
     *   create: {
     *     // ... data to create a GlobalSession
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the GlobalSession we want to update
     *   }
     * })
     */
    upsert<T extends GlobalSessionUpsertArgs>(args: SelectSubset<T, GlobalSessionUpsertArgs<ExtArgs>>): Prisma__GlobalSessionClient<$Result.GetResult<Prisma.$GlobalSessionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of GlobalSessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GlobalSessionCountArgs} args - Arguments to filter GlobalSessions to count.
     * @example
     * // Count the number of GlobalSessions
     * const count = await prisma.globalSession.count({
     *   where: {
     *     // ... the filter for the GlobalSessions we want to count
     *   }
     * })
    **/
    count<T extends GlobalSessionCountArgs>(
      args?: Subset<T, GlobalSessionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], GlobalSessionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a GlobalSession.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GlobalSessionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends GlobalSessionAggregateArgs>(args: Subset<T, GlobalSessionAggregateArgs>): Prisma.PrismaPromise<GetGlobalSessionAggregateType<T>>

    /**
     * Group by GlobalSession.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GlobalSessionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends GlobalSessionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: GlobalSessionGroupByArgs['orderBy'] }
        : { orderBy?: GlobalSessionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, GlobalSessionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGlobalSessionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the GlobalSession model
   */
  readonly fields: GlobalSessionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for GlobalSession.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__GlobalSessionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends GlobalUserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, GlobalUserDefaultArgs<ExtArgs>>): Prisma__GlobalUserClient<$Result.GetResult<Prisma.$GlobalUserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the GlobalSession model
   */
  interface GlobalSessionFieldRefs {
    readonly id: FieldRef<"GlobalSession", 'String'>
    readonly userId: FieldRef<"GlobalSession", 'String'>
    readonly refreshToken: FieldRef<"GlobalSession", 'String'>
    readonly expiresAt: FieldRef<"GlobalSession", 'DateTime'>
    readonly createdAt: FieldRef<"GlobalSession", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * GlobalSession findUnique
   */
  export type GlobalSessionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalSession
     */
    select?: GlobalSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalSession
     */
    omit?: GlobalSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalSessionInclude<ExtArgs> | null
    /**
     * Filter, which GlobalSession to fetch.
     */
    where: GlobalSessionWhereUniqueInput
  }

  /**
   * GlobalSession findUniqueOrThrow
   */
  export type GlobalSessionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalSession
     */
    select?: GlobalSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalSession
     */
    omit?: GlobalSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalSessionInclude<ExtArgs> | null
    /**
     * Filter, which GlobalSession to fetch.
     */
    where: GlobalSessionWhereUniqueInput
  }

  /**
   * GlobalSession findFirst
   */
  export type GlobalSessionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalSession
     */
    select?: GlobalSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalSession
     */
    omit?: GlobalSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalSessionInclude<ExtArgs> | null
    /**
     * Filter, which GlobalSession to fetch.
     */
    where?: GlobalSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GlobalSessions to fetch.
     */
    orderBy?: GlobalSessionOrderByWithRelationInput | GlobalSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GlobalSessions.
     */
    cursor?: GlobalSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GlobalSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GlobalSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GlobalSessions.
     */
    distinct?: GlobalSessionScalarFieldEnum | GlobalSessionScalarFieldEnum[]
  }

  /**
   * GlobalSession findFirstOrThrow
   */
  export type GlobalSessionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalSession
     */
    select?: GlobalSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalSession
     */
    omit?: GlobalSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalSessionInclude<ExtArgs> | null
    /**
     * Filter, which GlobalSession to fetch.
     */
    where?: GlobalSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GlobalSessions to fetch.
     */
    orderBy?: GlobalSessionOrderByWithRelationInput | GlobalSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for GlobalSessions.
     */
    cursor?: GlobalSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GlobalSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GlobalSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of GlobalSessions.
     */
    distinct?: GlobalSessionScalarFieldEnum | GlobalSessionScalarFieldEnum[]
  }

  /**
   * GlobalSession findMany
   */
  export type GlobalSessionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalSession
     */
    select?: GlobalSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalSession
     */
    omit?: GlobalSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalSessionInclude<ExtArgs> | null
    /**
     * Filter, which GlobalSessions to fetch.
     */
    where?: GlobalSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of GlobalSessions to fetch.
     */
    orderBy?: GlobalSessionOrderByWithRelationInput | GlobalSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing GlobalSessions.
     */
    cursor?: GlobalSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` GlobalSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` GlobalSessions.
     */
    skip?: number
    distinct?: GlobalSessionScalarFieldEnum | GlobalSessionScalarFieldEnum[]
  }

  /**
   * GlobalSession create
   */
  export type GlobalSessionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalSession
     */
    select?: GlobalSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalSession
     */
    omit?: GlobalSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalSessionInclude<ExtArgs> | null
    /**
     * The data needed to create a GlobalSession.
     */
    data: XOR<GlobalSessionCreateInput, GlobalSessionUncheckedCreateInput>
  }

  /**
   * GlobalSession createMany
   */
  export type GlobalSessionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many GlobalSessions.
     */
    data: GlobalSessionCreateManyInput | GlobalSessionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * GlobalSession createManyAndReturn
   */
  export type GlobalSessionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalSession
     */
    select?: GlobalSessionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalSession
     */
    omit?: GlobalSessionOmit<ExtArgs> | null
    /**
     * The data used to create many GlobalSessions.
     */
    data: GlobalSessionCreateManyInput | GlobalSessionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalSessionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * GlobalSession update
   */
  export type GlobalSessionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalSession
     */
    select?: GlobalSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalSession
     */
    omit?: GlobalSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalSessionInclude<ExtArgs> | null
    /**
     * The data needed to update a GlobalSession.
     */
    data: XOR<GlobalSessionUpdateInput, GlobalSessionUncheckedUpdateInput>
    /**
     * Choose, which GlobalSession to update.
     */
    where: GlobalSessionWhereUniqueInput
  }

  /**
   * GlobalSession updateMany
   */
  export type GlobalSessionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update GlobalSessions.
     */
    data: XOR<GlobalSessionUpdateManyMutationInput, GlobalSessionUncheckedUpdateManyInput>
    /**
     * Filter which GlobalSessions to update
     */
    where?: GlobalSessionWhereInput
    /**
     * Limit how many GlobalSessions to update.
     */
    limit?: number
  }

  /**
   * GlobalSession updateManyAndReturn
   */
  export type GlobalSessionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalSession
     */
    select?: GlobalSessionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalSession
     */
    omit?: GlobalSessionOmit<ExtArgs> | null
    /**
     * The data used to update GlobalSessions.
     */
    data: XOR<GlobalSessionUpdateManyMutationInput, GlobalSessionUncheckedUpdateManyInput>
    /**
     * Filter which GlobalSessions to update
     */
    where?: GlobalSessionWhereInput
    /**
     * Limit how many GlobalSessions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalSessionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * GlobalSession upsert
   */
  export type GlobalSessionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalSession
     */
    select?: GlobalSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalSession
     */
    omit?: GlobalSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalSessionInclude<ExtArgs> | null
    /**
     * The filter to search for the GlobalSession to update in case it exists.
     */
    where: GlobalSessionWhereUniqueInput
    /**
     * In case the GlobalSession found by the `where` argument doesn't exist, create a new GlobalSession with this data.
     */
    create: XOR<GlobalSessionCreateInput, GlobalSessionUncheckedCreateInput>
    /**
     * In case the GlobalSession was found with the provided `where` argument, update it with this data.
     */
    update: XOR<GlobalSessionUpdateInput, GlobalSessionUncheckedUpdateInput>
  }

  /**
   * GlobalSession delete
   */
  export type GlobalSessionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalSession
     */
    select?: GlobalSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalSession
     */
    omit?: GlobalSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalSessionInclude<ExtArgs> | null
    /**
     * Filter which GlobalSession to delete.
     */
    where: GlobalSessionWhereUniqueInput
  }

  /**
   * GlobalSession deleteMany
   */
  export type GlobalSessionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which GlobalSessions to delete
     */
    where?: GlobalSessionWhereInput
    /**
     * Limit how many GlobalSessions to delete.
     */
    limit?: number
  }

  /**
   * GlobalSession without action
   */
  export type GlobalSessionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GlobalSession
     */
    select?: GlobalSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the GlobalSession
     */
    omit?: GlobalSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GlobalSessionInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const CompanyScalarFieldEnum: {
    id: 'id',
    code: 'code',
    name: 'name',
    outletCount: 'outletCount',
    databaseType: 'databaseType',
    databaseUrl: 'databaseUrl',
    isActive: 'isActive',
    createdAt: 'createdAt'
  };

  export type CompanyScalarFieldEnum = (typeof CompanyScalarFieldEnum)[keyof typeof CompanyScalarFieldEnum]


  export const GlobalUserScalarFieldEnum: {
    id: 'id',
    email: 'email',
    password: 'password',
    role: 'role',
    isActive: 'isActive',
    createdAt: 'createdAt'
  };

  export type GlobalUserScalarFieldEnum = (typeof GlobalUserScalarFieldEnum)[keyof typeof GlobalUserScalarFieldEnum]


  export const GlobalSessionScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    refreshToken: 'refreshToken',
    expiresAt: 'expiresAt',
    createdAt: 'createdAt'
  };

  export type GlobalSessionScalarFieldEnum = (typeof GlobalSessionScalarFieldEnum)[keyof typeof GlobalSessionScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'DatabaseType'
   */
  export type EnumDatabaseTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DatabaseType'>
    


  /**
   * Reference to a field of type 'DatabaseType[]'
   */
  export type ListEnumDatabaseTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DatabaseType[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'GlobalRole'
   */
  export type EnumGlobalRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'GlobalRole'>
    


  /**
   * Reference to a field of type 'GlobalRole[]'
   */
  export type ListEnumGlobalRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'GlobalRole[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type CompanyWhereInput = {
    AND?: CompanyWhereInput | CompanyWhereInput[]
    OR?: CompanyWhereInput[]
    NOT?: CompanyWhereInput | CompanyWhereInput[]
    id?: StringFilter<"Company"> | string
    code?: StringFilter<"Company"> | string
    name?: StringFilter<"Company"> | string
    outletCount?: IntFilter<"Company"> | number
    databaseType?: EnumDatabaseTypeFilter<"Company"> | $Enums.DatabaseType
    databaseUrl?: StringFilter<"Company"> | string
    isActive?: BoolFilter<"Company"> | boolean
    createdAt?: DateTimeFilter<"Company"> | Date | string
  }

  export type CompanyOrderByWithRelationInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    outletCount?: SortOrder
    databaseType?: SortOrder
    databaseUrl?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
  }

  export type CompanyWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    code?: string
    AND?: CompanyWhereInput | CompanyWhereInput[]
    OR?: CompanyWhereInput[]
    NOT?: CompanyWhereInput | CompanyWhereInput[]
    name?: StringFilter<"Company"> | string
    outletCount?: IntFilter<"Company"> | number
    databaseType?: EnumDatabaseTypeFilter<"Company"> | $Enums.DatabaseType
    databaseUrl?: StringFilter<"Company"> | string
    isActive?: BoolFilter<"Company"> | boolean
    createdAt?: DateTimeFilter<"Company"> | Date | string
  }, "id" | "code">

  export type CompanyOrderByWithAggregationInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    outletCount?: SortOrder
    databaseType?: SortOrder
    databaseUrl?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    _count?: CompanyCountOrderByAggregateInput
    _avg?: CompanyAvgOrderByAggregateInput
    _max?: CompanyMaxOrderByAggregateInput
    _min?: CompanyMinOrderByAggregateInput
    _sum?: CompanySumOrderByAggregateInput
  }

  export type CompanyScalarWhereWithAggregatesInput = {
    AND?: CompanyScalarWhereWithAggregatesInput | CompanyScalarWhereWithAggregatesInput[]
    OR?: CompanyScalarWhereWithAggregatesInput[]
    NOT?: CompanyScalarWhereWithAggregatesInput | CompanyScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Company"> | string
    code?: StringWithAggregatesFilter<"Company"> | string
    name?: StringWithAggregatesFilter<"Company"> | string
    outletCount?: IntWithAggregatesFilter<"Company"> | number
    databaseType?: EnumDatabaseTypeWithAggregatesFilter<"Company"> | $Enums.DatabaseType
    databaseUrl?: StringWithAggregatesFilter<"Company"> | string
    isActive?: BoolWithAggregatesFilter<"Company"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Company"> | Date | string
  }

  export type GlobalUserWhereInput = {
    AND?: GlobalUserWhereInput | GlobalUserWhereInput[]
    OR?: GlobalUserWhereInput[]
    NOT?: GlobalUserWhereInput | GlobalUserWhereInput[]
    id?: StringFilter<"GlobalUser"> | string
    email?: StringFilter<"GlobalUser"> | string
    password?: StringFilter<"GlobalUser"> | string
    role?: EnumGlobalRoleFilter<"GlobalUser"> | $Enums.GlobalRole
    isActive?: BoolFilter<"GlobalUser"> | boolean
    createdAt?: DateTimeFilter<"GlobalUser"> | Date | string
    sessions?: GlobalSessionListRelationFilter
  }

  export type GlobalUserOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    sessions?: GlobalSessionOrderByRelationAggregateInput
  }

  export type GlobalUserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: GlobalUserWhereInput | GlobalUserWhereInput[]
    OR?: GlobalUserWhereInput[]
    NOT?: GlobalUserWhereInput | GlobalUserWhereInput[]
    password?: StringFilter<"GlobalUser"> | string
    role?: EnumGlobalRoleFilter<"GlobalUser"> | $Enums.GlobalRole
    isActive?: BoolFilter<"GlobalUser"> | boolean
    createdAt?: DateTimeFilter<"GlobalUser"> | Date | string
    sessions?: GlobalSessionListRelationFilter
  }, "id" | "email">

  export type GlobalUserOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    _count?: GlobalUserCountOrderByAggregateInput
    _max?: GlobalUserMaxOrderByAggregateInput
    _min?: GlobalUserMinOrderByAggregateInput
  }

  export type GlobalUserScalarWhereWithAggregatesInput = {
    AND?: GlobalUserScalarWhereWithAggregatesInput | GlobalUserScalarWhereWithAggregatesInput[]
    OR?: GlobalUserScalarWhereWithAggregatesInput[]
    NOT?: GlobalUserScalarWhereWithAggregatesInput | GlobalUserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"GlobalUser"> | string
    email?: StringWithAggregatesFilter<"GlobalUser"> | string
    password?: StringWithAggregatesFilter<"GlobalUser"> | string
    role?: EnumGlobalRoleWithAggregatesFilter<"GlobalUser"> | $Enums.GlobalRole
    isActive?: BoolWithAggregatesFilter<"GlobalUser"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"GlobalUser"> | Date | string
  }

  export type GlobalSessionWhereInput = {
    AND?: GlobalSessionWhereInput | GlobalSessionWhereInput[]
    OR?: GlobalSessionWhereInput[]
    NOT?: GlobalSessionWhereInput | GlobalSessionWhereInput[]
    id?: StringFilter<"GlobalSession"> | string
    userId?: StringFilter<"GlobalSession"> | string
    refreshToken?: StringFilter<"GlobalSession"> | string
    expiresAt?: DateTimeFilter<"GlobalSession"> | Date | string
    createdAt?: DateTimeFilter<"GlobalSession"> | Date | string
    user?: XOR<GlobalUserScalarRelationFilter, GlobalUserWhereInput>
  }

  export type GlobalSessionOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    refreshToken?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
    user?: GlobalUserOrderByWithRelationInput
  }

  export type GlobalSessionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    refreshToken?: string
    AND?: GlobalSessionWhereInput | GlobalSessionWhereInput[]
    OR?: GlobalSessionWhereInput[]
    NOT?: GlobalSessionWhereInput | GlobalSessionWhereInput[]
    userId?: StringFilter<"GlobalSession"> | string
    expiresAt?: DateTimeFilter<"GlobalSession"> | Date | string
    createdAt?: DateTimeFilter<"GlobalSession"> | Date | string
    user?: XOR<GlobalUserScalarRelationFilter, GlobalUserWhereInput>
  }, "id" | "refreshToken">

  export type GlobalSessionOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    refreshToken?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
    _count?: GlobalSessionCountOrderByAggregateInput
    _max?: GlobalSessionMaxOrderByAggregateInput
    _min?: GlobalSessionMinOrderByAggregateInput
  }

  export type GlobalSessionScalarWhereWithAggregatesInput = {
    AND?: GlobalSessionScalarWhereWithAggregatesInput | GlobalSessionScalarWhereWithAggregatesInput[]
    OR?: GlobalSessionScalarWhereWithAggregatesInput[]
    NOT?: GlobalSessionScalarWhereWithAggregatesInput | GlobalSessionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"GlobalSession"> | string
    userId?: StringWithAggregatesFilter<"GlobalSession"> | string
    refreshToken?: StringWithAggregatesFilter<"GlobalSession"> | string
    expiresAt?: DateTimeWithAggregatesFilter<"GlobalSession"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"GlobalSession"> | Date | string
  }

  export type CompanyCreateInput = {
    id?: string
    code: string
    name: string
    outletCount?: number
    databaseType: $Enums.DatabaseType
    databaseUrl: string
    isActive?: boolean
    createdAt?: Date | string
  }

  export type CompanyUncheckedCreateInput = {
    id?: string
    code: string
    name: string
    outletCount?: number
    databaseType: $Enums.DatabaseType
    databaseUrl: string
    isActive?: boolean
    createdAt?: Date | string
  }

  export type CompanyUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    outletCount?: IntFieldUpdateOperationsInput | number
    databaseType?: EnumDatabaseTypeFieldUpdateOperationsInput | $Enums.DatabaseType
    databaseUrl?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CompanyUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    outletCount?: IntFieldUpdateOperationsInput | number
    databaseType?: EnumDatabaseTypeFieldUpdateOperationsInput | $Enums.DatabaseType
    databaseUrl?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CompanyCreateManyInput = {
    id?: string
    code: string
    name: string
    outletCount?: number
    databaseType: $Enums.DatabaseType
    databaseUrl: string
    isActive?: boolean
    createdAt?: Date | string
  }

  export type CompanyUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    outletCount?: IntFieldUpdateOperationsInput | number
    databaseType?: EnumDatabaseTypeFieldUpdateOperationsInput | $Enums.DatabaseType
    databaseUrl?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CompanyUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    code?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    outletCount?: IntFieldUpdateOperationsInput | number
    databaseType?: EnumDatabaseTypeFieldUpdateOperationsInput | $Enums.DatabaseType
    databaseUrl?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GlobalUserCreateInput = {
    id?: string
    email: string
    password: string
    role: $Enums.GlobalRole
    isActive?: boolean
    createdAt?: Date | string
    sessions?: GlobalSessionCreateNestedManyWithoutUserInput
  }

  export type GlobalUserUncheckedCreateInput = {
    id?: string
    email: string
    password: string
    role: $Enums.GlobalRole
    isActive?: boolean
    createdAt?: Date | string
    sessions?: GlobalSessionUncheckedCreateNestedManyWithoutUserInput
  }

  export type GlobalUserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumGlobalRoleFieldUpdateOperationsInput | $Enums.GlobalRole
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sessions?: GlobalSessionUpdateManyWithoutUserNestedInput
  }

  export type GlobalUserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumGlobalRoleFieldUpdateOperationsInput | $Enums.GlobalRole
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sessions?: GlobalSessionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type GlobalUserCreateManyInput = {
    id?: string
    email: string
    password: string
    role: $Enums.GlobalRole
    isActive?: boolean
    createdAt?: Date | string
  }

  export type GlobalUserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumGlobalRoleFieldUpdateOperationsInput | $Enums.GlobalRole
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GlobalUserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumGlobalRoleFieldUpdateOperationsInput | $Enums.GlobalRole
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GlobalSessionCreateInput = {
    id?: string
    refreshToken: string
    expiresAt: Date | string
    createdAt?: Date | string
    user: GlobalUserCreateNestedOneWithoutSessionsInput
  }

  export type GlobalSessionUncheckedCreateInput = {
    id?: string
    userId: string
    refreshToken: string
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type GlobalSessionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    refreshToken?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: GlobalUserUpdateOneRequiredWithoutSessionsNestedInput
  }

  export type GlobalSessionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    refreshToken?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GlobalSessionCreateManyInput = {
    id?: string
    userId: string
    refreshToken: string
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type GlobalSessionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    refreshToken?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GlobalSessionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    refreshToken?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type EnumDatabaseTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.DatabaseType | EnumDatabaseTypeFieldRefInput<$PrismaModel>
    in?: $Enums.DatabaseType[] | ListEnumDatabaseTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.DatabaseType[] | ListEnumDatabaseTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumDatabaseTypeFilter<$PrismaModel> | $Enums.DatabaseType
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type CompanyCountOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    outletCount?: SortOrder
    databaseType?: SortOrder
    databaseUrl?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
  }

  export type CompanyAvgOrderByAggregateInput = {
    outletCount?: SortOrder
  }

  export type CompanyMaxOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    outletCount?: SortOrder
    databaseType?: SortOrder
    databaseUrl?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
  }

  export type CompanyMinOrderByAggregateInput = {
    id?: SortOrder
    code?: SortOrder
    name?: SortOrder
    outletCount?: SortOrder
    databaseType?: SortOrder
    databaseUrl?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
  }

  export type CompanySumOrderByAggregateInput = {
    outletCount?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type EnumDatabaseTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DatabaseType | EnumDatabaseTypeFieldRefInput<$PrismaModel>
    in?: $Enums.DatabaseType[] | ListEnumDatabaseTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.DatabaseType[] | ListEnumDatabaseTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumDatabaseTypeWithAggregatesFilter<$PrismaModel> | $Enums.DatabaseType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDatabaseTypeFilter<$PrismaModel>
    _max?: NestedEnumDatabaseTypeFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type EnumGlobalRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.GlobalRole | EnumGlobalRoleFieldRefInput<$PrismaModel>
    in?: $Enums.GlobalRole[] | ListEnumGlobalRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.GlobalRole[] | ListEnumGlobalRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumGlobalRoleFilter<$PrismaModel> | $Enums.GlobalRole
  }

  export type GlobalSessionListRelationFilter = {
    every?: GlobalSessionWhereInput
    some?: GlobalSessionWhereInput
    none?: GlobalSessionWhereInput
  }

  export type GlobalSessionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type GlobalUserCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
  }

  export type GlobalUserMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
  }

  export type GlobalUserMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    role?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
  }

  export type EnumGlobalRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.GlobalRole | EnumGlobalRoleFieldRefInput<$PrismaModel>
    in?: $Enums.GlobalRole[] | ListEnumGlobalRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.GlobalRole[] | ListEnumGlobalRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumGlobalRoleWithAggregatesFilter<$PrismaModel> | $Enums.GlobalRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumGlobalRoleFilter<$PrismaModel>
    _max?: NestedEnumGlobalRoleFilter<$PrismaModel>
  }

  export type GlobalUserScalarRelationFilter = {
    is?: GlobalUserWhereInput
    isNot?: GlobalUserWhereInput
  }

  export type GlobalSessionCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    refreshToken?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type GlobalSessionMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    refreshToken?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type GlobalSessionMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    refreshToken?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type EnumDatabaseTypeFieldUpdateOperationsInput = {
    set?: $Enums.DatabaseType
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type GlobalSessionCreateNestedManyWithoutUserInput = {
    create?: XOR<GlobalSessionCreateWithoutUserInput, GlobalSessionUncheckedCreateWithoutUserInput> | GlobalSessionCreateWithoutUserInput[] | GlobalSessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: GlobalSessionCreateOrConnectWithoutUserInput | GlobalSessionCreateOrConnectWithoutUserInput[]
    createMany?: GlobalSessionCreateManyUserInputEnvelope
    connect?: GlobalSessionWhereUniqueInput | GlobalSessionWhereUniqueInput[]
  }

  export type GlobalSessionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<GlobalSessionCreateWithoutUserInput, GlobalSessionUncheckedCreateWithoutUserInput> | GlobalSessionCreateWithoutUserInput[] | GlobalSessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: GlobalSessionCreateOrConnectWithoutUserInput | GlobalSessionCreateOrConnectWithoutUserInput[]
    createMany?: GlobalSessionCreateManyUserInputEnvelope
    connect?: GlobalSessionWhereUniqueInput | GlobalSessionWhereUniqueInput[]
  }

  export type EnumGlobalRoleFieldUpdateOperationsInput = {
    set?: $Enums.GlobalRole
  }

  export type GlobalSessionUpdateManyWithoutUserNestedInput = {
    create?: XOR<GlobalSessionCreateWithoutUserInput, GlobalSessionUncheckedCreateWithoutUserInput> | GlobalSessionCreateWithoutUserInput[] | GlobalSessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: GlobalSessionCreateOrConnectWithoutUserInput | GlobalSessionCreateOrConnectWithoutUserInput[]
    upsert?: GlobalSessionUpsertWithWhereUniqueWithoutUserInput | GlobalSessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: GlobalSessionCreateManyUserInputEnvelope
    set?: GlobalSessionWhereUniqueInput | GlobalSessionWhereUniqueInput[]
    disconnect?: GlobalSessionWhereUniqueInput | GlobalSessionWhereUniqueInput[]
    delete?: GlobalSessionWhereUniqueInput | GlobalSessionWhereUniqueInput[]
    connect?: GlobalSessionWhereUniqueInput | GlobalSessionWhereUniqueInput[]
    update?: GlobalSessionUpdateWithWhereUniqueWithoutUserInput | GlobalSessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: GlobalSessionUpdateManyWithWhereWithoutUserInput | GlobalSessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: GlobalSessionScalarWhereInput | GlobalSessionScalarWhereInput[]
  }

  export type GlobalSessionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<GlobalSessionCreateWithoutUserInput, GlobalSessionUncheckedCreateWithoutUserInput> | GlobalSessionCreateWithoutUserInput[] | GlobalSessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: GlobalSessionCreateOrConnectWithoutUserInput | GlobalSessionCreateOrConnectWithoutUserInput[]
    upsert?: GlobalSessionUpsertWithWhereUniqueWithoutUserInput | GlobalSessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: GlobalSessionCreateManyUserInputEnvelope
    set?: GlobalSessionWhereUniqueInput | GlobalSessionWhereUniqueInput[]
    disconnect?: GlobalSessionWhereUniqueInput | GlobalSessionWhereUniqueInput[]
    delete?: GlobalSessionWhereUniqueInput | GlobalSessionWhereUniqueInput[]
    connect?: GlobalSessionWhereUniqueInput | GlobalSessionWhereUniqueInput[]
    update?: GlobalSessionUpdateWithWhereUniqueWithoutUserInput | GlobalSessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: GlobalSessionUpdateManyWithWhereWithoutUserInput | GlobalSessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: GlobalSessionScalarWhereInput | GlobalSessionScalarWhereInput[]
  }

  export type GlobalUserCreateNestedOneWithoutSessionsInput = {
    create?: XOR<GlobalUserCreateWithoutSessionsInput, GlobalUserUncheckedCreateWithoutSessionsInput>
    connectOrCreate?: GlobalUserCreateOrConnectWithoutSessionsInput
    connect?: GlobalUserWhereUniqueInput
  }

  export type GlobalUserUpdateOneRequiredWithoutSessionsNestedInput = {
    create?: XOR<GlobalUserCreateWithoutSessionsInput, GlobalUserUncheckedCreateWithoutSessionsInput>
    connectOrCreate?: GlobalUserCreateOrConnectWithoutSessionsInput
    upsert?: GlobalUserUpsertWithoutSessionsInput
    connect?: GlobalUserWhereUniqueInput
    update?: XOR<XOR<GlobalUserUpdateToOneWithWhereWithoutSessionsInput, GlobalUserUpdateWithoutSessionsInput>, GlobalUserUncheckedUpdateWithoutSessionsInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedEnumDatabaseTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.DatabaseType | EnumDatabaseTypeFieldRefInput<$PrismaModel>
    in?: $Enums.DatabaseType[] | ListEnumDatabaseTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.DatabaseType[] | ListEnumDatabaseTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumDatabaseTypeFilter<$PrismaModel> | $Enums.DatabaseType
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedEnumDatabaseTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.DatabaseType | EnumDatabaseTypeFieldRefInput<$PrismaModel>
    in?: $Enums.DatabaseType[] | ListEnumDatabaseTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.DatabaseType[] | ListEnumDatabaseTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumDatabaseTypeWithAggregatesFilter<$PrismaModel> | $Enums.DatabaseType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumDatabaseTypeFilter<$PrismaModel>
    _max?: NestedEnumDatabaseTypeFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumGlobalRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.GlobalRole | EnumGlobalRoleFieldRefInput<$PrismaModel>
    in?: $Enums.GlobalRole[] | ListEnumGlobalRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.GlobalRole[] | ListEnumGlobalRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumGlobalRoleFilter<$PrismaModel> | $Enums.GlobalRole
  }

  export type NestedEnumGlobalRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.GlobalRole | EnumGlobalRoleFieldRefInput<$PrismaModel>
    in?: $Enums.GlobalRole[] | ListEnumGlobalRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.GlobalRole[] | ListEnumGlobalRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumGlobalRoleWithAggregatesFilter<$PrismaModel> | $Enums.GlobalRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumGlobalRoleFilter<$PrismaModel>
    _max?: NestedEnumGlobalRoleFilter<$PrismaModel>
  }

  export type GlobalSessionCreateWithoutUserInput = {
    id?: string
    refreshToken: string
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type GlobalSessionUncheckedCreateWithoutUserInput = {
    id?: string
    refreshToken: string
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type GlobalSessionCreateOrConnectWithoutUserInput = {
    where: GlobalSessionWhereUniqueInput
    create: XOR<GlobalSessionCreateWithoutUserInput, GlobalSessionUncheckedCreateWithoutUserInput>
  }

  export type GlobalSessionCreateManyUserInputEnvelope = {
    data: GlobalSessionCreateManyUserInput | GlobalSessionCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type GlobalSessionUpsertWithWhereUniqueWithoutUserInput = {
    where: GlobalSessionWhereUniqueInput
    update: XOR<GlobalSessionUpdateWithoutUserInput, GlobalSessionUncheckedUpdateWithoutUserInput>
    create: XOR<GlobalSessionCreateWithoutUserInput, GlobalSessionUncheckedCreateWithoutUserInput>
  }

  export type GlobalSessionUpdateWithWhereUniqueWithoutUserInput = {
    where: GlobalSessionWhereUniqueInput
    data: XOR<GlobalSessionUpdateWithoutUserInput, GlobalSessionUncheckedUpdateWithoutUserInput>
  }

  export type GlobalSessionUpdateManyWithWhereWithoutUserInput = {
    where: GlobalSessionScalarWhereInput
    data: XOR<GlobalSessionUpdateManyMutationInput, GlobalSessionUncheckedUpdateManyWithoutUserInput>
  }

  export type GlobalSessionScalarWhereInput = {
    AND?: GlobalSessionScalarWhereInput | GlobalSessionScalarWhereInput[]
    OR?: GlobalSessionScalarWhereInput[]
    NOT?: GlobalSessionScalarWhereInput | GlobalSessionScalarWhereInput[]
    id?: StringFilter<"GlobalSession"> | string
    userId?: StringFilter<"GlobalSession"> | string
    refreshToken?: StringFilter<"GlobalSession"> | string
    expiresAt?: DateTimeFilter<"GlobalSession"> | Date | string
    createdAt?: DateTimeFilter<"GlobalSession"> | Date | string
  }

  export type GlobalUserCreateWithoutSessionsInput = {
    id?: string
    email: string
    password: string
    role: $Enums.GlobalRole
    isActive?: boolean
    createdAt?: Date | string
  }

  export type GlobalUserUncheckedCreateWithoutSessionsInput = {
    id?: string
    email: string
    password: string
    role: $Enums.GlobalRole
    isActive?: boolean
    createdAt?: Date | string
  }

  export type GlobalUserCreateOrConnectWithoutSessionsInput = {
    where: GlobalUserWhereUniqueInput
    create: XOR<GlobalUserCreateWithoutSessionsInput, GlobalUserUncheckedCreateWithoutSessionsInput>
  }

  export type GlobalUserUpsertWithoutSessionsInput = {
    update: XOR<GlobalUserUpdateWithoutSessionsInput, GlobalUserUncheckedUpdateWithoutSessionsInput>
    create: XOR<GlobalUserCreateWithoutSessionsInput, GlobalUserUncheckedCreateWithoutSessionsInput>
    where?: GlobalUserWhereInput
  }

  export type GlobalUserUpdateToOneWithWhereWithoutSessionsInput = {
    where?: GlobalUserWhereInput
    data: XOR<GlobalUserUpdateWithoutSessionsInput, GlobalUserUncheckedUpdateWithoutSessionsInput>
  }

  export type GlobalUserUpdateWithoutSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumGlobalRoleFieldUpdateOperationsInput | $Enums.GlobalRole
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GlobalUserUncheckedUpdateWithoutSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    role?: EnumGlobalRoleFieldUpdateOperationsInput | $Enums.GlobalRole
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GlobalSessionCreateManyUserInput = {
    id?: string
    refreshToken: string
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type GlobalSessionUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    refreshToken?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GlobalSessionUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    refreshToken?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GlobalSessionUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    refreshToken?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}