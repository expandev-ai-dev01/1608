/**
 * @summary
 * Global test environment setup and configuration
 *
 * @module tests/testSetup
 */

// Test environment configuration
process.env.NODE_ENV = 'test';
process.env.DB_SERVER = 'localhost';
process.env.DB_PORT = '1433';
process.env.DB_USER = 'sa';
process.env.DB_PASSWORD = 'test_password';
process.env.DB_NAME = 'agenda_contatos_test';
process.env.DB_ENCRYPT = 'false';

// Global test utilities will be added here
