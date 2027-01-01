/**
 * Talisman phonetics/soundex tests
 * =================================
 *
 */
import assert from 'assert';
import soundex, {refined} from '../../src/phonetics/soundex';

describe('soundex', function() {

  it('should throw if the given word is not a string.', function() {
    assert.throws(function() {
      soundex([]);
    }, /string/);
  });

  it('should compute the soundex code correctly.', function() {
    const tests = [
      ['R163', 'Rupert'],
      ['R163', 'Robert'],
      ['R150', 'Rubin'],
      ['A261', 'Ashcroft'],
      ['A261', 'Ashcraft'],
      ['T522', 'Tymczak'],
      ['P236', 'Pfister'],
      ['A536', 'Andrew'],
      ['W252', 'Wozniak'],
      ['C423', 'Callister'],
      ['H400', 'Hello'],
      ['M635', 'Martin'],
      ['B656', 'Bernard'],
      ['F600', 'Faure'],
      ['P620', 'Perez'],
      ['G620', 'Gros'],
      ['C120', 'Chapuis'],
      ['B600', 'Boyer'],
      ['G360', 'Gauthier'],
      ['R000', 'Rey'],
      ['B634', 'Barthélémy'],
      ['H560', 'Henry'],
      ['M450', 'Moulin'],
      ['R200', 'Rousseau'],
      ['W252', 'Washington'],
      ['L000', 'Lee'],
      ['L000', 'L'],
      ['G362', 'Gutierrez'],
      ['J250', 'Jackson'],
      ['S150', 'Szczepan']
    ];

    tests.forEach(function([code, word]) {
      assert.strictEqual(soundex(word), code, `${word} => ${code}`);
    });
  });

  it('should compute the refined soundex code correctly.', function() {
    const tests = [
      ['T036084', 'testing'],
      ['T036084', 'TESTING'],
      ['T0', 'The'],
      ['Q03', 'quick'],
      ['B908', 'brown'],
      ['F05', 'fox'],
      ['J08106', 'jumped'],
      ['O209', 'over'],
      ['L050', 'lazy'],
      ['D043', 'dogs'],
      ['L', 'L'],
      ['', '']
    ];

    tests.forEach(function([code, word]) {
      assert.strictEqual(refined(word), code, `${word} => ${code}`);
    });

    const homophones = [
      ['Braz', 'Broz'],
      ['Caren', 'Caron', 'Carren', 'Charon', 'Corain', 'Coram', 'Corran', 'Corrin', 'Corwin', 'Curran', 'Curreen', 'Currin', 'Currom', 'Currum', 'Curwen'],
      ['Hairs', 'Hark', 'Hars', 'Hayers', 'Heers', 'Hiers'],
      ['Lambard', 'Lambart', 'Lambert', 'Lambird', 'Lampaert', 'Lampard', 'Lampart', 'Lamperd', 'Lampert', 'Lamport', 'Limbert', 'Lombard'],
      ['Nolton', 'Noulton']
    ];

    homophones.forEach(function(batch) {
      const first = refined(batch[0]);

      batch.slice(1).forEach(name => assert.strictEqual(first, refined(name)));
    });
  });
});
