/**
 * Talisman metrics/canberra
 * ==========================
 *
 * Function computing the Canberra distance.
 *
 * [Reference]: https://en.wikipedia.org/wiki/Canberra_distance
 *
 * [Tags]: metric, vector space.
 */

/**
 * Function returning the Canberra distance between two vectors.
 *
 * @param  {mixed}  a     - The first vector.
 * @param  {mixed}  b     - The second vector.
 * @return {number}       - The Canberra distance between a & b.
 *
 * @throws {Error} The function expects vectors of same dimension.
 */
export default function canberra(a, b) {
  if (a.length !== b.length)
    throw Error('talisman/metrics/distance/canberra: the given vectors are not of the same dimension.');

  let distance = 0;

  for (let i = 0, l = a.length; i < l; i++) {
    const denominator = Math.abs(a[i]) + Math.abs(b[i]);

    // Both coordinates are zero: this dimension contributes nothing
    // instead of 0 / 0.
    if (denominator !== 0)
      distance += Math.abs(a[i] - b[i]) / denominator;
  }

  return distance;
}
