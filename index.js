'use strict';

const transpileBackend = require('./lib/backend/compiler');
const transpileFrontend = require('./lib/frontend/compiler');

/**
 * Titik masuk utama untuk penggunaan wanz-framework secara terprogram.
 * Objek ini mengekspos fungsi-fungsi inti dari framework.
 */
module.exports = {
  /**
   * Mengubah string kode sumber .id (backend) menjadi JavaScript standar.
   * @param {string} sourceCode Kode sumber yang ditulis dalam sintaks .id.
   * @returns {string} Kode JavaScript hasil transpilasi.
   */
  transpileId: transpileBackend,

  /**
   * Mengubah string kode sumber .wz (frontend) menjadi JavaScript standar.
   * @param {string} sourceCode Kode sumber yang ditulis dalam sintaks .wz.
   * @returns {string} Kode JavaScript hasil transpilasi.
   */
  transpileWz: transpileFrontend,
};