/**
 * Generates unique, realistic test data so each run registers a fresh user.
 * Avoids data collisions on the shared ParaBank demo environment (DRY).
 */
export interface UserData {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  ssn: string;
  username: string;
  password: string;
}

export class DataGenerator {
  private static readonly FIRST_NAMES = [
    'James',
    'Olivia',
    'Liam',
    'Emma',
    'Noah',
    'Ava',
    'William',
    'Sophia',
  ];

  private static readonly LAST_NAMES = [
    'Smith',
    'Johnson',
    'Williams',
    'Brown',
    'Jones',
    'Garcia',
    'Miller',
    'Davis',
  ];

  private static pick<T>(items: readonly T[]): T {
    return items[Math.floor(Math.random() * items.length)];
  }

  private static randomDigits(length: number): string {
    let result = '';
    for (let i = 0; i < length; i += 1) {
      result += Math.floor(Math.random() * 10).toString();
    }
    return result;
  }

  /**
   * Build a complete, unique user. Username is timestamp-suffixed to
   * guarantee uniqueness across parallel / repeated executions.
   */
  public static generateUser(): UserData {
    const firstName = this.pick(this.FIRST_NAMES);
    const lastName = this.pick(this.LAST_NAMES);
    const uniqueSuffix = `${Date.now()}${this.randomDigits(3)}`;

    return {
      firstName,
      lastName,
      address: `${this.randomDigits(3)} Maple Street`,
      city: 'Austin',
      state: 'TX',
      zipCode: this.randomDigits(5),
      phone: this.randomDigits(10),
      ssn: `${this.randomDigits(3)}-${this.randomDigits(2)}-${this.randomDigits(4)}`,
      username: `${firstName.toLowerCase()}${lastName.toLowerCase()}${uniqueSuffix}`,
      password: `Pwd@${this.randomDigits(6)}`,
    };
  }
}
