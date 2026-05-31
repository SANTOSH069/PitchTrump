/**
 * Seeded random number generator
 * Ensures reproducible results for same match seed
 */

/**
 * Simple seeded PRNG using Xorshift32
 * Guarantees same seed -> same sequence
 */
export class SeededRandom {
  private seed: number;

  constructor(seed: string | number) {
    // Convert string UUID to number
    if (typeof seed === 'string') {
      let hash = 0;
      for (let i = 0; i < seed.length; i++) {
        const char = seed.charCodeAt(i);
        hash = (hash << 5) - hash + char;
        hash = hash & hash; // Convert to 32bit integer
      }
      this.seed = Math.abs(hash);
    } else {
      this.seed = Math.abs(seed);
    }

    if (this.seed === 0) this.seed = 1; // Xorshift doesn't like 0
  }

  /**
   * Generate next random number between 0 and 1
   */
  next(): number {
    this.seed ^= this.seed << 13;
    this.seed ^= this.seed >> 17;
    this.seed ^= this.seed << 5;

    return ((this.seed & 0xfffffffe) >> 0) / 0x7fffffff;
  }

  /**
   * Random integer between min and max (inclusive)
   */
  nextInt(min: number, max: number): number {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }

  /**
   * Random choice from array
   */
  choose<T>(arr: T[]): T {
    const index = this.nextInt(0, arr.length - 1);
    return arr[index];
  }

  /**
   * Variance: random number between -variance and +variance
   */
  variance(amount: number): number {
    return this.next() * amount * 2 - amount;
  }
}

export const createMatchSeed = (matchId: string): SeededRandom => {
  return new SeededRandom(matchId);
};
