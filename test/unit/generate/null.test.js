var Test = require('../../support/test-runner');

describe('Query Generation ::', function() {
  describe('NULL operator ::', function() {
    describe('IS NULL ::', function() {
      it('should generate a query when a NULL value is used', function(done) {
        Test({
          query: {
            select: ['*'],
            from: 'users',
            where: {
              and: [
                {
                  updatedAt: null
                }
              ]
            }
          },
          outcomes: [
            {
              dialect: 'postgresql',
              sql: 'select * from "users" where "updatedAt" is null',
              bindings: []
            },
            {
              dialect: 'mysql',
              sql: 'select * from `users` where `updatedAt` is null',
              bindings: []
            },
            {
              dialect: 'sqlite3',
              sql: 'select * from `users` where `updatedAt` is null',
              bindings: []
            },
            {
              dialect: 'oracledb',
              sql: 'select * from "users" where "updatedAt" is null',
              bindings: []
            },
            {
              dialect: 'mariadb',
              sql: 'select * from `users` where `updatedAt` is null',
              bindings: []
            }
          ]
        }, done);
      });
    });

    describe('IS NOT NULL ::', function() {
      it('should generate a query when a NOT NULL value is used', function(done) {
        Test({
          query: {
            select: ['*'],
            from: 'users',
            where: {
              and: [
                {
                  not: {
                    updatedAt: null
                  }
                }
              ]
            }
          },
          outcome: 'select * from "users" where "updatedAt" is not null'
        }, done);
      });

      it('should keep the OR when `!= null` is used in an OR statement', function(done) {
        Test({
          query: {
            select: ['*'],
            from: 'users',
            where: {
              or: [
                { firstName: 'foo' },
                { updatedAt: { '!=': null } },
                { deletedAt: { '!=': null } }
              ]
            }
          },
          outcomes: [
            {
              dialect: 'postgresql',
              sql: 'select * from "users" where "firstName" = $1 or "updatedAt" is not null or "deletedAt" is not null',
              bindings: ['foo']
            },
            {
              dialect: 'mysql',
              sql: 'select * from `users` where `firstName` = ? or `updatedAt` is not null or `deletedAt` is not null',
              bindings: ['foo']
            },
            {
              dialect: 'sqlite3',
              sql: 'select * from `users` where `firstName` = ? or `updatedAt` is not null or `deletedAt` is not null',
              bindings: ['foo']
            },
            {
              dialect: 'oracledb',
              sql: 'select * from "users" where "firstName" = :1 or "updatedAt" is not null or "deletedAt" is not null',
              bindings: ['foo']
            },
            {
              dialect: 'mariadb',
              sql: 'select * from `users` where `firstName` = ? or `updatedAt` is not null or `deletedAt` is not null',
              bindings: ['foo']
            }
          ]
        }, done);
      });

      it('should generate a query when `!= null` is used in an OR nested inside an AND', function(done) {
        Test({
          query: {
            select: ['*'],
            from: 'users',
            where: {
              and: [
                { firstName: 'foo' },
                {
                  or: [
                    { updatedAt: { '!=': null } },
                    { deletedAt: { '!=': null } }
                  ]
                }
              ]
            }
          },
          outcomes: [
            {
              dialect: 'postgresql',
              sql: 'select * from "users" where "firstName" = $1 and ("updatedAt" is not null or "deletedAt" is not null)',
              bindings: ['foo']
            },
            {
              dialect: 'mysql',
              sql: 'select * from `users` where `firstName` = ? and (`updatedAt` is not null or `deletedAt` is not null)',
              bindings: ['foo']
            },
            {
              dialect: 'sqlite3',
              sql: 'select * from `users` where `firstName` = ? and (`updatedAt` is not null or `deletedAt` is not null)',
              bindings: ['foo']
            },
            {
              dialect: 'oracledb',
              sql: 'select * from "users" where "firstName" = :1 and ("updatedAt" is not null or "deletedAt" is not null)',
              bindings: ['foo']
            },
            {
              dialect: 'mariadb',
              sql: 'select * from `users` where `firstName` = ? and (`updatedAt` is not null or `deletedAt` is not null)',
              bindings: ['foo']
            }
          ]
        }, done);
      });

      it('should generate a query when `!= null` is used in an AND nested inside an OR', function(done) {
        Test({
          query: {
            select: ['*'],
            from: 'users',
            where: {
              or: [
                {
                  and: [
                    { updatedAt: { '!=': null } },
                    { age: { '>': 21 } }
                  ]
                },
                { deletedAt: { '!=': null } }
              ]
            }
          },
          outcomes: [
            {
              dialect: 'postgresql',
              sql: 'select * from "users" where ("updatedAt" is not null and "age" > $1) or "deletedAt" is not null',
              bindings: [21]
            },
            {
              dialect: 'mysql',
              sql: 'select * from `users` where (`updatedAt` is not null and `age` > ?) or `deletedAt` is not null',
              bindings: [21]
            },
            {
              dialect: 'sqlite3',
              sql: 'select * from `users` where (`updatedAt` is not null and `age` > ?) or `deletedAt` is not null',
              bindings: [21]
            },
            {
              dialect: 'oracledb',
              sql: 'select * from "users" where ("updatedAt" is not null and "age" > :1) or "deletedAt" is not null',
              bindings: [21]
            },
            {
              dialect: 'mariadb',
              sql: 'select * from `users` where (`updatedAt` is not null and `age` > ?) or `deletedAt` is not null',
              bindings: [21]
            }
          ]
        }, done);
      });
    });
  });
});
