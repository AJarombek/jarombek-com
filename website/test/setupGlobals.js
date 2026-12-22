/**
 * Browser globals that are used by React 18 but don't exist in jsdom.
 * @author Andrew Jarombek
 * @since 12/22/2026
 */

const { TextDecoder, TextEncoder } = require('util');

Object.assign(global, { TextDecoder, TextEncoder });
